<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Appetizers',
                'description' => 'Small plates to begin your meal.',
            ],
            [
                'name' => 'Main Courses',
                'description' => 'Savory entrees prepared fresh to order.',
            ],
            [
                'name' => 'Desserts',
                'description' => 'Sweet finishes for every occasion.',
            ],
            [
                'name' => 'Beverages',
                'description' => 'Hot and cold drinks.',
            ],
        ];

        foreach ($categories as $category) {
            Category::query()->updateOrCreate(
                ['name' => $category['name']],
                ['description' => $category['description']],
            );
        }
    }
}
