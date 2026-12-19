
import { Head, router } from '@inertiajs/react';

type CartItem = {
    id: number;
    name: string;
    price: number;
    quantity: number;
    subtotal: number;
};

type Props = {
    items: CartItem[];
    total: number;
};

export default function CartIndex({ items, total }: Props) {
    const peso = (amount: number) =>
        `₱${amount.toFixed(2)}`;

    return (
        <>
            <Head title="My Cart" />

            <div className="mx-auto max-w-5xl px-6 py-12">
                <h1 className="mb-8 text-3xl font-bold">
                    My Shopping Cart
                </h1>

                {items.length === 0 ? (
                    <div className="rounded-xl border p-10 text-center">
                        <h2 className="text-xl font-semibold">
                            Your cart is empty.
                        </h2>
                        <p className="mt-2 text-gray-500">
                            Browse our menu and add something delicious!
                        </p>
                        <a
                            href="/menu"
                            className="mt-5 inline-block rounded-lg bg-black px-6 py-3 text-white"
                        >
                            Browse Menu
                        </a>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-5"
                            >
                                <div>
                                    <h2 className="font-semibold">
                                        {item.name}
                                    </h2>
                                    <p className="text-sm text-gray-500">
                                        {peso(item.price)} each
                                    </p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <input
                                        type="number"
                                        min="1"
                                        max="50"
                                        defaultValue={item.quantity}
                                        className="w-20 rounded-lg border p-2"
                                        onBlur={(event) => {
                                            const quantity = Number(
                                                event.target.value
                                            );

                                            if (
                                                Number.isInteger(quantity) &&
                                                quantity >= 1 &&
                                                quantity <= 50 &&
                                                quantity !== item.quantity
                                            ) {
                                                router.patch(
                                                    `/cart/${item.id}`,
                                                    { quantity }
                                                );
                                            }
                                        }}
                                    />

                                    <strong>
                                        {peso(item.subtotal)}
                                    </strong>

                                    <button
                                        onClick={() =>
                                            router.delete(
                                                `/cart/${item.id}`
                                            )
                                        }
                                        className="text-red-600"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}

                        <div className="rounded-xl bg-gray-100 p-6 text-right">
                            <p className="text-gray-600">
                                Order Total
                            </p>

                            <h2 className="text-3xl font-bold">
                                {peso(total)}
                            </h2>

                            <a
                                href="/checkout"
                                className="mt-5 inline-block rounded-lg bg-black px-8 py-3 text-white"
                            >
                                Proceed to Checkout
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
