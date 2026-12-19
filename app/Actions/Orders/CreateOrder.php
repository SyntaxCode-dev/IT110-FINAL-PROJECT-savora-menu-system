<?php

namespace App\Actions\Orders;

use App\Models\MenuItem;
use App\Models\Order;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class CreateOrder
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function handle(User $user, array $data): Order
    {
        return DB::transaction(function () use ($user, $data): Order {
            $items = collect($data['items']);
            $menuItemIds = $items->pluck('menu_item_id')->unique();

            $menuItems = MenuItem::query()
                ->whereKey($menuItemIds)
                ->where('is_available', true)
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            if ($menuItems->count() !== $menuItemIds->count()) {
                throw ValidationException::withMessages([
                    'items' => ['One or more menu items are unavailable.'],
                ]);
            }

            $subtotalCents = 0;
            $orderItems = [];

            foreach ($items as $item) {
                $quantity = (int) $item['quantity'];

                if ($quantity < 1) {
                    throw ValidationException::withMessages([
                        'items' => ['Each quantity must be at least 1.'],
                    ]);
                }

                /** @var MenuItem $menuItem */
                $menuItem = $menuItems->get((int) $item['menu_item_id']);
                $priceCents = (int) round(((float) $menuItem->price) * 100);
                $itemSubtotalCents = $priceCents * $quantity;
                $subtotalCents += $itemSubtotalCents;

                $orderItems[] = [
                    'menu_item_id' => $menuItem->id,
                    'item_name' => $menuItem->name,
                    'price' => number_format($priceCents / 100, 2, '.', ''),
                    'quantity' => $quantity,
                    'subtotal' => number_format($itemSubtotalCents / 100, 2, '.', ''),
                ];
            }

            $subtotal = number_format($subtotalCents / 100, 2, '.', '');

            $order = $user->orders()->create([
                'order_number' => $this->generateUniqueOrderNumber(),
                'order_type' => $data['order_type'],
                'delivery_address' => $data['delivery_address'] ?? null,
                'subtotal' => $subtotal,
                'total' => $subtotal,
                'payment_method' => 'cash',
                'payment_status' => 'pending',
                'status' => 'pending',
                'notes' => $data['notes'] ?? null,
            ]);

            $order->orderItems()->createMany($orderItems);

            return $order->load('orderItems');
        });
    }

    private function generateUniqueOrderNumber(): string
    {
        do {
            $orderNumber = 'SAV-'.now()->format('Ymd').'-'.Str::upper(Str::random(6));
        } while (Order::where('order_number', $orderNumber)->exists());

        return $orderNumber;
    }
}
