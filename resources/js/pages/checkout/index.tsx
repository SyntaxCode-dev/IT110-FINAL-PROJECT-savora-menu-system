
import { Head, Link, useForm } from '@inertiajs/react';

type CheckoutItem = {
    id: number;
    name: string;
    price: number;
    quantity: number;
    subtotal: number;
};

type Props = {
    items: CheckoutItem[];
    total: number;
};

export default function Checkout({ items, total }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        order_type: 'delivery',
        delivery_address: '',
        notes: '',
    });

    const formatPrice = (price: number) =>
        `₱${price.toLocaleString('en-PH', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;

    function submitOrder(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        post('/orders', {
            preserveScroll: true,
        });
    }

    if (items.length === 0) {
        return (
            <>
                <Head title="Checkout" />

                <div className="mx-auto max-w-3xl px-6 py-16 text-center">
                    <h1 className="text-3xl font-bold">Your cart is empty</h1>

                    <p className="mt-3 text-muted-foreground">
                        Add some delicious meals before proceeding to checkout.
                    </p>

                    <Link
                        href="/menu"
                        className="mt-6 inline-block rounded-lg bg-primary px-6 py-3 text-primary-foreground"
                    >
                        Browse Menu
                    </Link>
                </div>
            </>
        );
    }

    return (
        <>
            <Head title="Checkout" />

            <div className="mx-auto max-w-5xl px-6 py-10">
                <div className="mb-8">
                    <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
                        Savora
                    </p>

                    <h1 className="mt-2 text-3xl font-bold">
                        Complete Your Order
                    </h1>

                    <p className="mt-2 text-muted-foreground">
                        Review your items and provide your order details.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                    {/* Order Summary */}
                    <section className="rounded-xl border p-6">
                        <h2 className="mb-5 text-xl font-semibold">
                            Order Summary
                        </h2>

                        <div className="space-y-4">
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex justify-between gap-4 border-b pb-4"
                                >
                                    <div>
                                        <p className="font-medium">
                                            {item.name}
                                        </p>

                                        <p className="text-sm text-muted-foreground">
                                            {item.quantity} ×{' '}
                                            {formatPrice(item.price)}
                                        </p>
                                    </div>

                                    <p className="font-medium">
                                        {formatPrice(item.subtotal)}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-5 flex justify-between text-lg font-bold">
                            <span>Total</span>
                            <span>{formatPrice(total)}</span>
                        </div>

                        <Link
                            href="/cart"
                            className="mt-5 inline-block text-sm underline"
                        >
                            Return to Cart
                        </Link>
                    </section>

                    {/* Checkout Form */}
                    <section className="rounded-xl border p-6">
                        <h2 className="mb-5 text-xl font-semibold">
                            Order Details
                        </h2>

                        <form onSubmit={submitOrder} className="space-y-5">
                            <div>
                                <label className="mb-2 block font-medium">
                                    Order Type
                                </label>

                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setData('order_type', 'delivery')
                                        }
                                        className={`rounded-lg border p-3 ${
                                            data.order_type === 'delivery'
                                                ? 'border-primary bg-primary/10'
                                                : ''
                                        }`}
                                    >
                                        Delivery
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setData((current) => ({
                                                ...current,
                                                order_type: 'pickup',
                                                delivery_address: '',
                                            }));
                                        }}
                                        className={`rounded-lg border p-3 ${
                                            data.order_type === 'pickup'
                                                ? 'border-primary bg-primary/10'
                                                : ''
                                        }`}
                                    >
                                        Pickup
                                    </button>
                                </div>

                                {errors.order_type && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.order_type}
                                    </p>
                                )}
                            </div>

                            {data.order_type === 'delivery' && (
                                <div>
                                    <label
                                        htmlFor="delivery_address"
                                        className="mb-2 block font-medium"
                                    >
                                        Delivery Address
                                    </label>

                                    <textarea
                                        id="delivery_address"
                                        value={data.delivery_address}
                                        onChange={(e) =>
                                            setData(
                                                'delivery_address',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Enter your complete delivery address"
                                        rows={4}
                                        required
                                        className="w-full rounded-lg border bg-background p-3"
                                    />

                                    {errors.delivery_address && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.delivery_address}
                                        </p>
                                    )}
                                </div>
                            )}

                            <div>
                                <label
                                    htmlFor="notes"
                                    className="mb-2 block font-medium"
                                >
                                    Order Notes (Optional)
                                </label>

                                <textarea
                                    id="notes"
                                    value={data.notes}
                                    onChange={(e) =>
                                        setData('notes', e.target.value)
                                    }
                                    placeholder="Any special instructions?"
                                    rows={3}
                                    className="w-full rounded-lg border bg-background p-3"
                                />

                                {errors.notes && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.notes}
                                    </p>
                                )}
                            </div>

                            <div className="rounded-lg bg-muted p-4">
                                <p className="font-medium">
                                    Payment Method: Cash
                                </p>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    Payment will be collected when your order
                                    is received or picked up.
                                </p>
                            </div>

                       {(errors as Record<string, string>).items && (
                            <p className="text-sm text-red-600">
                                {(errors as Record<string, string>).items}
                            </p>
                        )}

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-50"
                            >
                                {processing
                                    ? 'Placing Order...'
                                    : 'Place Order'}
                            </button>
                        </form>
                    </section>
                </div>
            </div>
        </>
    );
}
