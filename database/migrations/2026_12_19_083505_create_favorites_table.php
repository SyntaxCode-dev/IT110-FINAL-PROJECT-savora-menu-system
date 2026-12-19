<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('favorites', function (Blueprint $table) {
            $table->id();

            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->string('meal_id');
            $table->string('meal_name');
            $table->string('meal_image')->nullable();

            $table->timestamps();

            $table->unique(['user_id', 'meal_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('favorites');
    }
};
