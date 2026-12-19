
import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState, type FormEvent } from 'react';

type Meal = {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
    strCategory?: string;
    strArea?: string;
};

type Category = {
    idCategory: string;
    strCategory: string;
    strCategoryThumb: string;
    strCategoryDescription: string;
};

type Props = {
    meals: Meal[];
    categories: Category[];
    search: string;
    category: string;
    error: string | null;
};

export default function MealDiscovery({
    meals,
    categories,
    search,
    category,
    error,
}: Props) {
    const [query, setQuery] = useState(search);
    const [visibleCount, setVisibleCount] = useState(6);

    useEffect(() => {
        setVisibleCount(6);
    }, [search, category, meals]);

    const visibleMeals = meals.slice(0, visibleCount);
    const hasMoreMeals = visibleCount < meals.length;

    function handleSearch(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        router.get(
            '/discover',
            { search: query.trim() },
            { preserveState: true, preserveScroll: true },
        );
    }

    function loadMoreMeals() {
        setVisibleCount((current) => current + 6);
    }

    return (
        <>
            <Head title="Discover Flavors" />

            <div className="min-h-screen bg-stone-50">
                <section className="bg-stone-900 px-6 py-20 text-center text-white">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
                        Savora Food Stories
                    </p>

                    <h1 className="mt-4 text-4xl font-bold md:text-5xl">
                        Discover the Flavors
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-stone-300">
                        Explore dishes, discover different cuisines, and
                        find inspiration from recipes around the world.
                    </p>

                    <form
                        onSubmit={handleSearch}
                        className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
                    >
                        <input
                            type="search"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search meals..."
                            className="flex-1 rounded-lg border border-stone-300 bg-white px-4 py-3 text-stone-900 outline-none focus:ring-2 focus:ring-amber-500"
                        />

                        <button
                            type="submit"
                            className="rounded-lg bg-amber-600 px-6 py-3 font-semibold text-white hover:bg-amber-700"
                        >
                            Search
                        </button>
                    </form>
                </section>

                <main className="mx-auto max-w-7xl px-6 py-12">
                    {error && (
                        <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-red-700">
                            {error}
                        </div>
                    )}

                    {/* Search Results */}
                    {!error && search !== '' && (
                        <section>
                            <h2 className="text-2xl font-bold text-stone-900">
                                Search Results
                            </h2>

                            <p className="mt-2 text-stone-500">
                                Results for "{search}"
                            </p>

                            <Link
                                href="/discover"
                                className="mt-3 inline-block text-sm font-semibold text-amber-700 hover:underline"
                            >
                                ← Back to Categories
                            </Link>

                            {meals.length === 0 ? (
                                <p className="mt-8 rounded-lg bg-white p-8 text-center text-stone-500">
                                    No meals found. Try another search.
                                </p>
                            ) : (
                                <>
                                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                        {visibleMeals.map((meal) => (
                                            <Link
                                                key={meal.idMeal}
                                                href={`/discover/${meal.idMeal}`}
                                                className="group overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                            >
                                                <img
                                                    src={meal.strMealThumb}
                                                    alt={meal.strMeal}
                                                    className="h-56 w-full object-cover"
                                                    loading="lazy"
                                                />

                                                <div className="p-5">
                                                    <h3 className="text-lg font-bold text-stone-900 group-hover:text-amber-700">
                                                        {meal.strMeal}
                                                    </h3>

                                                    <p className="mt-2 text-sm text-stone-500">
                                                        {meal.strCategory || 'Meal'}
                                                        {meal.strArea
                                                            ? ` · ${meal.strArea}`
                                                            : ''}
                                                    </p>

                                                    <span className="mt-4 inline-block text-sm font-semibold text-amber-700">
                                                        Explore Recipe →
                                                    </span>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>

                                    {hasMoreMeals && (
                                        <div className="mt-10 text-center">
                                            <button
                                                type="button"
                                                onClick={loadMoreMeals}
                                                className="rounded-lg bg-amber-600 px-8 py-3 font-semibold text-white transition hover:bg-amber-700"
                                            >
                                                Load More Meals
                                            </button>
                                        </div>
                                    )}
                                </>
                            )}
                        </section>
                    )}

                    {/* Category Meals */}
                    {!error && search === '' && category !== '' && (
                        <section>
                            <h2 className="text-2xl font-bold text-stone-900">
                                {category} Meals
                            </h2>

                            <Link
                                href="/discover"
                                className="mt-3 inline-block text-sm font-semibold text-amber-700 hover:underline"
                            >
                                ← Back to Categories
                            </Link>

                            {meals.length === 0 ? (
                                <p className="mt-8 rounded-lg bg-white p-8 text-center text-stone-500">
                                    No meals found in this category.
                                </p>
                            ) : (
                                <>
                                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                        {visibleMeals.map((meal) => (
                                            <Link
                                                key={meal.idMeal}
                                                href={`/discover/${meal.idMeal}`}
                                                className="group overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                            >
                                                <img
                                                    src={meal.strMealThumb}
                                                    alt={meal.strMeal}
                                                    className="h-56 w-full object-cover"
                                                    loading="lazy"
                                                />

                                                <div className="p-5">
                                                    <h3 className="text-lg font-bold text-stone-900 group-hover:text-amber-700">
                                                        {meal.strMeal}
                                                    </h3>

                                                    <span className="mt-4 inline-block text-sm font-semibold text-amber-700">
                                                        Explore Recipe →
                                                    </span>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>

                                    {hasMoreMeals && (
                                        <div className="mt-10 text-center">
                                            <button
                                                type="button"
                                                onClick={loadMoreMeals}
                                                className="rounded-lg bg-amber-600 px-8 py-3 font-semibold text-white transition hover:bg-amber-700"
                                            >
                                                Load More Meals
                                            </button>
                                        </div>
                                    )}
                                </>
                            )}
                        </section>
                    )}

                    {/* Food Categories */}
                    {!error && search === '' && category === '' && (
                        <section>
                            <h2 className="text-2xl font-bold text-stone-900">
                                Explore Food Categories
                            </h2>

                            <p className="mt-2 text-stone-500">
                                Discover different types of dishes and
                                culinary inspirations.
                            </p>

                            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {categories.map((item) => (
                                    <Link
                                        key={item.idCategory}
                                        href={`/discover?category=${encodeURIComponent(item.strCategory)}`}
                                        className="group overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                                    >
                                        <img
                                            src={item.strCategoryThumb}
                                            alt={item.strCategory}
                                            className="h-52 w-full object-cover"
                                            loading="lazy"
                                        />

                                        <div className="p-5">
                                            <h3 className="text-xl font-bold text-stone-900 group-hover:text-amber-700">
                                                {item.strCategory}
                                            </h3>

                                            <p className="mt-2 text-sm leading-relaxed text-stone-500">
                                                {item.strCategoryDescription}
                                            </p>

                                            <span className="mt-4 inline-block text-sm font-semibold text-amber-700">
                                                Explore Category →
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}
                </main>
            </div>
        </>
    );
}
