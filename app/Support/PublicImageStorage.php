<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

class PublicImageStorage
{
    public function store(UploadedFile $image, string $directory): string
    {
        $path = $image->store($directory, 'public');

        if (! is_string($path) || $path === '') {
            throw new RuntimeException('The uploaded image could not be stored.');
        }

        return $path;
    }

    public function url(?string $path): ?string
    {
        return $path === null ? null : Storage::disk('public')->url($path);
    }

    public function delete(?string $path): bool
    {
        if ($path === null) {
            return true;
        }

        $disk = Storage::disk('public');

        return ! $disk->exists($path) || $disk->delete($path);
    }
}
