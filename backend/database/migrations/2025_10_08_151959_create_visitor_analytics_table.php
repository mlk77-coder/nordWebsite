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
        Schema::create('visitor_analytics', function (Blueprint $table) {
            $table->id();
            $table->string('event_type');
            $table->string('page_path');
            $table->text('user_agent')->nullable();
            $table->string('country_code', 10)->nullable();
            $table->string('country_name')->nullable();
            $table->string('ip_address')->nullable();
            $table->text('referrer')->nullable();
            $table->string('session_id');
            $table->timestamp('created_at')->nullable();
            
            // Add indexes for better performance
            $table->index('event_type');
            $table->index('page_path');
            $table->index('session_id');
            $table->index('created_at');
            $table->index('country_code');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('visitor_analytics');
    }
};