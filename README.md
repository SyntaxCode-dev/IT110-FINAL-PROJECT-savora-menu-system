# Savora Menu System

Savora is a full-stack restaurant menu application built with Laravel, React, Inertia.js, and Tailwind CSS. It provides a searchable public menu, customer account features, and an admin area for managing categories and menu items.

## Features

- Browse and search available menu items
- Filter dishes by category
- View individual menu item details
- Register, sign in, and manage a user profile
- Password updates and two-factor authentication
- Manage menu categories and dishes from the admin area
- Upload, update, or remove menu item images
- Seeded sample categories and dishes
- Role-based access for customer and admin users

## Tech Stack

- Laravel 13
- PHP 8.3+
- Inertia.js 3
- React 19
- TypeScript
- Tailwind CSS 4
- Vite / Vite Plus
- SQLite by default
- Pest for PHP tests

## Requirements

- PHP 8.3 or newer
- Composer
- Node.js and npm
- SQLite

## Local Setup

1. Install PHP dependencies:

   ```bash
   composer install
   ```

2. Create the environment file:

   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

3. Create the SQLite database file:

   ```bash
   touch database/database.sqlite
   ```

4. Run migrations and seed the sample menu:

   ```bash
   php artisan migrate --seed
   ```

5. Install and build frontend dependencies:

   ```bash
   npm install
   npm run build
   ```

6. Start the Laravel and Vite development servers:

   ```bash
   composer run dev
   ```

The application is then available at `http://localhost:8000`.

As an alternative, start Laravel and Vite in separate terminals:

```bash
php artisan serve
npm run dev
```

## Database Seeding

Seeding creates the sample categories and menu items in `database/seeders/CategorySeeder.php` and `database/seeders/MenuItemSeeder.php`.

It also creates a demo user:

- Email: `test@example.com`
- Password: `password`

Run the seeders at any time with:

```bash
php artisan db:seed
```

## Creating an Admin Account

Provision an administrator interactively:

```bash
php artisan savora:create-admin
```

The command requires a unique email and a password with at least 12 characters containing mixed case, a number, and a symbol.

Admin routes are available under `/admin` and require authentication, email verification, and the `admin` role.

## Development Commands

Start the development environment:

```bash
composer run dev
```

Format PHP code:

```bash
composer run lint
```

Check PHP formatting and static analysis:

```bash
composer run lint:check
composer run types:check
```

Check frontend formatting and types:

```bash
npm run check
npm run types:check
```

Build production assets:

```bash
npm run build
```

Run the complete PHP test suite:

```bash
php artisan test
```

## Project Structure

- `app/` - Laravel application code, models, controllers, requests, and actions
- `routes/` - Public, authentication, settings, and admin routes
- `resources/js/` - React/Inertia pages and reusable UI components
- `resources/css/` - Tailwind and global styles
- `database/migrations/` - Database schema migrations
- `database/seeders/` - Initial users, categories, and menu items
- `tests/` - Pest feature and unit tests

## License

This project is released under the MIT License.
