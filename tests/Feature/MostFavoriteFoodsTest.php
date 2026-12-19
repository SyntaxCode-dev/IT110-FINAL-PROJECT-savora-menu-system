<?php

use App\Models\Favorite;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class MostFavoriteFoodsTest extends TestCase
{
    use RefreshDatabase;

    public function test_authenticated_user_can_view_most_favorite_foods(): void
    {
        $user = User::factory()->create([
            'email_verified_at' => now(),
        ]);

        $this->actingAs($user)
            ->get('/most-favorite-foods')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('most-favorite-foods/index')
                ->has('foods')
            );
    }

    public function test_foods_are_ranked_by_distinct_favorite_users(): void
    {
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();
        $user3 = User::factory()->create();

        Favorite::create([
            'user_id' => $user1->id,
            'meal_id' => '52772',
            'meal_name' => 'Teriyaki Chicken',
            'meal_image' => 'https://example.com/chicken.jpg',
        ]);

        Favorite::create([
            'user_id' => $user2->id,
            'meal_id' => '52772',
            'meal_name' => 'Teriyaki Chicken',
            'meal_image' => 'https://example.com/chicken.jpg',
        ]);

        Favorite::create([
            'user_id' => $user3->id,
            'meal_id' => '52771',
            'meal_name' => 'Spicy Pasta',
            'meal_image' => 'https://example.com/pasta.jpg',
        ]);

        $this->actingAs($user1)
            ->get('/most-favorite-foods')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('most-favorite-foods/index')
                ->has('foods', 2)
                ->where('foods.0.meal_name', 'Teriyaki Chicken')
                ->where('foods.0.favorite_count', 2)
                ->where('foods.1.meal_name', 'Spicy Pasta')
                ->where('foods.1.favorite_count', 1)
            );
    }
}