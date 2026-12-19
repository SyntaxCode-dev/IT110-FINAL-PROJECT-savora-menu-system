<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FavoriteController extends Controller
{
    public function index(Request $request): Response
    {
        $favorites = $request->user()
            ->favorites()
            ->latest()
            ->paginate(12);

        return Inertia::render('favorites/index', [
            'favorites' => $favorites,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'meal_id' => ['required', 'string', 'max:20'],
            'meal_name' => ['required', 'string', 'max:255'],
            'meal_image' => ['nullable', 'url', 'max:2048'],
        ]);

        $request->user()->favorites()->firstOrCreate(
            ['meal_id' => $validated['meal_id']],
            [
                'meal_name' => $validated['meal_name'],
                'meal_image' => $validated['meal_image'] ?? null,
            ]
        );

        return back()->with('success', 'Meal added to favorites!');
    }

    public function destroy(Request $request, Favorite $favorite): RedirectResponse
    {
        // Only the owner can delete their favorite.
        abort_unless(
            $favorite->user_id === $request->user()->id,
            403
        );

        $favorite->delete();

        return back()->with('success', 'Favorite removed.');
    }
}
