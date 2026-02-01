<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PricingPlan extends Model
{
    use HasFactory;

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'pricing_plans';

    protected $fillable = [
        'name',
        'currency_code',
        'price',
        'period',
        'description',
        'features',
        'is_popular',
        'is_active',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'is_popular' => 'boolean',
        'is_active' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Scope for active plans
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope for popular plans
     */
    public function scopePopular($query)
    {
        return $query->where('is_popular', true);
    }

    /**
     * Scope for monthly plans
     */
    public function scopeMonthly($query)
    {
        return $query->where('period', 'month');
    }

    /**
     * Scope for yearly plans
     */
    public function scopeYearly($query)
    {
        return $query->where('period', 'year');
    }

    /**
     * Get formatted price with currency symbol
     */
    public function getFormattedPriceAttribute()
    {
        $symbols = [
            'USD' => '$',
            'EUR' => '€',
            'NOK' => 'kr ',
        ];

        $symbol = $symbols[$this->currency_code] ?? $this->currency_code;
        
        return $symbol . number_format($this->price, 2);
    }

    /**
     * Get features as array
     */
    public function getFeaturesArrayAttribute()
    {
        return json_decode($this->features, true) ?? [];
    }

    /**
     * Set features as JSON
     */
    public function setFeaturesAttribute($value)
    {
        $this->attributes['features'] = is_array($value) ? json_encode($value) : $value;
    }
}