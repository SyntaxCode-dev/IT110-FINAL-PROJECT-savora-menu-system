<?php

namespace App\Http\Controllers;

use App\Services\MealDbService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use RuntimeException;




class MealController extends Controller
{
    public function index(Request $request, MealDbService $mealDb): Response
{
    $validated = $request->validate([
        'search' => ['nullable', 'string', 'max:100'],
        'category' => ['nullable', 'string', 'max:100'],
    ]);

    $search = trim($validated['search'] ?? '');
    $category = trim($validated['category'] ?? '');

    try {
        if ($search !== '') {
            $result = $mealDb->search($search);
        } elseif ($category !== '') {
            $result = $mealDb->filterByCategory($category);
        } else {
            $result = $mealDb->categories();
        }

        return Inertia::render('meals/index', [
            'meals' => $result['meals'] ?? [],
            'categories' => $result['categories'] ?? [],
            'search' => $search,
            'category' => $category,
            'error' => null,
        ]);
    } catch (RuntimeException $exception) {
        return Inertia::render('meals/index', [
            'meals' => [],
            'categories' => [],
            'search' => $search,
            'category' => $category,
            'error' => $exception->getMessage(),
        ]);
    }
}

    
public function show(string $id, Request $request, MealDbService $mealDb): Response
{
    try {
        $result = $mealDb->find($id);
        $meal = $result['meals'][0] ?? null;

        abort_if($meal === null, 404);

        $isFavorite = $request->user()
            ? $request->user()->favorites()
                ->where('meal_id', $id)
                ->exists()
            : false;

        return Inertia::render('meals/show', [
            'meal' => $meal,
            'isFavorite' => $isFavorite,
            'error' => null,
        ]);
    } catch (RuntimeException $exception) {
        return Inertia::render('meals/show', [
            'meal' => null,
            'isFavorite' => false,
            'error' => $exception->getMessage(),
        ]);
    }
}

}
