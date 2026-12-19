<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\MenuItem;
use App\Support\PublicImageStorage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MenuController extends Controller
{
    public function index(Request $request, PublicImageStorage $images): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'category' => ['nullable', 'integer', 'exists:categories,id'],
        ]);

        $search = trim((string) ($filters['search'] ?? ''));
        $categoryId = $filters['category'] ?? null;

        return Inertia::render('menu/index', [
            'menuItems' => MenuItem::query()
                ->with('category:id,name')
                ->where('is_available', true)
                ->when($search !== '', fn ($query) => $query->whereLike('name', "%{$search}%"))
                ->when(
                    $categoryId !== null,
                    fn ($query) => $query->whereHas(
                        'category',
                        fn ($categoryQuery) => $categoryQuery->whereKey($categoryId),
                    ),
                )
                ->orderBy('name')
                ->orderBy('id')
                ->paginate(12)
                ->withQueryString()
                ->through(fn (MenuItem $menuItem): array => [
                    'id' => $menuItem->id,
                    'name' => $menuItem->name,
                    'description' => $menuItem->description,
                    'price' => $menuItem->price,
                    'image_url' => $images->url($menuItem->image),
                    'category' => [
                        'id' => $menuItem->category->id,
                        'name' => $menuItem->category->name,
                    ],
                ]),
            'categories' => Category::query()->orderBy('name')->get(['id', 'name']),
            'filters' => [
                'search' => $search,
                'category' => $categoryId === null ? '' : (string) $categoryId,
            ],
        ]);
    }

    public function show(MenuItem $menuItem, PublicImageStorage $images): Response
    {
        abort_unless($menuItem->is_available, 404);
        $menuItem->load('category:id,name');

        return Inertia::render('menu/show', [
            'menuItem' => [
                'id' => $menuItem->id,
                'name' => $menuItem->name,
                'description' => $menuItem->description,
                'price' => $menuItem->price,
                'image_url' => $images->url($menuItem->image),
                'category' => $menuItem->category->name,
            ],
        ]);
    }
}
