<?php

use App\Http\Controllers\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Admin\MenuItemController as AdminMenuItemController;
use App\Http\Controllers\MenuController;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\CartController;

use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\OrderController;

//Admin Order Management
use App\Http\Controllers\Admin\OrderController as AdminOrderController;

//mealapi
use App\Http\Controllers\MealController;

//favorite controller
use App\Http\Controllers\FavoriteController;


//experience section
use Inertia\Inertia;

use App\Http\Controllers\Admin\DashboardController;



//most favorited food
use App\Http\Controllers\MostFavoriteFoodController;


Route::inertia('/', 'welcome')->name('home');
Route::inertia('stories', 'savora/section', ['title' => 'Food Stories'])->name('stories.index');


Route::get('discover', [MealController::class, 'index'])
    ->name('meals.index');

Route::get('discover/{id}', [MealController::class, 'show'])
    ->name('meals.show');


Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::get('menu', [MenuController::class, 'index'])->name('menu.index');
    Route::get('menu/{menuItem}', [MenuController::class, 'show'])->name('menu.show');



    Route::get('cart', [CartController::class, 'index'])->name('cart.index');

Route::post('cart/{menuItem}', [CartController::class, 'store'])->name('cart.store');

Route::patch('cart/{menuItem}', [CartController::class, 'update'])->name('cart.update');

Route::delete('cart/{menuItem}', [CartController::class, 'destroy'])->name('cart.destroy');




Route::get('checkout', [CheckoutController::class, 'index'])
    ->name('checkout.index');

Route::post('orders', [OrderController::class, 'store'])
    ->name('orders.store');


Route::get('orders', [OrderController::class, 'index'])
    ->name('orders.index');





Route::get('/favorites', [FavoriteController::class, 'index'])
    ->name('favorites.index');

Route::post('/favorites', [FavoriteController::class, 'store'])
    ->name('favorites.store');

Route::delete('/favorites/{favorite}', [FavoriteController::class, 'destroy'])
    ->name('favorites.destroy');

    



    Route::get('/experience', function () {
    return Inertia::render('savora/experience');
})->name('savora.experience');





Route::get('/most-favorite-foods', [MostFavoriteFoodController::class, 'index'])
    ->name('most-favorite-foods.index');




});

Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'verified', 'admin'])
    ->group(function () {

        Route::get('/', [DashboardController::class, 'index'])
    ->name('dashboard');


        Route::resource('categories', AdminCategoryController::class)->except('show');
        Route::resource('menu-items', AdminMenuItemController::class)
            ->parameters(['menu-items' => 'menuItem'])
            ->except('show');


       Route::get('orders', [AdminOrderController::class, 'index'])
    ->name('orders.index');
   
        Route::patch('orders/{order}', [AdminOrderController::class, 'update'])
    ->name('orders.update');
   
    });

require __DIR__.'/settings.php';
