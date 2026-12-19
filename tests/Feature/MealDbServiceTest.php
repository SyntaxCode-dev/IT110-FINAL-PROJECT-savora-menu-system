<?php

namespace Tests\Feature;

use App\Services\MealDbService;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class MealDbServiceTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        Cache::forget('themealdb.categories');
        Cache::forget('themealdb.categories.fallback');
    }

    protected function tearDown(): void
    {
        Cache::forget('themealdb.categories');
        Cache::forget('themealdb.categories.fallback');

        parent::tearDown();
    }

    public function test_categories_are_cached_after_successful_request(): void
    {
        Http::fake([
            '*' => Http::response([
                'categories' => [
                    [
                        'idCategory' => '1',
                        'strCategory' => 'Beef',
                    ],
                ],
            ], 200),
        ]);

        $service = app(MealDbService::class);

        $firstResult = $service->categories();
        $secondResult = $service->categories();

        $this->assertSame($firstResult, $secondResult);

        Http::assertSentCount(1);
    }

    public function test_cached_categories_are_used_when_api_fails(): void
    {
        Http::fakeSequence()
            ->push([
                'categories' => [
                    [
                        'idCategory' => '1',
                        'strCategory' => 'Beef',
                    ],
                ],
            ], 200)
            ->push([], 503);

        $service = app(MealDbService::class);

        // First request successfully retrieves and caches categories.
        $originalResult = $service->categories();

        // Remove the regular cache to simulate an expired cache.
        Cache::forget('themealdb.categories');

        // Second request fails, so the fallback cache should be used.
        $fallbackResult = $service->categories();

        $this->assertSame($originalResult, $fallbackResult);

        Http::assertSentCount(2);
    }
}
