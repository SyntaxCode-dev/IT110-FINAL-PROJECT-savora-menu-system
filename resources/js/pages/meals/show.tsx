
import { Head, Link, router, usePage } from '@inertiajs/react';

type Meal = {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
    strCategory: string;
    strArea: string;
    strInstructions: string;
    strYoutube?: string;
    [key: string]: unknown;
};

type Props = {
    meal: Meal | null;
    isFavorite: boolean;
    error: string | null;
};

export default function MealDetails({ meal, isFavorite, error }: Props) {


    const { auth } = usePage().props;
    const isAdmin = auth.user?.role === 'admin';

    const ingredients = Array.from({ length: 20 }, (_, index) => {
        const ingredient = meal?.[`strIngredient${index + 1}`];
        const measure = meal?.[`strMeasure${index + 1}`];

        if (typeof ingredient !== 'string' || !ingredient.trim()) {
            return null;
        }

        return {
            name: ingredient,
            measure: typeof measure === 'string' ? measure : '',
        };
    }).filter((item) => item !== null);



    function addToFavorites() {
        if (!meal) return;

        router.post(
            '/favorites',
            {
                meal_id: meal.idMeal,
                meal_name: meal.strMeal,
                meal_image: meal.strMealThumb,
            },
            {
                preserveScroll: true,
            },
        );
    }

    return (
        <>
            <Head title={meal?.strMeal ?? 'Meal Details'} />

            <div className="min-h-screen bg-stone-50">
                <div className="mx-auto max-w-6xl px-6 py-10">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <Link
                            href="/discover"
                            className="font-semibold text-amber-700 hover:text-amber-800"
                        >
                            ← Back to Discover
                        </Link>


                    {!isAdmin && (
                        <Link
                            href="/favorites"
                            className="font-semibold text-amber-700 hover:text-amber-800"
                        >
                            My Favorites →
                        </Link>

                        )}
                    </div>

                    

                    {error || !meal ? (
                        <div className="mt-8 rounded-lg bg-white p-8 text-center text-stone-600">
                            {error ?? 'Meal information is unavailable.'}
                        </div>
                    ) : (
                        <>
                            <div className="mt-8 grid gap-8 md:grid-cols-2">
                                <img
                                    src={meal.strMealThumb}
                                    alt={meal.strMeal}
                                    className="h-80 w-full rounded-xl object-cover shadow-sm"
                                />

                                <div className="flex flex-col justify-center">
                                    <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
                                        {meal.strArea || 'Food Discovery'}
                                    </p>

                                    <h1 className="mt-3 text-4xl font-bold text-stone-900">
                                        {meal.strMeal}
                                    </h1>

                                    <p className="mt-4 text-stone-500">
                                        Category: {meal.strCategory || 'Uncategorized'}
                                    </p>

                                    <p className="mt-2 text-stone-500">
                                        Cuisine: {meal.strArea || 'Not specified'}
                                    </p>


                                    {!isAdmin && (
                                    <button
                                        type="button"
                                        onClick={addToFavorites}
                                        disabled={isFavorite}
                                        className={`mt-6 w-fit rounded-lg px-5 py-3 font-semibold text-white ${
                                            isFavorite
                                                ? 'cursor-not-allowed bg-stone-400'
                                                : 'bg-amber-600 hover:bg-amber-700'
                                        }`}
                                    >
                                        {isFavorite ? '♥ Already in Favorites' : '♥ Add to Favorites'}
                                    </button>

                                        )}

                                    {meal.strYoutube && (
                                        <a
                                            href={meal.strYoutube}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="mt-3 inline-block w-fit rounded-lg border border-amber-600 px-5 py-3 font-semibold text-amber-700 hover:bg-amber-50"
                                        >
                                            Watch Recipe Video
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="mt-12 grid gap-10 md:grid-cols-3">
                                <section className="rounded-xl bg-white p-6 shadow-sm">
                                    <h2 className="text-xl font-bold text-stone-900">
                                        Ingredients
                                    </h2>

                                    <ul className="mt-5 space-y-3">
                                        {ingredients.map((item, index) => (
                                            <li
                                                key={index}
                                                className="border-b border-stone-100 pb-3 text-sm text-stone-600"
                                            >
                                                <span className="font-medium text-stone-900">
                                                    {item.name}
                                                </span>

                                                <span className="ml-2">
                                                    {item.measure}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>

                                <section className="md:col-span-2">
                                    <div className="rounded-xl bg-white p-6 shadow-sm">
                                        <h2 className="text-xl font-bold text-stone-900">
                                            Preparation Instructions
                                        </h2>

                                        <p className="mt-5 whitespace-pre-line leading-8 text-stone-600">
                                            {meal.strInstructions}
                                        </p>
                                    </div>
                                </section>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}
