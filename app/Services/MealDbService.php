<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\RequestException;
use RuntimeException;

class MealDbService
{
    private function request(string $endpoint, array $params = []): array
    {
        $baseUrl = config('services.themealdb.base_url');

        try {
            $response = Http::baseUrl($baseUrl)
                ->timeout((int) config('services.themealdb.timeout', 10))
                ->acceptJson()
                ->get($endpoint, $params);

            $response->throw();

            return $response->json() ?? [];
        } catch (ConnectionException | RequestException $exception) {
            throw new RuntimeException(
                'The meal service is currently unavailable.',
                0,
                $exception
            );
        }
    }

    private function cachedRequest(
        string $key,
        string $endpoint,
        array $params = [],
        int $minutes = 30
    ): array {
        $staleKey = $key . '.fallback';

        try {
            return Cache::remember(
                $key,
                now()->addMinutes($minutes),
                function () use ($endpoint, $params, $staleKey) {
                    $data = $this->request($endpoint, $params);

                    // Keep the last successful response for fallback.
                    Cache::put(
                        $staleKey,
                        $data,
                        now()->addDays(7)
                    );

                    return $data;
                }
            );
        } catch (RuntimeException $exception) {
            $fallback = Cache::get($staleKey);

            if ($fallback !== null) {
                return $fallback;
            }

            throw $exception;
        }
    }

    public function search(string $query): array
    {
        return $this->cachedRequest(
            'themealdb.search.' . md5($query),
            'search.php',
            ['s' => $query]
        );
    }

    public function categories(): array
    {
        return $this->cachedRequest(
            'themealdb.categories',
            'categories.php',
            [],
            360
        );
    }

    public function find(string $id): array
    {
        return $this->cachedRequest(
            'themealdb.meal.' . $id,
            'lookup.php',
            ['i' => $id],
            360
        );
    }

    public function filterByCategory(string $category): array
    {
        return $this->cachedRequest(
            'themealdb.category.' . md5($category),
            'filter.php',
            ['c' => $category]
        );
    }
}
