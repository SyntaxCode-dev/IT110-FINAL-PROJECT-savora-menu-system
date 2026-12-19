<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\MenuItem;
use Illuminate\Database\Seeder;

class MenuItemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $items = [
            'Appetizers' => [
                ['name' => 'Truffle Parmesan Fries', 'description' => 'Crispy fries with truffle oil and parmesan.', 'price' => '8.50'],
                ['name' => 'Calamari Rings', 'description' => 'Golden calamari with house marinara.', 'price' => '12.00'],
                ['name' => 'Garden Bruschetta', 'description' => 'Tomato, basil, and garlic on toasted sourdough.', 'price' => '9.50'],
            ],
            'Main Courses' => [
                ['name' => 'Savora Signature Burger', 'description' => 'Beef patty, cheddar, caramelized onions, and house sauce.', 'price' => '16.50'],
                ['name' => 'Herb Roasted Chicken', 'description' => 'Roasted chicken with vegetables and pan jus.', 'price' => '18.00'],
                ['name' => 'Creamy Mushroom Pasta', 'description' => 'Fettuccine, mushrooms, cream, and parmesan.', 'price' => '17.50'],
                ['name' => 'Grilled Salmon', 'description' => 'Atlantic salmon with lemon rice and seasonal greens.', 'price' => '22.00'],
            ],
            'Desserts' => [
                ['name' => 'Chocolate Lava Cake', 'description' => 'Warm chocolate cake with vanilla gelato.', 'price' => '8.00'],
                ['name' => 'Classic Tiramisu', 'description' => 'Espresso-soaked layers with mascarpone cream.', 'price' => '7.50'],
            ],
            'Beverages' => [
                ['name' => 'Fresh Lemonade', 'description' => 'House-made lemonade with fresh lemon.', 'price' => '4.50'],
                ['name' => 'Iced Tea', 'description' => 'Fresh brewed black tea served over ice.', 'price' => '3.50'],
                ['name' => 'Sparkling Water', 'description' => 'Chilled sparkling mineral water.', 'price' => '3.00'],
            ],
        ];

        foreach ($items as $categoryName => $menuItems) {
            $category = Category::query()->where('name', $categoryName)->firstOrFail();

            foreach ($menuItems as $menuItem) {
                MenuItem::query()->updateOrCreate(
                    [
                        'category_id' => $category->id,
                        'name' => $menuItem['name'],
                    ],
                    [
                        'description' => $menuItem['description'],
                        'price' => $menuItem['price'],
                        'is_available' => true,
                    ],
                );
            }
        }
    }
}
