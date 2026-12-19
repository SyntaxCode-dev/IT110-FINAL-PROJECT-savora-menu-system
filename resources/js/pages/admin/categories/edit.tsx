import { Head, Link } from '@inertiajs/react';
import CategoryForm from '@/components/admin/category-form';
import { Button } from '@/components/ui/button';
import { index } from '@/routes/admin/categories';

type Category = {
    id: number;
    name: string;
    description: string | null;
    image_url: string | null;
};

export default function EditCategory({ category }: { category: Category }) {
    return (
        <>
            <Head title={`Edit ${category.name}`} />
            <main className="space-y-6 p-4 sm:p-6">
                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
                            Savora Admin
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                            Edit category
                        </h1>
                    </div>
                    <Button asChild variant="outline">
                        <Link href={index()}>Back to categories</Link>
                    </Button>
                </header>
                <section className="rounded-2xl border bg-card p-5 sm:p-8">
                    <CategoryForm category={category} />
                </section>
            </main>
        </>
    );
}

EditCategory.layout = {
    breadcrumbs: [{ title: 'Edit category', href: index() }],
};
