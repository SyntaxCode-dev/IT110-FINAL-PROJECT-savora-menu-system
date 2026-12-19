<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\MenuItem;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/dashboard', [
            'stats' => [
                'totalOrders' => Order::count(),

                'pendingOrders' => Order::where(
                    'status',
                    'pending'
                )->count(),

                'totalMenuItems' => MenuItem::count(),

                'totalCustomers' => User::where(
                    'role',
                    'customer'
                )->count(),
            ],

            'orderStatuses' => [
                'pending' => Order::where('status', 'pending')->count(),
                'processing' => Order::where('status', 'processing')->count(),
                'completed' => Order::where('status', 'completed')->count(),
                'cancelled' => Order::where('status', 'cancelled')->count(),
            ],

            'recentOrders' => Order::with('user:id,name')
                ->latest()
                ->take(5)
                ->get([
                    'id',
                    'order_number',
                    'user_id',
                    'total',
                    'status',
                    'created_at',
                ]),
        ]);
    }
}
