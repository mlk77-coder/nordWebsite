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
        Schema::create('downloadable_resources', function (Blueprint $table) {
            $table->id(); // This creates auto-incrementing primary key 'id'
            $table->string('name');
            $table->text('description')->nullable();
            $table->string('type');
            $table->string('file_url');
            $table->timestamps(); // Creates created_at and updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('downloadable_resources');
    }
};