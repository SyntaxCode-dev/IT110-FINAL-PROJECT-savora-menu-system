import { Head, Link } from '@inertiajs/react';
import { Heart, Trophy } from 'lucide-react';

type Food = {
    meal_id: string;
    meal_name: string;
    meal_image: string | null;
    favorite_count: number | string;
};

type Props = {
    foods: Food[];
};

export default function MostFavoriteFoods({ foods }: Props) {
    return (
        <>
            <Head title="Most Favorite Foods" />

            <div className="space-y-6 p-4 md:p-6">
                <div>
                    <h1 className="flex items-center gap-2 text-2xl font-bold">
                        <Trophy className="text-yellow-500" />
                        Most Favorite Foods
                    </h1>

                    <p className="mt-2 text-muted-foreground">
                        Discover the meals that customers love the most.
                    </p>
                </div>

                {foods.length === 0 ? (
                    <div className="rounded-xl border p-8 text-center">
                        <Heart className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />

                        <h2 className="font-semibold">
                            No favorite meals yet
                        </h2>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Meals will appear here when customers add them to
                            their favorites.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {foods.map((food, index) => (
                            <div
                                key={food.meal_id}
                                className="overflow-hidden rounded-xl border bg-card"
                            >
                                <div className="relative">
                                    {food.meal_image ? (
                                        <img
                                            src={food.meal_image}
                                            alt={food.meal_name}
                                            className="h-48 w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-48 items-center justify-center bg-muted">
                                            No image available
                                        </div>
                                    )}

                                    <span className="absolute left-3 top-3 rounded-full bg-background px-3 py-1 text-sm font-bold shadow">
                                        #{index + 1}
                                    </span>
                                </div>

                                <div className="space-y-3 p-4">
                                    <h2 className="text-lg font-semibold">
                                        {food.meal_name}
                                    </h2>

                                    <p className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Heart className="h-4 w-4 text-red-500" />
                                        {Number(food.favorite_count)}{' '}
                                        {Number(food.favorite_count) === 1
                                            ? 'customer'
                                            : 'customers'}{' '}
                                        favorited this meal
                                    </p>

                                    <Link
                                        href={`/discover/${food.meal_id}`}
                                        className="inline-block text-sm font-medium text-primary hover:underline"
                                    >
                                        View Meal →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}