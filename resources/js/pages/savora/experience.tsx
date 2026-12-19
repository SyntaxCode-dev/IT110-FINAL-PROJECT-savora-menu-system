
import { Head, Link } from '@inertiajs/react';

export default function ExperienceSavora() {
    return (
        <>
            <Head title="Experience Savora" />

            <div className="min-h-screen bg-stone-50">
                <section className="relative overflow-hidden bg-stone-900 px-6 py-28 text-center text-white">
                    <div className="mx-auto max-w-4xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
                            Welcome to Savora
                        </p>

                        <h1 className="mt-5 text-5xl font-bold leading-tight md:text-7xl">
                            A Better Way to Experience Food
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-stone-300">
                            Discover delicious meals, explore our restaurant
                            menu, and enjoy a convenient way to place your
                            orders.
                        </p>

                        <div className="mt-9 flex flex-wrap justify-center gap-4">
                            <Link
                                href="/menu"
                                className="rounded-lg bg-amber-600 px-7 py-3 font-semibold text-white transition hover:bg-amber-700"
                            >
                                Explore Our Menu
                            </Link>

                            <Link
                                href="/discover"
                                className="rounded-lg border border-stone-400 px-7 py-3 font-semibold text-white transition hover:bg-stone-800"
                            >
                                Discover Recipes
                            </Link>
                        </div>
                    </div>
                </section>

                <main className="mx-auto max-w-6xl px-6 py-16">
                    <section className="text-center">
                        <p className="text-sm font-bold uppercase tracking-widest text-amber-700">
                            The Savora Experience
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-stone-900">
                            From Discovery to Your Table
                        </h2>

                        <p className="mx-auto mt-5 max-w-2xl leading-8 text-stone-600">
                            Savora brings food discovery and restaurant
                            ordering together in one convenient platform.
                            Explore recipes for inspiration, then browse
                            our actual restaurant offerings.
                        </p>
                    </section>

                    <section className="mt-12 grid gap-8 md:grid-cols-3">
                        <article className="rounded-xl bg-white p-7 shadow-sm">
                            <div className="text-3xl">01</div>

                            <h3 className="mt-5 text-xl font-bold text-stone-900">
                                Discover
                            </h3>

                            <p className="mt-3 leading-7 text-stone-600">
                                Explore recipes, ingredients, and cuisines
                                from different parts of the world.
                            </p>
                        </article>

                        <article className="rounded-xl bg-white p-7 shadow-sm">
                            <div className="text-3xl">02</div>

                            <h3 className="mt-5 text-xl font-bold text-stone-900">
                                Choose
                            </h3>

                            <p className="mt-3 leading-7 text-stone-600">
                                Browse Savora's restaurant menu and select
                                the meals you want to order.
                            </p>
                        </article>

                        <article className="rounded-xl bg-white p-7 shadow-sm">
                            <div className="text-3xl">03</div>

                            <h3 className="mt-5 text-xl font-bold text-stone-900">
                                Enjoy
                            </h3>

                            <p className="mt-3 leading-7 text-stone-600">
                                Add your selections to the cart, complete
                                checkout, and track your orders.
                            </p>
                        </article>
                    </section>

                    <section className="mt-20 rounded-2xl bg-stone-900 px-8 py-14 text-center text-white">
                        <h2 className="text-3xl font-bold">
                            Your Next Food Experience Starts Here
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl leading-7 text-stone-300">
                            Explore our restaurant offerings and discover
                            something delicious to enjoy.
                        </p>

                        <Link
                            href="/menu"
                            className="mt-7 inline-block rounded-lg bg-amber-600 px-7 py-3 font-semibold text-white hover:bg-amber-700"
                        >
                            Order from Savora →
                        </Link>
                    </section>
                </main>
            </div>
        </>
    );
}
