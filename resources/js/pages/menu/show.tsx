import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { index } from '@/routes/menu';

type MenuItem = {
    id: number;
    name: string;
    description: string | null;
    price: string;
    image_url: string | null;
    category: string;
};

export default function MenuShow({ menuItem }: { menuItem: MenuItem }) {
    return (
        <>
            <Head title={menuItem.name} />
            <main className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:py-12">
                <Button asChild variant="ghost" className="w-fit">
                    <Link href={index()}>
                        <ArrowLeft aria-hidden="true" />
                        Back to menu
                    </Link>
                </Button>
                <article className="grid overflow-hidden rounded-3xl border bg-card md:grid-cols-2">
                    {menuItem.image_url ? (
                        <img
                            src={menuItem.image_url}
                            alt={menuItem.name}
                            className="h-72 w-full object-cover md:h-full"
                        />
                    ) : (
                        <div className="min-h-72 bg-gradient-to-br from-orange-100 via-amber-50 to-rose-100 dark:from-orange-950 dark:via-stone-900 dark:to-rose-950" />
                    )}
                    <div className="grid content-center gap-5 p-6 sm:p-10">
                        <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
                            {menuItem.category}
                        </p>
                        <div className="flex flex-wrap items-baseline justify-between gap-4">
                            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                {menuItem.name}
                            </h1>
                            <p className="text-xl font-semibold">
                                {menuItem.price}
                            </p>
                        </div>
                        <p className="leading-7 text-muted-foreground">
                            {menuItem.description ||
                                'Prepared fresh in our kitchen.'}
                        </p>
                    </div>
                </article>
            </main>
        </>
    );
}
