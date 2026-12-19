<?php

use App\Models\Category;
use App\Models\MenuItem;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;

test('admins can create, edit, toggle, and delete menu items with image snapshots preserved', function () {
    Storage::fake('public');
    $admin = User::factory()->create(['role' => 'admin']);
    $category = Category::query()->create(['name' => 'Main Courses']);
    $otherCategory = Category::query()->create(['name' => 'Lunch Specials']);
    $firstImage = UploadedFile::fake()->createWithContent(
        'pasta.png',
        base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/JkQAAAAASUVORK5CYII='),
    );

    $this->actingAs($admin)
        ->post(route('admin.menu-items.store'), [
            'name' => 'Roasted tomato pasta',
            'category_id' => $category->id,
            'description' => 'Pasta with slow-roasted tomatoes.',
            'price' => '18.50',
            'image' => $firstImage,
            'is_available' => '1',
        ])
        ->assertRedirect(route('admin.menu-items.index', absolute: false));

    $menuItem = MenuItem::query()->where('name', 'Roasted tomato pasta')->firstOrFail();
    $firstImagePath = $menuItem->image;
    Storage::disk('public')->assertExists($firstImagePath);

    $customer = User::factory()->create();
    $order = $customer->orders()->create([
        'order_number' => 'SAV-TEST-MENU-001',
        'order_type' => 'pickup',
        'subtotal' => '18.50',
        'total' => '18.50',
    ]);
    $orderItem = $order->orderItems()->create([
        'menu_item_id' => $menuItem->id,
        'item_name' => 'Roasted tomato pasta',
        'price' => '18.50',
        'quantity' => 1,
        'subtotal' => '18.50',
    ]);

    $secondImage = UploadedFile::fake()->createWithContent(
        'pasta-special.png',
        base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/JkQAAAAASUVORK5CYII='),
    );

    $this->post(route('admin.menu-items.update', $menuItem), [
        '_method' => 'put',
        'name' => 'Pasta special',
        'category_id' => $otherCategory->id,
        'description' => 'A new seasonal pasta.',
        'price' => '21.00',
        'image' => $secondImage,
        'is_available' => '0',
    ])->assertRedirect(route('admin.menu-items.index', absolute: false));

    $menuItem->refresh();
    expect($menuItem->name)->toBe('Pasta special')
        ->and($menuItem->category_id)->toBe($otherCategory->id)
        ->and($menuItem->price)->toBe('21.00')
        ->and($menuItem->is_available)->toBeFalse();
    Storage::disk('public')->assertMissing($firstImagePath);
    Storage::disk('public')->assertExists($menuItem->image);

    $this->actingAs($admin)
        ->get(route('admin.menu-items.index'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/menu-items/index')
            ->where('menuItems.data.0.category', 'Lunch Specials')
            ->where('menuItems.data.0.is_available', false),
        );

    $this->delete(route('admin.menu-items.destroy', $menuItem))
        ->assertRedirect(route('admin.menu-items.index', absolute: false));

    $this->assertDatabaseHas('order_items', [
        'id' => $orderItem->id,
        'menu_item_id' => null,
        'item_name' => 'Roasted tomato pasta',
        'price' => '18.50',
    ]);
    Storage::disk('public')->assertMissing($menuItem->image);
});

it('validates menu item prices and category references', function (string $field, string $value) {
    $admin = User::factory()->create(['role' => 'admin']);
    $category = Category::query()->create(['name' => 'Sides']);

    $this->actingAs($admin)
        ->from(route('admin.menu-items.create'))
        ->post(route('admin.menu-items.store'), [
            'name' => 'Side salad',
            'category_id' => $field === 'category_id' ? $value : $category->id,
            'price' => $field === 'price' ? $value : '5.00',
            'is_available' => '1',
        ])
        ->assertSessionHasErrors($field);
})->with([
    'negative price' => ['price', '-0.01'],
    'unknown category' => ['category_id', '99999999'],
]);

test('menu item uploads accept image files and reject non-images', function () {
    $admin = User::factory()->create(['role' => 'admin']);
    $category = Category::query()->create(['name' => 'Drinks']);
    Storage::fake('public');

    $this->actingAs($admin)
        ->from(route('admin.menu-items.create'))
        ->post(route('admin.menu-items.store'), [
            'name' => 'Fresh lemonade',
            'category_id' => $category->id,
            'price' => '4.50',
            'image' => UploadedFile::fake()->create('notes.txt', 10, 'text/plain'),
            'is_available' => '1',
        ])
        ->assertSessionHasErrors('image');

    $this->assertDatabaseMissing('menu_items', ['name' => 'Fresh lemonade']);
    expect(Storage::disk('public')->allFiles())->toBe([]);
});

test('customers and guests cannot access menu item management', function () {
    $category = Category::query()->create(['name' => 'Breakfast']);
    $menuItem = $category->menuItems()->create([
        'name' => 'Oatmeal bowl',
        'price' => '7.00',
    ]);
    $customer = User::factory()->create(['role' => 'customer']);

    $this->get(route('admin.menu-items.index'))
        ->assertRedirect(route('login'));

    $this->actingAs($customer)
        ->get(route('admin.menu-items.index'))
        ->assertForbidden();

    $this->actingAs($customer)
        ->delete(route('admin.menu-items.destroy', $menuItem))
        ->assertForbidden();

    $this->assertModelExists($menuItem);
});
