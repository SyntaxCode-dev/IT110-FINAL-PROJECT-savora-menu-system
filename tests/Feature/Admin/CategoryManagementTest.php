<?php

use App\Models\Category;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

test('admins can create, edit, and delete categories with images', function () {
    Storage::fake('public');
    $admin = User::factory()->create(['role' => 'admin']);
    $firstImage = UploadedFile::fake()->createWithContent(
        'starters.png',
        base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/JkQAAAAASUVORK5CYII='),
    );

    $this->actingAs($admin)
        ->post(route('admin.categories.store'), [
            'name' => 'Starters',
            'description' => 'Small plates to begin the meal.',
            'image' => $firstImage,
        ])
        ->assertRedirect(route('admin.categories.index', absolute: false));

    $category = Category::query()->where('name', 'Starters')->firstOrFail();
    $firstImagePath = $category->image;
    Storage::disk('public')->assertExists($firstImagePath);

    $category->menuItems()->create([
        'name' => 'Olive plate',
        'price' => '6.50',
        'is_available' => true,
    ]);

    $this->get(route('admin.categories.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/categories/index')
            ->where('categories.data.0.menu_items_count', 1),
        );

    $secondImage = UploadedFile::fake()->createWithContent(
        'small-plates.png',
        base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/JkQAAAAASUVORK5CYII='),
    );

    $this->post(route('admin.categories.update', $category), [
        '_method' => 'put',
        'name' => 'Small Plates',
        'description' => 'Fresh small plates.',
        'image' => $secondImage,
    ])->assertRedirect(route('admin.categories.index', absolute: false));

    $category->refresh();
    expect($category->name)->toBe('Small Plates');
    Storage::disk('public')->assertMissing($firstImagePath);
    Storage::disk('public')->assertExists($category->image);

    $this->from(route('admin.categories.index'))
        ->delete(route('admin.categories.destroy', $category))
        ->assertRedirect(route('admin.categories.index'));

    $this->assertModelExists($category);

    $category->menuItems()->delete();

    $this->delete(route('admin.categories.destroy', $category))
        ->assertRedirect(route('admin.categories.index', absolute: false));

    $this->assertDatabaseMissing('categories', ['id' => $category->id]);
    Storage::disk('public')->assertMissing($category->image);
});

test('category names must be unique', function () {
    $admin = User::factory()->create(['role' => 'admin']);
    Category::query()->create(['name' => 'Desserts']);

    $this->actingAs($admin)
        ->from(route('admin.categories.create'))
        ->post(route('admin.categories.store'), [
            'name' => 'Desserts',
        ])
        ->assertSessionHasErrors('name');
});

test('customers and guests cannot access category management', function () {
    $category = Category::query()->create(['name' => 'Beverages']);
    $customer = User::factory()->create(['role' => 'customer']);

    $this->get(route('admin.categories.index'))
        ->assertRedirect(route('login'));

    $this->actingAs($customer)
        ->get(route('admin.categories.index'))
        ->assertForbidden();

    $this->actingAs($customer)
        ->delete(route('admin.categories.destroy', $category))
        ->assertForbidden();

    $this->assertModelExists($category);
});
