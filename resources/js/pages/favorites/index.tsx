
import { Head, Link, router } from '@inertiajs/react';

type Favorite = {
    id: number;
    meal_id: string;
    meal_name: string;
    meal_image: string | null;
    created_at: string;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type Props = {
    favorites: {
        data: Favorite[];
        links: PaginationLink[];
        current_page: number;
        last_page: number;
    };
};

export default function FavoritesIndex({ favorites }: Props) {
    function removeFavorite(id: number) {
        if (confirm('Remove this meal from your favorites?')) {
            router.delete(`/favorites/${id}`, {
                preserveScroll: true,
            });
        }
    }

    return (
        <>
            <Head title="My Favorites" />

            <div className="min-h-screen bg-stone-50">
                <section className="bg-stone-900 px-6 py-16 text-center text-white">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
                        Your Personal Collection
                    </p>

                    <h1 className="mt-4 text-4xl font-bold">
                        My Favorites
                    </h1>

                    <p className="mt-3 text-stone-300">
                        Keep your favorite food discoveries in one place.
                    </p>
                </section>

                <main className="mx-auto max-w-7xl px-6 py-12">
                    <div className="mb-8 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-stone-900">
                            Saved Meals
                        </h2>

                        <Link
                            href="/discover"
                            className="font-semibold text-amber-700 hover:underline"
                        >
                            Discover More →
                        </Link>
                    </div>

                    {favorites.data.length === 0 ? (
                        <div className="rounded-xl bg-white p-12 text-center shadow-sm">
                            <h3 className="text-xl font-bold text-stone-900">
                                No favorites yet
                            </h3>

                            <p className="mt-2 text-stone-500">
                                Explore our food collection and save meals
                                you want to revisit.
                            </p>

                            <Link
                                href="/discover"
                                className="mt-6 inline-block rounded-lg bg-amber-600 px-6 py-3 font-semibold text-white hover:bg-amber-700"
                            >
                                Explore Meals
                            </Link>
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {favorites.data.map((favorite) => (
                                <div
                                    key={favorite.id}
                                    className="overflow-hidden rounded-xl bg-white shadow-sm"
                                >
                                    {favorite.meal_image && (
                                        <img
                                            src={favorite.meal_image}
                                            alt={favorite.meal_name}
                                            className="h-56 w-full object-cover"
                                            loading="lazy"
                                        />
                                    )}

                                    <div className="p-5">
                                        <h3 className="text-lg font-bold text-stone-900">
                                            {favorite.meal_name}
                                        </h3>

                                        <Link
                                            href={`/discover/${favorite.meal_id}`}
                                            className="mt-4 inline-block font-semibold text-amber-700 hover:underline"
                                        >
                                            View Recipe →
                                        </Link>

                                        <button
                                            onClick={() => removeFavorite(favorite.id)}
                                            className="mt-4 block text-sm font-semibold text-red-600 hover:underline"
                                        >
                                            Remove Favorite
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {favorites.last_page > 1 && (
                        <div className="mt-10 flex flex-wrap justify-center gap-2">
                            {favorites.links.map((link, index) => (
                                <button
                                    key={index}
                                    disabled={!link.url}
                                    onClick={() => {
                                        if (link.url) {
                                            router.visit(link.url, {
                                                preserveScroll: true,
                                            });
                                        }
                                    }}
                                    className={`rounded-lg border px-4 py-2 text-sm ${
                                        link.active
                                            ? 'border-amber-600 bg-amber-600 text-white'
                                            : 'border-stone-300 bg-white text-stone-700'
                                    } disabled:opacity-40`}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </>
    );
}
