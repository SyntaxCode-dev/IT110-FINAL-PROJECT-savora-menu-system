<?php

namespace App\Http\Controllers;

use App\Models\MenuItem;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function index(Request $request): Response
    {
        $cart = $request->session()->get('cart', []);

        if (empty($cart)) {
            return Inertia::render('checkout/index', [
                'items' => [],
                'total' => 0,
            ]);
        }

        $menuItems = MenuItem::query()
            ->whereIn('id', array_keys($cart))
            ->where('is_available', true)
            ->get();

        $items = $menuItems->map(function (MenuItem $menuItem) use ($cart) {
            $quantity = (int) $cart[$menuItem->id];

            return [
                'id' => $menuItem->id,
                'name' => $menuItem->name,
                'price' => (float) $menuItem->price,
                'quantity' => $quantity,
                'subtotal' => (float) $menuItem->price * $quantity,
            ];
        })->values();

        return Inertia::render('checkout/index', [
            'items' => $items,
            'total' => $items->sum('subtotal'),
        ]);
    }
}
