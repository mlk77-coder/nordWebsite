<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('pricing_plans', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->enum('currency_code', ['USD', 'NOK', 'EUR'])->default('USD');
            $table->decimal('price', 10, 2); // 10 digits total, 2 after decimal
            $table->enum('period', ['month', 'year'])->default('month');
            $table->text('description')->nullable();
            $table->json('features')->nullable(); // Store features as JSON array
            $table->boolean('is_popular')->default(false);
            $table->boolean('is_active')->default(true);
            $table->timestamps(); // created_at and updated_at
            
            // Optional indexes for better performance
            $table->index(['is_active', 'is_popular']);
            $table->index(['period', 'is_active']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pricing_plans');
    }
};