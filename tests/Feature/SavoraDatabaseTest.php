<?php

use App\Actions\Orders\CreateOrder;
use App\Actions\Orders\MarkOrderPaid;
use App\Models\Category;
use App\Models\User;
use Illuminate\Auth\Access\AuthorizationException;

test('savora models implement their relationships', function () {
    $category = Category::create([
        'name' => 'Main Courses',
        'description' => 'Savory entrees',
    ]);

    $menuItem = $category->menuItems()->create([
        'name' => 'Signature Burger',
        'description' => 'House burger',
        'price' => '16.50',
        'is_available' => true,
    ]);

    $user = User::factory()->create();
    $order = $user->orders()->create([
        'order_number' => 'SAV-TEST-001',
        'order_type' => 'pickup',
        'subtotal' => '16.50',
        'total' => '16.50',
    ]);

    $orderItem = $order->orderItems()->create([
        'menu_item_id' => $menuItem->id,
        'item_name' => 'Signature Burger',
        'price' => '16.50',
        'quantity' => 1,
        'subtotal' => '16.50',
    ]);

    expect($category->menuItems()->first()->is($menuItem))->toBeTrue()
        ->and($menuItem->category->is($category))->toBeTrue()
        ->and($user->orders()->first()->is($order))->toBeTrue()
        ->and($order->user->is($user))->toBeTrue()
        ->and($orderItem->order->is($order))->toBeTrue()
        ->and($orderItem->menuItem->is($menuItem))->toBeTrue();
});

test('create order uses database prices and stores item snapshots', function () {
    $category = Category::create(['name' => 'Desserts']);
    $menuItem = $category->menuItems()->create([
        'name' => 'Chocolate Cake',
        'price' => '8.50',
        'is_available' => true,
    ]);
    $customer = User::factory()->create();

    $order = app(CreateOrder::class)->handle($customer, [
        'order_type' => 'pickup',
        'delivery_address' => null,
        'notes' => null,
        'items' => [
            ['menu_item_id' => $menuItem->id, 'quantity' => 2],
        ],
    ]);

    expect($order->subtotal)->toBe('17.00')
        ->and($order->total)->toBe('17.00')
        ->and($order->payment_method)->toBe('cash')
        ->and($order->payment_status)->toBe('pending');

    $snapshot = $order->orderItems()->first();
    expect($snapshot->item_name)->toBe('Chocolate Cake')
        ->and($snapshot->price)->toBe('8.50')
        ->and($snapshot->quantity)->toBe(2)
        ->and($snapshot->subtotal)->toBe('17.00');

    $menuItem->update(['name' => 'Renamed Cake', 'price' => '12.00']);

    expect($snapshot->fresh()->item_name)->toBe('Chocolate Cake')
        ->and($snapshot->fresh()->price)->toBe('8.50');
});

test('only an admin can mark an order paid', function () {
    $customer = User::factory()->create(['role' => 'customer']);
    $admin = User::factory()->create(['role' => 'admin']);
    $order = $customer->orders()->create([
        'order_number' => 'SAV-TEST-002',
        'order_type' => 'pickup',
        'subtotal' => '10.00',
        'total' => '10.00',
    ]);

    expect(fn () => app(MarkOrderPaid::class)->handle($customer, $order))
        ->toThrow(AuthorizationException::class);

    app(MarkOrderPaid::class)->handle($admin, $order);

    expect($order->fresh()->payment_status)->toBe('paid');
});
