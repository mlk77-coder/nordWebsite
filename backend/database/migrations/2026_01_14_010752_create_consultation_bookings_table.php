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
        Schema::create('consultation_bookings', function (Blueprint $table) {
            $table->id();

            $table->foreignId('contact_form_id')
                  ->constrained()
                  ->cascadeOnDelete();

            $table->date('date');
            $table->time('start_time');
            $table->time('end_time');

            $table->enum('status', [
                'reserved',
                'confirmed',
                'cancelled'
            ])->default('reserved');

            $table->timestamps();

            // 🔒 Prevent double booking for same day & time slot
            $table->unique(['date', 'start_time'], 'unique_date_start_time');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('consultation_bookings');
    }
};
