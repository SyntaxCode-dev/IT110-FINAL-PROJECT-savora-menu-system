
import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    BookOpen,
    Heart,
    ShoppingBag,
    Utensils,
    Compass,
} from 'lucide-react';
import { dashboard } from '@/routes';

export default function Dashboard() {
    const quickLinks = [
        {
            title: 'Restaurant Menu',
            description: 'Explore dishes available at Savora.',
            href: '/menu',
            icon: Utensils,
        },
        {
            title: 'Discover Meals',
            description: 'Find inspiration from different cuisines.',
            href: '/discover',
            icon: Compass,
        },
        {
            title: 'My Favorites',
            description: 'View your saved food discoveries.',
            href: '/favorites',
            icon: Heart,
        },
        {
            title: 'My Orders',
            description: 'Check your previous orders and their status.',
            href: '/orders',
            icon: ShoppingBag,
        },
    ];

    return (
        <>
            <Head title="Customer Dashboard" />

            <div className="space-y-8 p-4 md:p-6">
                {/* Welcome Section */}
                <section>
                    <p className="text-sm font-medium text-muted-foreground">
                        Welcome to Savora
                    </p>

                    <h1 className="mt-1 text-3xl font-bold tracking-tight">
                        Your Culinary Journey Starts Here
                    </h1>

                    <p className="mt-2 max-w-2xl text-muted-foreground">
                        Discover delicious meals, explore food stories,
                        and enjoy your favorite dishes.
                    </p>
                </section>

                {/* Featured Banner */}
                <section className="overflow-hidden rounded-2xl border bg-card p-6 md:p-8">
                    <div className="max-w-xl space-y-4">
                        <span className="text-sm font-semibold uppercase tracking-widest text-primary">
                            Discover • Explore • Enjoy
                        </span>

                        <h2 className="text-2xl font-bold md:text-3xl">
                            Something delicious is waiting for you.
                        </h2>

                        <p className="text-muted-foreground">
                            Browse the Savora menu and find something
                            special for your next meal.
                        </p>

                        <Link
                            href="/menu"
                            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                        >
                            Explore Menu
                            <ArrowRight className="size-4" />
                        </Link>
                    </div>
                </section>

                {/* Quick Links */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-xl font-semibold">
                            Explore Savora
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Everything you need in one place.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {quickLinks.map((item) => {
                            const Icon = item.icon;

                            return (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    className="group rounded-xl border bg-card p-5 transition hover:-translate-y-1 hover:shadow-md"
                                >
                                    <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-muted">
                                        <Icon className="size-5" />
                                    </div>

                                    <h3 className="font-semibold">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 text-sm text-muted-foreground">
                                        {item.description}
                                    </p>

                                    <div className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
                                        Explore
                                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {/* Food Stories */}
                <section className="rounded-xl border bg-card p-5 md:p-6">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-muted p-3">
                                <BookOpen className="size-5" />
                            </div>

                            <div>
                                <h2 className="font-semibold">
                                    Stories Behind Every Dish
                                </h2>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    Explore the ingredients, cultures, and
                                    inspiration behind food.
                                </p>
                            </div>
                        </div>

                        <Link
                            href="/stories"
                            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                        >
                            Read Food Stories
                            <ArrowRight className="size-4" />
                        </Link>
                    </div>
                </section>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
