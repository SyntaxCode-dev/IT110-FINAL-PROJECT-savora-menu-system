
import { Head, router } from '@inertiajs/react';



type OrderItem = {
    id: number;
    item_name: string;
    quantity: number;
    subtotal: string;
};

type Order = {
    id: number;
    order_number: string;
    order_type: string;
    status: string;
    payment_status: string;
    total: string;
    created_at: string;
    user: {
        name: string;
        email: string;
    };
    order_items: OrderItem[];
};

type Props = {
    orders: {
        data: Order[];
        links: {
            url: string | null;
            label: string;
            active: boolean;
        }[];
    };
};

export default function AdminOrders({ orders }: Props) {
    return (
        <>
            <Head title="Order Management" />

            <div className="min-h-screen bg-stone-50 px-6 py-10">
                <div className="mx-auto max-w-6xl">
                    <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
                        Savora Administration
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-stone-900">
                        Order Management
                    </h1>

                    <p className="mt-2 text-stone-600">
                        View and monitor customer orders.
                    </p>

                    <div className="mt-8 space-y-5">
                        {orders.data.length === 0 ? (
                            <div className="rounded-xl bg-white p-8 text-center text-stone-500">
                                No customer orders found.
                            </div>
                        ) : (
                            orders.data.map((order) => (
                                <div
                                    key={order.id}
                                    className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
                                >
                                    <div className="flex flex-wrap justify-between gap-4 border-b border-stone-100 pb-4">
                                        <div>
                                            <h2 className="font-bold text-stone-900">
                                                {order.order_number}
                                            </h2>
                                            <p className="mt-1 text-sm text-stone-500">
                                                {order.user.name} · {order.user.email}
                                            </p>
                                            <p className="mt-1 text-xs text-stone-400">
                                                {new Date(order.created_at).toLocaleString()}
                                            </p>
                                        </div>



<div className="mt-4 border-t border-stone-100 pt-4">
    <label className="mb-2 block text-sm font-semibold text-stone-700">
        Update Order Status
    </label>

    <select
        value={order.status}
        onChange={(event) =>
            router.patch(`/admin/orders/${order.id}`, {
                status: event.target.value,
            })
        }
        className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
    >
        <option value="pending">Pending</option>
        <option value="processing">Processing</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
    </select>
</div>



                                        <div className="text-sm">
                                            <p className="capitalize text-stone-700">
                                                Order: {order.status}
                                            </p>
                                            <p className="mt-1 capitalize text-stone-500">
                                                Payment: {order.payment_status}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-2 py-4">
                                        {order.order_items.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex justify-between gap-4 text-sm"
                                            >
                                                <span className="text-stone-700">
                                                    {item.item_name} × {item.quantity}
                                                </span>
                                                <span className="text-stone-800">
                                                    ₱{Number(item.subtotal).toFixed(2)}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex justify-between border-t border-stone-100 pt-4">
                                        <span className="text-sm capitalize text-stone-500">
                                            {order.order_type}
                                        </span>
                                        <span className="font-bold text-stone-900">
                                            Total: ₱{Number(order.total).toFixed(2)}
                                        </span>
                                    </div>
                                </div>






                            ))
                        )}
                    </div>
                </div>
            </div>

            
        </>
        
    );
}
