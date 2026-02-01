<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    use HasFactory;

    protected $fillable = [
        'key',
        'value',
        'description',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get setting value by key
     */
    public static function getValue($key, $default = null)
    {
        $setting = static::where('key', $key)->first();
        return $setting ? $setting->value : $default;
    }

    /**
     * Set setting value
     */
    public static function setValue($key, $value, $description = null)
    {
        return static::updateOrCreate(
            ['key' => $key],
            [
                'value' => $value,
                'description' => $description
            ]
        );
    }

    /**
     * Check if a setting exists
     */
    public static function has($key)
    {
        return static::where('key', $key)->exists();
    }

    /**
     * Scope for offer settings
     */
    public function scopeOffer($query)
    {
        return $query->where('key', 'like', 'offer_%');
    }

    /**
     * Scope for pricing settings
     */
    public function scopePricing($query)
    {
        return $query->where('key', 'like', 'pricing_%');
    }

    /**
     * Scope for exchange rate settings
     */
    public function scopeExchangeRates($query)
    {
        return $query->where('key', 'like', 'exchange_rate_%');
    }
}