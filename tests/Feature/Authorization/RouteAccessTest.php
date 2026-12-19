<?php

use App\Models\User;

it('redirects guests to login from protected customer and admin routes', function (string $path) {
    $this->get($path)->assertRedirect(route('login'));
})->with([
    'menu' => '/menu',
    'cart' => '/cart',
    'checkout' => '/checkout',
    'order history' => '/orders',
    'admin dashboard' => '/admin',
]);

it('allows customers to use customer routes', function (string $path) {
    $customer = User::factory()->create(['role' => 'customer']);

    $this->actingAs($customer)->get($path)->assertOk();
})->with([
    'menu' => '/menu',
    'cart' => '/cart',
    'checkout' => '/checkout',
    'order history' => '/orders',
]);

it('denies customers access to admin routes', function (string $path) {
    $customer = User::factory()->create(['role' => 'customer']);

    $this->actingAs($customer)->get($path)->assertForbidden();
})->with([
    'admin dashboard' => '/admin',
    'category management' => '/admin/categories',
    'menu management' => '/admin/menu-items',
    'order management' => '/admin/orders',
]);

it('allows admins to use admin routes', function (string $path) {
    $admin = User::factory()->create(['role' => 'admin']);

    $this->actingAs($admin)->get($path)->assertOk();
})->with([
    'admin dashboard' => '/admin',
    'category management' => '/admin/categories',
    'menu management' => '/admin/menu-items',
    'order management' => '/admin/orders',
]);

it('keeps the homepage and food stories public', function (string $path) {
    $this->get($path)->assertOk();
})->with([
    'homepage' => '/',
    'food stories' => '/stories',
]);
