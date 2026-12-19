# Savora – A Culinary Journey Through Food, Stories, and Flavors

Savora is a full-stack restaurant ordering and food discovery web application developed as a final project for **IT 110 – Web Systems and Technologies**.

The application combines food discovery, culinary storytelling, and restaurant ordering. It uses TheMealDB API to provide meal information while Laravel and PostgreSQL manage restaurant menu items, customer accounts, favorites, and orders.

## Project Information

- **Project Name:** Savora
- **Course:** IT 110 – Web Systems and Technologies
- **Academic Year:** 2025–2026
- **Application Type:** Single-Page Application (SPA)
- **Database:** PostgreSQL

## Technology Stack

| Technology | Purpose |
|---|---|
| Laravel | Backend framework |
| React | Frontend development |
| Inertia.js | Backend and frontend integration |
| TypeScript | Type-safe JavaScript development |
| Tailwind CSS | UI styling and responsive design |
| PostgreSQL | Database management |
| TheMealDB API | External meal information |
| Git and GitHub | Version control |

## Main Features

### Customer Features
- User registration, login, and logout.
- Customer dashboard.
- Browse restaurant menu items.
- Search and explore meals through TheMealDB.
- View detailed meal information.
- Add and remove favorite meals.
- View saved favorite meals.
- View Most Favorite Foods.
- Add and update shopping cart items.
- Checkout and place orders.
- View order history.

### Administrator Features
- Administrator authentication.
- Administrative dashboard.
- View order and customer statistics.
- Manage restaurant categories.
- Create, view, update, and delete menu items.
- View and manage customer orders.
- Update order statuses.
- View Most Favorite Foods.

## Narrative Sections

Savora presents food through three main sections:

1. **Discover the Flavors** – Users explore meals, categories, images, and meal details through TheMealDB API.
2. **Explore the Stories** – Users learn about ingredients, cuisines, and the stories behind different dishes.
3. **Experience Savora** – Users explore the restaurant menu, manage their cart, and place orders.

## API Integration

Savora uses TheMealDB API for meal discovery and food information.

API documentation: https://www.themealdb.com/api.php

### API Endpoints

| Endpoint | Description |
|---|---|
| `search.php?s=chicken` | Search for meals |
| `lookup.php?i=52772` | Retrieve meal details |
| `categories.php` | Retrieve meal categories |
| `filter.php?a=Canadian` | Filter meals by area |

Laravel's HTTP Client handles API requests through the `MealDbService`.

### Caching and Fallback

Savora uses Laravel caching to reduce repeated API requests.

- Meal search results: 30 minutes.
- Meal categories: 360 minutes.
- Individual meal details: 360 minutes.
- Previously successful API responses are retained for fallback use.

When the API is unavailable, the application attempts to display previously cached information.

## Database

Savora uses PostgreSQL.

Main database tables:

- `users` – Customer and administrator accounts.
- `categories` – Restaurant menu categories.
- `menu_items` – Restaurant menu information.
- `orders` – Customer orders.
- `order_items` – Individual items included in orders.
- `favorites` – Meals saved by customers.

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- PHP
- Composer
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd savora
```

### 2. Install PHP Dependencies

```bash
composer install
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Copy the example environment file:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

Generate the application key:

```bash
php artisan key:generate
```

### 5. Configure PostgreSQL

Create a PostgreSQL database named:

```text
savora_db
```

Update the database settings in `.env`:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=savora_db
DB_USERNAME=postgres
DB_PASSWORD=your_password
```

Replace `your_password` with your actual PostgreSQL password.

### 6. Configure TheMealDB

Add the following settings to `.env`:

```env
THEMEALDB_BASE_URL=https://www.themealdb.com/api/json/v1/1
THEMEALDB_TIMEOUT=10
```

### 7. Run Database Migrations

```bash
php artisan migrate
```

Seed the database if your project uses the provided seeders:

```bash
php artisan db:seed
```

### 8. Create an Administrator Account

Run:

```bash
php artisan savora:create-admin
```

Follow the prompts to create an administrator account.

### 9. Start the Application

Run the Laravel development environment:

```bash
composer run dev
```

Open the local application in your browser at:

```text
http://localhost:8000
```

## Testing

Savora uses Laravel's testing framework.

Run all automated tests:

```bash
php artisan test
```

Run tests with skipped-test explanations:

```bash
php artisan test --display-skipped
```

Run a specific test:

```bash
php artisan test --filter=MostFavoriteFoodsTest
```

Other test commands:

```bash
php artisan test --filter=MealDbServiceTest
php artisan test --filter=SavoraDatabaseTest
```

### Testing Results

Previously recorded full test suite:

- 72 passed
- 2 skipped
- 0 failed
- 251 assertions

Most Favorite Foods tests:

- 2 passed
- 27 assertions

The two skipped full-suite tests were related to the optional two-factor authentication feature, which was not enabled.

Update these figures after the final test run.

## Performance Optimization

Savora uses Laravel caching to reduce repeated requests to TheMealDB.

Previously recorded performance measurements:

| Measurement | Response Time |
|---|---:|
| First request | 13,783.71 ms |
| Subsequent cached request | 2,529.28 ms |
| Measured reduction | 81.65% |

The results demonstrate the benefit of caching previously retrieved API responses.

## Challenges and Solutions

### API SSL Certificate Error
**Challenge:** PHP initially encountered an SSL certificate verification error when connecting to TheMealDB.

**Solution:** The active PHP configuration was updated to use a valid CA certificate file.

### API Availability
**Challenge:** External API connection problems could interrupt meal discovery.

**Solution:** Laravel caching and fallback responses were implemented.

### Database Testing
**Challenge:** The initial testing environment encountered database configuration issues.

**Solution:** PostgreSQL was configured for testing, using a separate test database to protect the main application data.

### Backend and Frontend Integration
**Challenge:** Some routes and frontend components required adjustments to work correctly with Inertia.js and TypeScript.

**Solution:** Routes, controllers, frontend imports, and page components were reviewed and corrected.

## Version Control

The project uses Git and GitHub to track development changes and maintain the source code.

**GitHub Repository:** YOUR_GITHUB_REPOSITORY_URL

## AI Tools and Code Disclosure

AI-assisted tools were used during development for programming explanations, debugging assistance, code review, and documentation preparation.

Suggested code and solutions were reviewed, adapted, and tested as part of the development process.


Update the names and responsibilities according to the actual group contributions.

## License and External Resources

This project was developed for educational purposes.

- Laravel: https://laravel.com/docs
- React: https://react.dev/
- Inertia.js: https://inertiajs.com/
- PostgreSQL: https://www.postgresql.org/docs/
- Tailwind CSS: https://tailwindcss.com/docs
- TheMealDB: https://www.themealdb.com/api.php
