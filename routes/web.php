<?php

use App\Http\Controllers\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Admin\MenuItemController as AdminMenuItemController;
use App\Http\Controllers\MenuController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');
Route::inertia('stories', 'savora/section', ['title' => 'Food Stories'])->name('stories.index');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::get('menu', [MenuController::class, 'index'])->name('menu.index');
    Route::get('menu/{menuItem}', [MenuController::class, 'show'])->name('menu.show');
    Route::inertia('cart', 'savora/section', ['title' => 'Your Cart'])->name('cart.index');
    Route::inertia('checkout', 'savora/section', ['title' => 'Checkout'])->name('checkout');
    Route::inertia('orders', 'savora/section', ['title' => 'Order History'])->name('orders.index');
});

Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'verified', 'admin'])
    ->group(function () {
        Route::inertia('/', 'savora/section', ['title' => 'Admin Dashboard'])->name('dashboard');
        Route::resource('categories', AdminCategoryController::class)->except('show');
        Route::resource('menu-items', AdminMenuItemController::class)
            ->parameters(['menu-items' => 'menuItem'])
            ->except('show');
        Route::inertia('orders', 'savora/section', ['title' => 'Order Management'])->name('orders.index');
    });

require __DIR__.'/settings.php';
