<?php

use App\Models\Category;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('customers only see available menu items', function () {
    $customer = User::factory()->create();
    $category = Category::query()->create(['name' => 'Breakfast']);
    $availableItem = $category->menuItems()->create([
        'name' => 'Berry pancakes',
        'description' => 'Pancakes with fresh berries.',
        'price' => '12.00',
        'is_available' => true,
    ]);
    $category->menuItems()->create([
        'name' => 'Unavailable omelette',
        'price' => '10.00',
        'is_available' => false,
    ]);

    $this->actingAs($customer)
        ->get(route('menu.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('menu/index')
            ->where('menuItems.total', 1)
            ->where('menuItems.data.0.name', $availableItem->name)
            ->where('menuItems.data.0.image_url', null),
        );
});

test('customers can search the menu by name', function () {
    $customer = User::factory()->create();
    $category = Category::query()->create(['name' => 'Dinner']);
    $matchingItem = $category->menuItems()->create([
        'name' => 'Lemon herb chicken',
        'price' => '19.00',
        'is_available' => true,
    ]);
    $category->menuItems()->create([
        'name' => 'Mushroom risotto',
        'price' => '17.00',
        'is_available' => true,
    ]);

    $this->actingAs($customer)
        ->get(route('menu.index', ['search' => 'LEMON']))
        ->assertInertia(fn (Assert $page) => $page
            ->component('menu/index')
            ->where('menuItems.total', 1)
            ->where('menuItems.data.0.name', $matchingItem->name)
            ->where('filters.search', 'LEMON'),
        );
});

test('customers can browse the menu by category', function () {
    $customer = User::factory()->create();
    $pastaCategory = Category::query()->create(['name' => 'Pasta']);
    $dessertCategory = Category::query()->create(['name' => 'Desserts']);
    $pasta = $pastaCategory->menuItems()->create([
        'name' => 'Wild mushroom tagliatelle',
        'price' => '18.00',
        'is_available' => true,
    ]);
    $dessertCategory->menuItems()->create([
        'name' => 'Chocolate tart',
        'price' => '8.00',
        'is_available' => true,
    ]);

    $this->actingAs($customer)
        ->get(route('menu.index', ['category' => $pastaCategory->id]))
        ->assertInertia(fn (Assert $page) => $page
            ->component('menu/index')
            ->where('menuItems.total', 1)
            ->where('menuItems.data.0.name', $pasta->name)
            ->where('filters.category', (string) $pastaCategory->id),
        );
});

test('unavailable dishes are not accessible through the menu detail route', function () {
    $customer = User::factory()->create();
    $category = Category::query()->create(['name' => 'Seasonal']);
    $menuItem = $category->menuItems()->create([
        'name' => 'Off-menu special',
        'price' => '20.00',
        'is_available' => false,
    ]);

    $this->actingAs($customer)
        ->get(route('menu.show', $menuItem))
        ->assertNotFound();
});
