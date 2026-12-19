import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { index, store, update } from '@/routes/admin/menu-items';

type CategoryOption = {
    id: number;
    name: string;
};

type MenuItemRecord = {
    id: number;
    name: string;
    category_id: number;
    description: string | null;
    price: string;
    image_url: string | null;
    is_available: boolean;
};

type MenuItemData = {
    name: string;
    category_id: string;
    description: string;
    price: string;
    image: File | null;
    is_available: boolean;
};

export default function MenuItemForm({
    categories,
    menuItem,
}: {
    categories: CategoryOption[];
    menuItem?: MenuItemRecord;
}) {
    const form = useForm<MenuItemData>({
        name: menuItem?.name ?? '',
        category_id: menuItem ? String(menuItem.category_id) : '',
        description: menuItem?.description ?? '',
        price: menuItem?.price ?? '',
        image: null,
        is_available: menuItem?.is_available ?? true,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (menuItem) {
            form.transform((data) => ({ ...data, _method: 'put' }));
            form.post(update.url(menuItem.id), { forceFormData: true });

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
                <Label htmlFor="name">Menu item name</Label>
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
                <Label htmlFor="category_id">Category</Label>
                <select
                    id="category_id"
                    name="category_id"
                    value={form.data.category_id}
                    onChange={(event) =>
                        form.setData('category_id', event.target.value)
                    }
                    required
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    aria-invalid={Boolean(form.errors.category_id)}
                >
                    <option value="" disabled>
                        Choose a category
                    </option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
                <InputError message={form.errors.category_id} />
                {categories.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                        Create a category before adding menu items.
                    </p>
                )}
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

            <div className="grid gap-2">
                <Label htmlFor="price">Price</Label>
                <Input
                    id="price"
                    name="price"
                    type="number"
                    min="0"
                    max="99999999.99"
                    step="0.01"
                    value={form.data.price}
                    onChange={(event) =>
                        form.setData('price', event.target.value)
                    }
                    required
                    aria-invalid={Boolean(form.errors.price)}
                />
                <InputError message={form.errors.price} />
            </div>

            {menuItem?.image_url && (
                <div className="grid gap-2">
                    <Label>Current image</Label>
                    <img
                        src={menuItem.image_url}
                        alt={menuItem.name}
                        className="size-40 rounded-xl object-cover"
                    />
                </div>
            )}

            <div className="grid gap-2">
                <Label htmlFor="image">
                    {menuItem?.image_url ? 'Replace image' : 'Food image'}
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

            <div className="flex items-center gap-3">
                <input
                    id="is_available"
                    name="is_available"
                    type="checkbox"
                    checked={form.data.is_available}
                    onChange={(event) =>
                        form.setData('is_available', event.target.checked)
                    }
                    className="size-4 rounded border-input accent-primary"
                />
                <Label htmlFor="is_available">Available to customers</Label>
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
                <Button
                    type="submit"
                    disabled={form.processing || categories.length === 0}
                >
                    {form.processing
                        ? 'Saving...'
                        : menuItem
                          ? 'Save menu item'
                          : 'Create menu item'}
                </Button>
                <Button asChild variant="outline">
                    <Link href={index()}>Cancel</Link>
                </Button>
            </div>
        </form>
    );
}
