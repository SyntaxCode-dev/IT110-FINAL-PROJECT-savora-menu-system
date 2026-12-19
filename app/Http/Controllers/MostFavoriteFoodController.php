<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use Inertia\Inertia;
use Inertia\Response;

class MostFavoriteFoodController extends Controller
{
    public function index(): Response
    {
        $foods = Favorite::query()
            ->select(
                'meal_id',
                'meal_name',
                'meal_image'
            )
            ->selectRaw('COUNT(DISTINCT user_id) as favorite_count')
            ->groupBy(
                'meal_id',
                'meal_name',
                'meal_image'
            )
            ->orderByDesc('favorite_count')
            ->orderBy('meal_name')
            ->take(20)
            ->get();

        return Inertia::render('most-favorite-foods/index', [
            'foods' => $foods,
        ]);
    }
}
