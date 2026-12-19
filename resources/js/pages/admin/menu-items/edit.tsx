import { Head, Link } from '@inertiajs/react';
import MenuItemForm from '@/components/admin/menu-item-form';
import { Button } from '@/components/ui/button';
import { index } from '@/routes/admin/menu-items';

type Category = {
    id: number;
    name: string;
};

type MenuItem = {
    id: number;
    name: string;
    category_id: number;
    description: string | null;
    price: string;
    image_url: string | null;
    is_available: boolean;
};

export default function EditMenuItem({
    categories,
    menuItem,
}: {
    categories: Category[];
    menuItem: MenuItem;
}) {
    return (
        <>
            <Head title={`Edit ${menuItem.name}`} />
            <main className="space-y-6 p-4 sm:p-6">
                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
                            Savora Admin
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                            Edit menu item
                        </h1>
                    </div>
                    <Button asChild variant="outline">
                        <Link href={index()}>Back to menu</Link>
                    </Button>
                </header>
                <section className="rounded-2xl border bg-card p-5 sm:p-8">
                    <MenuItemForm categories={categories} menuItem={menuItem} />
                </section>
            </main>
        </>
    );
}

EditMenuItem.layout = {
    breadcrumbs: [{ title: 'Edit menu item', href: index() }],
};
