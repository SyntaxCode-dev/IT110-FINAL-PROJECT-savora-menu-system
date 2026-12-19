<?php 

namespace App\Http\Controllers;

use App\Models\MenuItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function index(Request $request): Response
    {
        $cart = $request->session()->get('cart', []);

        $items = collect($cart)->map(function ($quantity, $id) {
            $menuItem = MenuItem::find($id);

            if (!$menuItem || !$menuItem->is_available) {
                return null;
            }

            return [
                'id' => $menuItem->id,
                'name' => $menuItem->name,
                'price' => (float) $menuItem->price,
                'quantity' => $quantity,
                'subtotal' => (float) $menuItem->price * $quantity,
            ];
        })->filter()->values();

        return Inertia::render('cart/index', [
            'items' => $items,
            'total' => $items->sum('subtotal'),
        ]);
    }

    public function store(Request $request, MenuItem $menuItem): RedirectResponse
    {
        abort_unless($menuItem->is_available, 404);

        $cart = $request->session()->get('cart', []);

        $cart[$menuItem->id] = ($cart[$menuItem->id] ?? 0) + 1;

        $request->session()->put('cart', $cart);

        return back()->with('success', 'Item added to cart!');
    }

    public function update(Request $request, MenuItem $menuItem): RedirectResponse
    {
        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:1', 'max:50'],
        ]);

        abort_unless($menuItem->is_available, 404);

        $cart = $request->session()->get('cart', []);

        if (array_key_exists($menuItem->id, $cart)) {
            $cart[$menuItem->id] = $validated['quantity'];
            $request->session()->put('cart', $cart);
        }

        return back();
    }

    public function destroy(Request $request, MenuItem $menuItem): RedirectResponse
    {
        $cart = $request->session()->get('cart', []);

        unset($cart[$menuItem->id]);

        $request->session()->put('cart', $cart);

        return back()->with('success', 'Item removed from cart.');
    }
}

?>
