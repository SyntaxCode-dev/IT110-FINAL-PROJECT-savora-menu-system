
import { Head, Link } from '@inertiajs/react';

const stories = [
    {
        number: '01',
        title: 'The Beauty of Ingredients',
        description:
            'Every memorable dish begins with ingredients. Discover how fresh produce, herbs, spices, and carefully selected flavors come together to create something special.',
        tag: 'Ingredients',
    },
    {
        number: '02',
        title: 'A Journey Across Cuisines',
        description:
            'Different cultures have different ways of preparing and enjoying food. Explore culinary traditions and discover how local ingredients shape dishes around the world.',
        tag: 'Food Culture',
    },
    {
        number: '03',
        title: 'The Stories Behind Every Dish',
        description:
            'Food carries traditions, memories, and creativity. Behind every recipe is a story that connects people, places, and generations.',
        tag: 'Food Stories',
    },
];

export default function FoodStories() {
    return (
        <>
            <Head title="Explore Food Stories" />

            <div className="min-h-screen bg-stone-50">
                <section className="bg-stone-900 px-6 py-24 text-center text-white">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
                        Savora Food Stories
                    </p>

                    <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
                        Explore the Stories Behind Every Flavor
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl leading-8 text-stone-300">
                        Food is more than something we eat. It represents
                        culture, creativity, tradition, and the experiences
                        we share with others.
                    </p>
                </section>

                <main className="mx-auto max-w-6xl px-6 py-16">
                    <section className="mb-16">
                        <p className="text-sm font-bold uppercase tracking-widest text-amber-700">
                            Beyond the Recipe
                        </p>

                        <h2 className="mt-3 text-3xl font-bold text-stone-900">
                            Every Flavor Has a Story
                        </h2>

                        <p className="mt-5 max-w-3xl leading-8 text-stone-600">
                            From the ingredients we choose to the traditions
                            behind our favorite meals, food gives us a way
                            to understand different cultures and appreciate
                            the creativity behind cooking.
                        </p>
                    </section>

                    <section className="grid gap-8 md:grid-cols-3">
                        {stories.map((story) => (
                            <article
                                key={story.number}
                                className="rounded-xl border border-stone-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                            >
                                <p className="text-sm font-bold text-amber-700">
                                    STORY {story.number}
                                </p>

                                <span className="mt-5 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                                    {story.tag}
                                </span>

                                <h3 className="mt-5 text-xl font-bold text-stone-900">
                                    {story.title}
                                </h3>

                                <p className="mt-4 leading-7 text-stone-600">
                                    {story.description}
                                </p>
                            </article>
                        ))}
                    </section>

                    <section className="mt-20 rounded-2xl bg-amber-100 px-8 py-12 text-center">
                        <h2 className="text-3xl font-bold text-stone-900">
                            Ready to Discover New Flavors?
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl leading-7 text-stone-700">
                            Explore recipes from different cuisines and
                            find inspiration for your next food experience.
                        </p>

                        <Link
                            href="/discover"
                            className="mt-7 inline-block rounded-lg bg-stone-900 px-7 py-3 font-semibold text-white transition hover:bg-stone-700"
                        >
                            Discover Meals →
                        </Link>
                    </section>
                </main>
            </div>
        </>
    );
}
