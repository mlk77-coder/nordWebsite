<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('blogs', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('excerpt');
            $table->longText('content');
            $table->string('category');
            $table->string('author');
            $table->string('image_url')->nullable();
            $table->string('youtube_url')->nullable();
            $table->enum('status', ['draft', 'published', 'archived'])->default('draft');
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
            
            // Add index for better performance
            $table->index('status');
            $table->index('category');
            $table->index('published_at');
        });
    }

    public function down()
    {
        Schema::dropIfExists('blogs');
    }
};