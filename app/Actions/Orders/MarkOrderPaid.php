<?php

namespace App\Actions\Orders;

use App\Models\Order;
use App\Models\User;
use Illuminate\Auth\Access\AuthorizationException;


class MarkOrderPaid
{
    public function handle(User $admin, Order $order): Order
    {
        if (! $admin->isAdmin()) {
            throw new AuthorizationException('Only an administrator can mark an order as paid.');
        }

        $order->update([
            'payment_status' => 'paid',
        ]);

        return $order;
    }
}
