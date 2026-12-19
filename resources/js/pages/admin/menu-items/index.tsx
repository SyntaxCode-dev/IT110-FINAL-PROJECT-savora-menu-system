import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import PaginationLinks, {
    type PaginationLink,
} from '@/components/pagination-links';
import { Button } from '@/components/ui/button';
import {
    index,
    create,
    destroy,
    edit,
    update,
} from '@/routes/admin/menu-items';

type MenuItem = {
    id: number;
    category_id: number;
    name: string;
    description: string | null;
    price: string;
    image_url: string | null;
    is_available: boolean;
    category: string;
};

type Props = {
    menuItems: {
        data: MenuItem[];
        links: PaginationLink[];
        total: number;
    };
};

export default function MenuItemsIndex({ menuItems }: Props) {
    function deleteMenuItem(menuItem: MenuItem) {
        if (!window.confirm(`Delete "${menuItem.name}" from the menu?`)) {
            return;
        }

        router.delete(destroy.url(menuItem.id), { preserveScroll: true });
    }

    function toggleAvailability(menuItem: MenuItem) {
        router.put(
            update.url(menuItem.id),
            {
                name: menuItem.name,
                category_id: menuItem.category_id,
                description: menuItem.description ?? '',
                price: menuItem.price,
                is_available: !menuItem.is_available,
            },
            { preserveScroll: true },
        );
    }

    return (
        <>
            <Head title="Menu management" />
            <main className="space-y-6 p-4 sm:p-6">
                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                        <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
                            Savora Admin
                        </p>
                        <h1 className="text-3xl font-semibold tracking-tight">
                            Menu management
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Update dishes, prices, categories, and availability.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={create()}>
                            <Plus aria-hidden="true" />
                            Add menu item
                        </Link>
                    </Button>
                </header>

                {menuItems.data.length === 0 ? (
                    <section className="rounded-2xl border border-dashed p-10 text-center">
                        <h2 className="text-lg font-medium">
                            No menu items yet
                        </h2>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Add a dish to start building your restaurant menu.
                        </p>
                        <Button asChild className="mt-5">
                            <Link href={create()}>Add menu item</Link>
                        </Button>
                    </section>
                ) : (
                    <>
                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {menuItems.data.map((menuItem) => (
                                <article
                                    key={menuItem.id}
                                    className="overflow-hidden rounded-2xl border bg-card"
                                >
                                    {menuItem.image_url ? (
                                        <img
                                            src={menuItem.image_url}
                                            alt={menuItem.name}
                                            className="h-48 w-full object-cover"
                                        />
                                    ) : (
                                        <div className="h-48 bg-gradient-to-br from-primary/20 via-muted to-secondary/30" />
                                    )}
                                    <div className="grid gap-4 p-5">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <p className="text-xs font-medium tracking-wider text-primary uppercase">
                                                    {menuItem.category}
                                                </p>
                                                <h2 className="mt-1 text-lg font-semibold">
                                                    {menuItem.name}
                                                </h2>
                                            </div>
                                            <span className="font-semibold">
                                                {menuItem.price}
                                            </span>
                                        </div>
                                        <p className="line-clamp-2 min-h-10 text-sm text-muted-foreground">
                                            {menuItem.description ||
                                                'No description provided.'}
                                        </p>
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <Button
                                                type="button"
                                                variant={
                                                    menuItem.is_available
                                                        ? 'secondary'
                                                        : 'outline'
                                                }
                                                size="sm"
                                                onClick={() =>
                                                    toggleAvailability(menuItem)
                                                }
                                            >
                                                {menuItem.is_available
                                                    ? 'Available'
                                                    : 'Unavailable'}
                                            </Button>
                                            <div className="flex gap-2">
                                                <Button
                                                    asChild
                                                    variant="outline"
                                                    size="sm"
                                                >
                                                    <Link
                                                        href={edit(menuItem.id)}
                                                    >
                                                        <Pencil aria-hidden="true" />
                                                        Edit
                                                    </Link>
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() =>
                                                        deleteMenuItem(menuItem)
                                                    }
                                                    aria-label={`Delete ${menuItem.name}`}
                                                >
                                                    <Trash2 aria-hidden="true" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                        <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
                            <span>{menuItems.total} menu items</span>
                            <PaginationLinks links={menuItems.links} />
                        </div>
                    </>
                )}
            </main>
        </>
    );
}

MenuItemsIndex.layout = {
    breadcrumbs: [{ title: 'Menu management', href: index() }],
};
