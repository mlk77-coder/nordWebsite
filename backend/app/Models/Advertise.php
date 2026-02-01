<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Advertise extends Model
{
    use HasFactory;

    protected $fillable = [
        'advertise_text',
        'promo_code',
        'advertise_link',
        'status',
        'start_date',
        'end_date',
    ];

    protected $casts = [
        'start_date' => 'datetime',
        'end_date' => 'datetime',
    ];

    /**
     * Scope for active advertisements
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active')
                    ->where('start_date', '<=', now())
                    ->where(function($q) {
                        $q->where('end_date', '>=', now())
                          ->orWhereNull('end_date');
                    });
    }

    /**
     * Scope for expired advertisements
     */
    public function scopeExpired($query)
    {
        return $query->where('status', 'active')
                    ->where('end_date', '<', now());
    }

    /**
     * Check if advertisement is currently active
     */
    public function getIsActiveAttribute()
    {
        return $this->status === 'active' && 
               $this->start_date <= now() && 
               ($this->end_date === null || $this->end_date >= now());
    }

    /**
     * Get the shortened advertise text (first 100 characters)
     */
    public function getShortTextAttribute()
    {
        return str_limit($this->advertise_text, 100);
    }

    /**
     * Check if advertisement has promo code
     */
    public function getHasPromoCodeAttribute()
    {
        return !empty($this->promo_code);
    }
}