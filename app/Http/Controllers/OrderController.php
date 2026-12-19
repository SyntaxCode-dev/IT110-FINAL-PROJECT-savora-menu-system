<?php

namespace App\Http\Controllers;

use App\Actions\Orders\CreateOrder;
use App\Http\Requests\StoreOrderRequest;
use Illuminate\Http\RedirectResponse;

class OrderController extends Controller
{
    public function store(
        StoreOrderRequest $request,
        CreateOrder $createOrder
    ): RedirectResponse {
        $cart = $request->session()->get('cart', []);

        if (empty($cart)) {
            return to_route('cart.index')
                ->with('error', 'Your cart is empty.');
        }

        $items = collect($cart)->map(function ($quantity, $id) {
            return [
                'menu_item_id' => (int) $id,
                'quantity' => (int) $quantity,
            ];
        })->values()->all();

        $data = $request->validated();
        $data['items'] = $items;

        $order = $createOrder->handle(
            $request->user(),
            $data
        );

        $request->session()->forget('cart');

        return to_route('orders.index')
            ->with('success', 'Your order '.$order->order_number.' has been placed!');
    }

    public function index(): \Inertia\Response
{
    $orders = request()->user()
        ->orders()
        ->with('orderItems')
        ->latest()
        ->paginate(10);

    return \Inertia\Inertia::render('orders/index', [
        'orders' => $orders,
    ]);
}
}
