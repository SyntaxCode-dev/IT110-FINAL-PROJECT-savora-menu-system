
import { Head, Link } from '@inertiajs/react';

type OrderItem = {
    id: number;
    item_name: string;
    price: string;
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

export default function OrderHistory({ orders }: Props) {
    return (
        <>
            <Head title="Order History" />

            <div className="min-h-screen bg-stone-50 px-6 py-12">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-8">
                        <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
                            Savora
                        </p>
                        <h1 className="mt-2 text-3xl font-bold text-stone-900">
                            My Orders
                        </h1>
                        <p className="mt-2 text-stone-600">
                            View your previous orders and their current status.
                        </p>
                    </div>

                    {orders.data.length === 0 ? (
                        <div className="rounded-xl border border-stone-200 bg-white p-10 text-center">
                            <h2 className="text-xl font-semibold text-stone-800">
                                No orders yet
                            </h2>
                            <p className="mt-2 text-stone-500">
                                Your orders will appear here once you place one.
                            </p>
                            <Link
                                href="/menu"
                                className="mt-5 inline-block rounded-lg bg-amber-700 px-5 py-3 font-semibold text-white hover:bg-amber-800"
                            >
                                Explore Menu
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-5">
                            {orders.data.map((order) => (
                                <div
                                    key={order.id}
                                    className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-4">
                                        <div>
                                            <h2 className="font-bold text-stone-900">
                                                {order.order_number}
                                            </h2>
                                            <p className="mt-1 text-sm text-stone-500">
                                                {new Date(order.created_at).toLocaleDateString()}
                                            </p>
                                        </div>

                                        <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium capitalize text-amber-800">
                                            {order.status}
                                        </span>
                                    </div>

                                    <div className="space-y-3 py-4">
                                        {order.order_items.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex justify-between gap-4 text-sm"
                                            >
                                                <span className="text-stone-700">
                                                    {item.item_name} × {item.quantity}
                                                </span>
                                                <span className="font-medium text-stone-800">
                                                    ₱{Number(item.subtotal).toFixed(2)}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-wrap justify-between gap-3 border-t border-stone-100 pt-4">
                                        <div className="text-sm text-stone-500">
                                            <p className="capitalize">
                                                {order.order_type}
                                            </p>
                                            <p className="mt-1">
                                                Payment: {order.payment_status}
                                            </p>
                                        </div>

                                        <p className="text-lg font-bold text-stone-900">
                                            Total: ₱{Number(order.total).toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {orders.links.length > 3 && (
                        <div className="mt-8 flex flex-wrap justify-center gap-2">
                            {orders.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url ?? '#'}
                                    preserveScroll
                                    className={`rounded-lg px-4 py-2 text-sm ${
                                        link.active
                                            ? 'bg-amber-700 text-white'
                                            : 'bg-white text-stone-700 hover:bg-stone-100'
                                    } ${!link.url ? 'pointer-events-none opacity-40' : ''}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
