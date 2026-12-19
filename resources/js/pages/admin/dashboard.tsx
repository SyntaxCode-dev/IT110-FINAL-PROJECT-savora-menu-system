
import { Head, Link } from '@inertiajs/react';
import {
    ShoppingBag,
    Clock,
    Utensils,
    Users,
    PlusCircle,
    FolderOpen,
    ClipboardList,
    CheckCircle,
    XCircle,
} from 'lucide-react';

type Stats = {
    totalOrders: number;
    pendingOrders: number;
    totalMenuItems: number;
    totalCustomers: number;
};

type RecentOrder = {
    id: number;
    order_number: string;
    user: {
        id: number;
        name: string;
    } | null;
    total: string;
    status: string;
    created_at: string;
};

type Props = {
    stats: Stats;
    orderStatuses: {
        pending: number;
        processing: number;
        completed: number;
        cancelled: number;
    };
    recentOrders: RecentOrder[];
};

export default function AdminDashboard({
    stats,
    orderStatuses,
    recentOrders,
}: Props) {
    const cards = [
        {
            title: 'Total Orders',
            value: stats.totalOrders,
            icon: ShoppingBag,
        },
        {
            title: 'Pending Orders',
            value: stats.pendingOrders,
            icon: Clock,
        },
        {
            title: 'Menu Items',
            value: stats.totalMenuItems,
            icon: Utensils,
        },
        {
            title: 'Customers',
            value: stats.totalCustomers,
            icon: Users,
        },
    ];

    const statuses = [
        { name: 'Pending', value: orderStatuses.pending, icon: Clock },
        {
            name: 'Processing',
            value: orderStatuses.processing,
            icon: ShoppingBag,
        },
        {
            name: 'Completed',
            value: orderStatuses.completed,
            icon: CheckCircle,
        },
        {
            name: 'Cancelled',
            value: orderStatuses.cancelled,
            icon: XCircle,
        },
    ];

    return (
        <>
            <Head title="Admin Dashboard" />

            <div className="space-y-8 p-6">
                {/* Header */}
                <div>
                    <p className="text-sm text-muted-foreground">
                        Savora Administration
                    </p>
                    <h1 className="mt-1 text-3xl font-bold">
                        Admin Dashboard
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                        Monitor restaurant activity and manage your
                        operations.
                    </p>
                </div>

                {/* Summary Cards */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {cards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div
                                key={card.title}
                                className="rounded-xl border bg-card p-5 shadow-sm"
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-muted-foreground">
                                        {card.title}
                                    </p>
                                    <Icon className="size-5 text-muted-foreground" />
                                </div>

                                <p className="mt-3 text-3xl font-bold">
                                    {card.value}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Order Status */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold">
                        Order Overview
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {statuses.map((status) => {
                            const Icon = status.icon;

                            return (
                                <div
                                    key={status.name}
                                    className="flex items-center gap-4 rounded-xl border bg-card p-4"
                                >
                                    <Icon className="size-6 text-muted-foreground" />

                                    <div>
                                        <p className="text-2xl font-bold">
                                            {status.value}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {status.name}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Quick Actions */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold">
                        Quick Actions
                    </h2>

                    <div className="grid gap-3 sm:grid-cols-3">
                        <Link
                            href="/admin/menu-items/create"
                            className="flex items-center gap-3 rounded-xl border p-4 transition hover:bg-muted"
                        >
                            <PlusCircle className="size-5" />
                            <span className="font-medium">
                                Add Menu Item
                            </span>
                        </Link>

                        <Link
                            href="/admin/categories"
                            className="flex items-center gap-3 rounded-xl border p-4 transition hover:bg-muted"
                        >
                            <FolderOpen className="size-5" />
                            <span className="font-medium">
                                Manage Categories
                            </span>
                        </Link>

                        <Link
                            href="/admin/orders"
                            className="flex items-center gap-3 rounded-xl border p-4 transition hover:bg-muted"
                        >
                            <ClipboardList className="size-5" />
                            <span className="font-medium">
                                Manage Orders
                            </span>
                        </Link>
                    </div>
                </section>

                {/* Recent Orders */}
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold">
                            Recent Orders
                        </h2>

                        <Link
                            href="/admin/orders"
                            className="text-sm font-medium text-primary hover:underline"
                        >
                            View All
                        </Link>
                    </div>

                    <div className="overflow-x-auto rounded-xl border">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50">
                                <tr>
                                    <th className="p-4 text-left">
                                        Order Number
                                    </th>
                                    <th className="p-4 text-left">
                                        Customer
                                    </th>
                                    <th className="p-4 text-left">
                                        Total
                                    </th>
                                    <th className="p-4 text-left">
                                        Status
                                    </th>
                                    <th className="p-4 text-left">
                                        Date
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {recentOrders.length > 0 ? (
                                    recentOrders.map((order) => (
                                        <tr
                                            key={order.id}
                                            className="border-t"
                                        >
                                            <td className="p-4 font-medium">
                                                {order.order_number}
                                            </td>

                                            <td className="p-4">
                                                {order.user?.name ?? 'Unknown'}
                                            </td>

                                            <td className="p-4">
                                                ₱{Number(order.total).toFixed(2)}
                                            </td>

                                            <td className="p-4">
                                                <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium capitalize">
                                                    {order.status}
                                                </span>
                                            </td>

                                            <td className="p-4 text-muted-foreground">
                                                {new Date(
                                                    order.created_at,
                                                ).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="p-8 text-center text-muted-foreground"
                                        >
                                            No orders have been placed yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </>
    );
}
