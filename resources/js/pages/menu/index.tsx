
import { useState } from 'react';
import { Form, Head, Link, router } from '@inertiajs/react';
import { Search, ShoppingCart } from 'lucide-react';
import PaginationLinks, {
    type PaginationLink,
} from '@/components/pagination-links';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { index, show } from '@/routes/menu';

type Category = {
    id: number;
    name: string;
};

type MenuItem = {
    id: number;
    name: string;
    description: string | null;
    price: string;
    image_url: string | null;
    category: Category;
};

type Props = {
    menuItems: {
        data: MenuItem[];
        links: PaginationLink[];
        total: number;
    };
    categories: Category[];
    filters: {
        search: string;
        category: string;
    };
};

export default function MenuIndex({
    menuItems,
    categories,
    filters,
}: Props) {
    const [message, setMessage] = useState('');

    const addToCart = (menuItem: MenuItem) => {
        setMessage('');

        router.post(`/cart/${menuItem.id}`, {}, {
            preserveScroll: true,
            onSuccess: () => {
                setMessage(`${menuItem.name} added to your cart!`);
            },
        });
    };

    return (
        <>
            <Head title="Fresh from our kitchen" />

            <main className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:py-12">
                <header className="grid gap-5 rounded-3xl bg-gradient-to-br from-amber-50 via-orange-50 to-rose-100 p-6 text-stone-900 sm:p-10 dark:from-stone-900 dark:via-stone-900 dark:to-stone-800 dark:text-stone-50">

                    <div className="flex items-center justify-between gap-4">
                        <p className="text-sm font-semibold tracking-[0.22em] text-orange-700 uppercase dark:text-orange-300">
                            Savora · Made with care
                        </p>

                        <Button asChild variant="outline">
                            <Link href="/cart">
                                <ShoppingCart className="mr-2 size-4" />
                                My Cart
                            </Link>
                        </Button>
                    </div>

                    <div className="grid gap-3">
                        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
                            A little something delicious.
                        </h1>

                        <p className="max-w-xl text-stone-600 dark:text-stone-300">
                            Browse the dishes our kitchen is preparing today.
                        </p>
                    </div>

                    <Form
                        action={index.url()}
                        method="get"
                        className="grid gap-3 rounded-2xl border border-white/60 bg-white/80 p-3 shadow-sm sm:grid-cols-[1fr_220px_auto] dark:border-white/10 dark:bg-black/20"
                    >
                        {({ processing }) => (
                            <>
                                <label className="relative">
                                    <span className="sr-only">Search menu</span>

                                    <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />

                                    <Input
                                        name="search"
                                        defaultValue={filters.search}
                                        placeholder="Search dishes"
                                        className="border-0 bg-transparent pl-9 shadow-none"
                                    />
                                </label>

                                <label>
                                    <span className="sr-only">
                                        Filter by category
                                    </span>

                                    <select
                                        name="category"
                                        defaultValue={filters.category}
                                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                                    >
                                        <option value="">
                                            All categories
                                        </option>

                                        {categories.map((category) => (
                                            <option
                                                key={category.id}
                                                value={category.id}
                                            >
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <Button type="submit" disabled={processing}>
                                    {processing
                                        ? 'Searching...'
                                        : 'Find dishes'}
                                </Button>
                            </>
                        )}
                    </Form>
                </header>

                {message && (
                    <div
                        role="status"
                        className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm font-medium text-green-800"
                    >
                        {message}
                    </div>
                )}

                {menuItems.data.length === 0 ? (
                    <section className="rounded-2xl border border-dashed p-10 text-center">
                        <h2 className="text-lg font-medium">
                            No dishes match those filters
                        </h2>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Try another search or browse all categories.
                        </p>

                        <Button asChild variant="outline" className="mt-5">
                            <Link href={index()}>
                                Clear filters
                            </Link>
                        </Button>
                    </section>
                ) : (
                    <>
                        <div className="flex items-end justify-between gap-4">
                            <div>
                                <h2 className="text-2xl font-semibold tracking-tight">
                                    On the menu
                                </h2>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    {menuItems.total} delicious options
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {menuItems.data.map((menuItem) => (
                                <article
                                    key={menuItem.id}
                                    className="group overflow-hidden rounded-2xl border bg-card transition hover:-translate-y-0.5 hover:shadow-lg"
                                >
                                    <Link
                                        href={show(menuItem.id)}
                                        className="block"
                                    >
                                        {menuItem.image_url ? (
                                            <img
                                                src={menuItem.image_url}
                                                alt={menuItem.name}
                                                loading="lazy"
                                                className="h-52 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                                            />
                                        ) : (
                                            <div className="grid h-52 place-items-center bg-gradient-to-br from-orange-100 via-amber-50 to-rose-100 text-sm font-medium text-orange-900 dark:from-orange-950 dark:via-stone-900 dark:to-rose-950 dark:text-orange-100">
                                                Savora kitchen
                                            </div>
                                        )}

                                        <div className="grid gap-3 p-5">
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                                                        {menuItem.category.name}
                                                    </p>

                                                    <h3 className="mt-1 font-semibold">
                                                        {menuItem.name}
                                                    </h3>
                                                </div>

                                                <span className="font-semibold whitespace-nowrap">
                                                    ₱{menuItem.price}
                                                </span>
                                            </div>

                                            <p className="line-clamp-2 min-h-10 text-sm text-muted-foreground">
                                                {menuItem.description ||
                                                    'Prepared fresh in our kitchen.'}
                                            </p>

                                            <span className="text-sm font-medium text-primary">
                                                View dish
                                            </span>
                                        </div>
                                    </Link>

                                    <div className="px-5 pb-5">
                                        <Button
                                            type="button"
                                            className="w-full"
                                            onClick={() => addToCart(menuItem)}
                                        >
                                            <ShoppingCart className="mr-2 size-4" />
                                            Add to Cart
                                        </Button>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <PaginationLinks links={menuItems.links} />
                    </>
                )}
            </main>
        </>
    );
}
