<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCategoryRequest;
use App\Http\Requests\UpdateCategoryRequest;
use App\Models\Category;
use App\Support\PublicImageStorage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class CategoryController extends Controller
{
    public function index(PublicImageStorage $images): Response
    {
        return Inertia::render('admin/categories/index', [
            'categories' => Category::query()
                ->withCount('menuItems')
                ->orderBy('name')
                ->orderBy('id')
                ->paginate(12)
                ->through(fn (Category $category): array => [
                    'id' => $category->id,
                    'name' => $category->name,
                    'description' => $category->description,
                    'image_url' => $images->url($category->image),
                    'menu_items_count' => $category->menu_items_count,
                ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/categories/create');
    }

    public function store(StoreCategoryRequest $request, PublicImageStorage $images): RedirectResponse
    {
        $validated = $request->validated();
        $uploadedImage = $validated['image'] ?? null;
        unset($validated['image']);

        $imagePath = $uploadedImage instanceof UploadedFile
            ? $images->store($uploadedImage, 'categories')
            : null;

        try {
            Category::query()->create([
                ...$validated,
                'image' => $imagePath,
            ]);
        } catch (Throwable $exception) {
            if (! $images->delete($imagePath)) {
                Log::warning('A newly uploaded category image could not be cleaned up after a failed create.', [
                    'image_path' => $imagePath,
                ]);
            }

            throw $exception;
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Category created successfully.',
        ]);

        return to_route('admin.categories.index');
    }

    public function edit(Category $category, PublicImageStorage $images): Response
    {
        return Inertia::render('admin/categories/edit', [
            'category' => [
                'id' => $category->id,
                'name' => $category->name,
                'description' => $category->description,
                'image_url' => $images->url($category->image),
            ],
        ]);
    }

    public function update(
        UpdateCategoryRequest $request,
        Category $category,
        PublicImageStorage $images,
    ): RedirectResponse {
        $validated = $request->validated();
        $uploadedImage = $validated['image'] ?? null;
        unset($validated['image']);

        $previousImage = $category->image;
        $newImage = $uploadedImage instanceof UploadedFile
            ? $images->store($uploadedImage, 'categories')
            : null;

        try {
            $category->update([
                ...$validated,
                ...($newImage === null ? [] : ['image' => $newImage]),
            ]);
        } catch (Throwable $exception) {
            if (! $images->delete($newImage)) {
                Log::warning('A replacement category image could not be cleaned up after a failed update.', [
                    'category_id' => $category->id,
                    'image_path' => $newImage,
                ]);
            }

            throw $exception;
        }

        $imageWasRemoved = $newImage === null || $images->delete($previousImage);

        Inertia::flash('toast', [
            'type' => $imageWasRemoved ? 'success' : 'warning',
            'message' => $imageWasRemoved
                ? 'Category updated successfully.'
                : 'Category updated, but its previous image could not be removed.',
        ]);

        return to_route('admin.categories.index');
    }

    public function destroy(Category $category, PublicImageStorage $images): RedirectResponse
    {
        $imagePath = $category->image;

        $deleted = DB::transaction(function () use ($category): bool {
            $lockedCategory = Category::query()
                ->lockForUpdate()
                ->findOrFail($category->id);

            if ($lockedCategory->menuItems()->exists()) {
                return false;
            }

            $lockedCategory->delete();

            return true;
        });

        if (! $deleted) {
            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'This category cannot be deleted while it contains menu items.',
            ]);

            return back();
        }

        if (! $images->delete($imagePath)) {
            Log::warning('A category image could not be removed after deleting its category.', [
                'category_id' => $category->id,
                'image_path' => $imagePath,
            ]);

            Inertia::flash('toast', [
                'type' => 'warning',
                'message' => 'Category deleted, but its image could not be removed.',
            ]);

            return to_route('admin.categories.index');
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Category deleted successfully.',
        ]);

        return to_route('admin.categories.index');
    }
}
