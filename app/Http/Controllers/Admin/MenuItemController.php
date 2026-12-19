<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreMenuItemRequest;
use App\Http\Requests\UpdateMenuItemRequest;
use App\Models\Category;
use App\Models\MenuItem;
use App\Support\PublicImageStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class MenuItemController extends Controller
{
    public function index(PublicImageStorage $images): Response
    {
        return Inertia::render('admin/menu-items/index', [
            'menuItems' => MenuItem::query()
                ->with('category:id,name')
                ->orderBy('name')
                ->orderBy('id')
                ->paginate(12)
                ->through(fn (MenuItem $menuItem): array => [
                    'id' => $menuItem->id,
                    'category_id' => $menuItem->category_id,
                    'name' => $menuItem->name,
                    'description' => $menuItem->description,
                    'price' => $menuItem->price,
                    'image_url' => $images->url($menuItem->image),
                    'is_available' => $menuItem->is_available,
                    'category' => $menuItem->category->name,
                ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/menu-items/create', [
            'categories' => Category::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(StoreMenuItemRequest $request, PublicImageStorage $images): RedirectResponse
    {
        $validated = $request->validated();
        $uploadedImage = $validated['image'] ?? null;
        unset($validated['image']);

        $imagePath = $uploadedImage instanceof UploadedFile
            ? $images->store($uploadedImage, 'menu-items')
            : null;

        try {
            MenuItem::query()->create([
                ...$validated,
                'image' => $imagePath,
            ]);
        } catch (Throwable $exception) {
            if (! $images->delete($imagePath)) {
                Log::warning('A newly uploaded menu item image could not be cleaned up after a failed create.', [
                    'image_path' => $imagePath,
                ]);
            }

            throw $exception;
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Menu item created successfully.',
        ]);

        return to_route('admin.menu-items.index');
    }

    public function edit(MenuItem $menuItem, PublicImageStorage $images): Response
    {
        return Inertia::render('admin/menu-items/edit', [
            'menuItem' => [
                'id' => $menuItem->id,
                'name' => $menuItem->name,
                'category_id' => $menuItem->category_id,
                'description' => $menuItem->description,
                'price' => $menuItem->price,
                'image_url' => $images->url($menuItem->image),
                'is_available' => $menuItem->is_available,
            ],
            'categories' => Category::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function update(
        UpdateMenuItemRequest $request,
        MenuItem $menuItem,
        PublicImageStorage $images,
    ): RedirectResponse {
        $validated = $request->validated();
        $uploadedImage = $validated['image'] ?? null;
        unset($validated['image']);

        $previousImage = $menuItem->image;
        $newImage = $uploadedImage instanceof UploadedFile
            ? $images->store($uploadedImage, 'menu-items')
            : null;

        try {
            $menuItem->update([
                ...$validated,
                ...($newImage === null ? [] : ['image' => $newImage]),
            ]);
        } catch (Throwable $exception) {
            if (! $images->delete($newImage)) {
                Log::warning('A replacement menu item image could not be cleaned up after a failed update.', [
                    'menu_item_id' => $menuItem->id,
                    'image_path' => $newImage,
                ]);
            }

            throw $exception;
        }

        $imageWasRemoved = $newImage === null || $images->delete($previousImage);

        Inertia::flash('toast', [
            'type' => $imageWasRemoved ? 'success' : 'warning',
            'message' => $imageWasRemoved
                ? 'Menu item updated successfully.'
                : 'Menu item updated, but its previous image could not be removed.',
        ]);

        return to_route('admin.menu-items.index');
    }

    public function destroy(MenuItem $menuItem, PublicImageStorage $images): RedirectResponse
    {
        $imagePath = $menuItem->image;
        $menuItem->delete();

        if (! $images->delete($imagePath)) {
            Log::warning('A menu item image could not be removed after deleting its menu item.', [
                'menu_item_id' => $menuItem->id,
                'image_path' => $imagePath,
            ]);

            Inertia::flash('toast', [
                'type' => 'warning',
                'message' => 'Menu item deleted, but its image could not be removed.',
            ]);

            return to_route('admin.menu-items.index');
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Menu item deleted successfully.',
        ]);

        return to_route('admin.menu-items.index');
    }
}
