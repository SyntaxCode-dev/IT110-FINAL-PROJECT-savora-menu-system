import { Head, Link } from '@inertiajs/react';
import MenuItemForm from '@/components/admin/menu-item-form';
import { Button } from '@/components/ui/button';
import { index } from '@/routes/admin/menu-items';

type Category = {
    id: number;
    name: string;
};

export default function CreateMenuItem({
    categories,
}: {
    categories: Category[];
}) {
    return (
        <>
            <Head title="Create menu item" />
            <main className="space-y-6 p-4 sm:p-6">
                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
                            Savora Admin
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                            Add a menu item
                        </h1>
                    </div>
                    <Button asChild variant="outline">
                        <Link href={index()}>Back to menu</Link>
                    </Button>
                </header>
                <section className="rounded-2xl border bg-card p-5 sm:p-8">
                    <MenuItemForm categories={categories} />
                </section>
            </main>
        </>
    );
}

CreateMenuItem.layout = {
    breadcrumbs: [{ title: 'Create menu item', href: index() }],
};
