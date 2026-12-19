import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import PaginationLinks, {
    type PaginationLink,
} from '@/components/pagination-links';
import { Button } from '@/components/ui/button';
import { index, create, destroy, edit } from '@/routes/admin/categories';

type Category = {
    id: number;
    name: string;
    description: string | null;
    image_url: string | null;
    menu_items_count: number;
};

type Props = {
    categories: {
        data: Category[];
        links: PaginationLink[];
        total: number;
    };
};

export default function CategoriesIndex({ categories }: Props) {
    function deleteCategory(category: Category) {
        if (
            !window.confirm(
                `Delete "${category.name}"? Categories with menu items cannot be deleted.`,
            )
        ) {
            return;
        }

        router.delete(destroy.url(category.id), {
            preserveScroll: true,
        });
    }

    return (
        <>
            <Head title="Categories" />
            <main className="space-y-6 p-4 sm:p-6">
                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                        <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
                            Savora Admin
                        </p>
                        <h1 className="text-3xl font-semibold tracking-tight">
                            Categories
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Organize the dishes on your restaurant menu.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={create()}>
                            <Plus aria-hidden="true" />
                            Add category
                        </Link>
                    </Button>
                </header>

                {categories.data.length === 0 ? (
                    <section className="rounded-2xl border border-dashed p-10 text-center">
                        <h2 className="text-lg font-medium">
                            No categories yet
                        </h2>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Create your first category to start organizing menu
                            items.
                        </p>
                        <Button asChild className="mt-5">
                            <Link href={create()}>Create category</Link>
                        </Button>
                    </section>
                ) : (
                    <>
                        <div className="overflow-hidden rounded-2xl border bg-card">
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[640px] text-left text-sm">
                                    <thead className="bg-muted/50 text-muted-foreground">
                                        <tr>
                                            <th className="px-5 py-3 font-medium">
                                                Category
                                            </th>
                                            <th className="px-5 py-3 font-medium">
                                                Menu items
                                            </th>
                                            <th className="px-5 py-3 text-right font-medium">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {categories.data.map((category) => (
                                            <tr key={category.id}>
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-3">
                                                        {category.image_url ? (
                                                            <img
                                                                src={
                                                                    category.image_url
                                                                }
                                                                alt=""
                                                                className="size-12 rounded-lg object-cover"
                                                            />
                                                        ) : (
                                                            <div className="size-12 rounded-lg bg-primary/10" />
                                                        )}
                                                        <div className="min-w-0">
                                                            <p className="font-medium">
                                                                {category.name}
                                                            </p>
                                                            <p className="max-w-md truncate text-muted-foreground">
                                                                {category.description ||
                                                                    'No description'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4">
                                                    {category.menu_items_count}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="flex justify-end gap-2">
                                                        <Button
                                                            asChild
                                                            variant="outline"
                                                            size="sm"
                                                        >
                                                            <Link
                                                                href={edit(
                                                                    category.id,
                                                                )}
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
                                                                deleteCategory(
                                                                    category,
                                                                )
                                                            }
                                                            aria-label={`Delete ${category.name}`}
                                                        >
                                                            <Trash2 aria-hidden="true" />
                                                            Delete
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
                            <span>{categories.total} categories</span>
                            <PaginationLinks links={categories.links} />
                        </div>
                    </>
                )}
            </main>
        </>
    );
}

CategoriesIndex.layout = {
    breadcrumbs: [{ title: 'Categories', href: index() }],
};
