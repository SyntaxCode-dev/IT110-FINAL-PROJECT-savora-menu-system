import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index, store, update } from '@/routes/admin/categories';

type CategoryData = {
    name: string;
    description: string;
    image: File | null;
};

type CategoryRecord = {
    id: number;
    name: string;
    description: string | null;
    image_url: string | null;
};

export default function CategoryForm({
    category,
}: {
    category?: CategoryRecord;
}) {
    const form = useForm<CategoryData>({
        name: category?.name ?? '',
        description: category?.description ?? '',
        image: null,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (category) {
            form.transform((data) => ({ ...data, _method: 'put' }));
            form.post(update.url(category.id), { forceFormData: true });

            return;
        }

        form.post(store.url(), { forceFormData: true });
    }

    return (
        <form
            onSubmit={submit}
            className="grid max-w-2xl gap-6"
            encType="multipart/form-data"
        >
            <div className="grid gap-2">
                <Label htmlFor="name">Category name</Label>
                <Input
                    id="name"
                    name="name"
                    value={form.data.name}
                    onChange={(event) =>
                        form.setData('name', event.target.value)
                    }
                    required
                    maxLength={255}
                    aria-invalid={Boolean(form.errors.name)}
                />
                <InputError message={form.errors.name} />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <textarea
                    id="description"
                    name="description"
                    value={form.data.description}
                    onChange={(event) =>
                        form.setData('description', event.target.value)
                    }
                    rows={4}
                    maxLength={5000}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                />
                <InputError message={form.errors.description} />
            </div>

            {category?.image_url && (
                <div className="grid gap-2">
                    <Label>Current image</Label>
                    <img
                        src={category.image_url}
                        alt={`${category.name} category`}
                        className="size-32 rounded-lg object-cover"
                    />
                </div>
            )}

            <div className="grid gap-2">
                <Label htmlFor="image">
                    {category?.image_url ? 'Replace image' : 'Category image'}
                </Label>
                <Input
                    id="image"
                    name="image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(event) =>
                        form.setData(
                            'image',
                            event.currentTarget.files?.[0] ?? null,
                        )
                    }
                    aria-invalid={Boolean(form.errors.image)}
                />
                <p className="text-sm text-muted-foreground">
                    JPG, PNG, or WebP up to 5 MB.
                </p>
                <InputError message={form.errors.image} />
            </div>

            {form.progress && (
                <progress
                    className="w-full accent-primary"
                    value={form.progress.percentage}
                    max="100"
                    aria-label="Image upload progress"
                />
            )}

            <div className="flex flex-wrap gap-3">
                <Button type="submit" disabled={form.processing}>
                    {form.processing
                        ? 'Saving...'
                        : category
                          ? 'Save category'
                          : 'Create category'}
                </Button>
                <Button asChild variant="outline">
                    <Link href={index()}>Cancel</Link>
                </Button>
            </div>
        </form>
    );
}
