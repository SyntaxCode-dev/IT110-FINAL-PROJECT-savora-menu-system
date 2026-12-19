import { Head, Link } from '@inertiajs/react';
import CategoryForm from '@/components/admin/category-form';
import { Button } from '@/components/ui/button';
import { index } from '@/routes/admin/categories';

export default function CreateCategory() {
    return (
        <>
            <Head title="Create category" />
            <main className="space-y-6 p-4 sm:p-6">
                <header className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">
                            Savora Admin
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                            Create category
                        </h1>
                    </div>
                    <Button asChild variant="outline">
                        <Link href={index()}>Back to categories</Link>
                    </Button>
                </header>
                <section className="rounded-2xl border bg-card p-5 sm:p-8">
                    <CategoryForm />
                </section>
            </main>
        </>
    );
}

CreateCategory.layout = {
    breadcrumbs: [{ title: 'Create category', href: index() }],
};
