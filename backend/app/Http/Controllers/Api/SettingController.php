<?php

namespace App\Http\Controllers\Api;

use App\Models\Setting;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request; // Add this line
use Carbon\Carbon;


class SettingController extends Controller
{
    /**
     * Display a listing of the settings.
     */
    public function index(): JsonResponse
    {
        try {
            $settings = Setting::all();
            
            // Calculate offer_duration
            $offerDuration = $this->calculateOfferDuration($settings);
            
            // Add offer_duration as a setting in the data
            $settingsData = $settings->map(function ($setting) {
                return [
                    'id' => $setting->id,
                    'key' => $setting->key,
                    'value' => $setting->value,
                    'description' => $setting->description,
                    'created_at' => $setting->created_at,
                    'updated_at' => $setting->updated_at,
                ];
            });
            
            // Add offer_duration as a virtual setting
            $settingsData->push([
                'id' => null,
                'key' => 'offer_duration',
                'value' => $offerDuration,
                'description' => 'Calculated offer duration in days',
                'created_at' => null,
                'updated_at' => null,
            ]);
            
            return response()->json([
                'data' => $settingsData,
                'message' => 'Settings retrieved successfully'
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve settings',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Helper method to calculate offer duration
     */
    private function calculateOfferDuration($settings): ?int
    {
        $startDateSetting = $settings->where('key', 'start_date')->first();
        $endDateSetting = $settings->where('key', 'end_date')->first();
        
        $now = Carbon::now();
        
        if ($startDateSetting && $endDateSetting) {
            try {
                $startDate = Carbon::parse($startDateSetting->value);
                $endDate = Carbon::parse($endDateSetting->value);
                
                // If offer hasn't started yet, return total duration
                if ($now->lt($startDate)) {
                    return $startDate->diffInDays($endDate);
                }
                
                // If offer is active or expired, return remaining days (0 if expired)
                return max(0, $now->diffInDays($endDate));
                
            } catch (\Exception $e) {
                return null;
            }
        }
        
        return null;
    }


    /**
     * Get specific settings by keys
     */
    public function getByKeys(): JsonResponse
    {
        try {
            $keys = request()->get('keys', []);
            
            if (empty($keys)) {
                return response()->json([
                    'data' => [],
                    'message' => 'No keys provided'
                ]);
            }

            $settings = Setting::whereIn('key', $keys)->get();
            
            return response()->json([
                'data' => $settings,
                'message' => 'Settings retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve settings',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get offer-related settings
     */
    public function getOfferSettings(): JsonResponse
    {
        try {
            $settings = Setting::where('key', 'like', 'offer_%')->get();
            
            // Get start_date and end_date for calculation
            $startDate = Setting::where('key', 'start_date')->first();
            $endDate = Setting::where('key', 'end_date')->first();
            
            $now = Carbon::now();
            
            // Transform settings and update offer_duration value if dates exist
            $transformedSettings = $settings->map(function($setting) use ($startDate, $endDate, $now) {
                // If this is offer_duration and we have both dates, calculate real value
                if ($setting->key === 'offer_duration' && $startDate && $endDate) {
                    try {
                        $start = Carbon::parse($startDate->value);
                        $end = Carbon::parse($endDate->value);
                        
                        // Calculate actual duration based on current date
                        if ($now->lt($start)) {
                            // Offer hasn't started yet - return total duration
                            $calculatedValue = $start->diffInDays($end);
                        } elseif ($now->lte($end)) {
                            // Offer is active - return remaining days
                            $calculatedValue = max(0, $now->diffInDays($end));
                        } else {
                            // Offer expired - return 0
                            $calculatedValue = 0;
                        }
                        
                        // Update the value with calculated duration
                        $setting->value = (string)$calculatedValue;
                        
                    } catch (\Exception $e) {
                        // If date parsing fails, keep original value
                    }
                }
                
                return $setting;
            });
            
            return response()->json([
                'data' => $transformedSettings,
                'message' => 'Offer settings retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve offer settings',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get pricing-related settings
     */
    public function getPricingSettings(): JsonResponse
    {
        try {
            $settings = Setting::where('key', 'like', 'pricing_%')->get();
            
            return response()->json([
                'data' => $settings,
                'message' => 'Pricing settings retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve pricing settings',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get exchange rate settings
     */
    public function getExchangeRateSettings(): JsonResponse
    {
        try {
            $settings = Setting::where('key', 'like', 'exchange_rate_%')->get();
            
            return response()->json([
                'data' => $settings,
                'message' => 'Exchange rate settings retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve exchange rate settings',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
    
        /**
     * Store a newly created setting
     */
    public function store(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'key' => 'required|string|max:191',
                'value' => 'required',
                'description' => 'nullable|string'
            ]);

            $setting = Setting::create($validated);
            
            return response()->json([
                'data' => $setting,
                'message' => 'Setting created successfully'
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to create setting',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
      /**
     * Update the specified setting
     */
    public function update(Request $request, $key): JsonResponse
    {
        try {
            $validated = $request->validate([
                'value' => 'required',
                'description' => 'nullable|string'
            ]);

            $setting = Setting::where('key', $key)->first();

            if (!$setting) {
                return response()->json([
                    'message' => 'Setting not found'
                ], 404);
            }

            $setting->update($validated);
            
            return response()->json([
                'data' => $setting,
                'message' => 'Setting updated successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to update setting',
                'error' => $e->getMessage()
            ], 500);
        }
    }
 
    /**
     * Upsert a setting (create or update)
     */
    public function upsert(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'key' => 'required|string|max:191',
                'value' => 'required',
                'description' => 'nullable|string'
            ]);
    
            // Handle offer_duration special case
            if ($validated['key'] === 'offer_duration') {
                // Validate that duration is a positive integer
                if (!is_numeric($validated['value']) || $validated['value'] <= 0) {
                    return response()->json([
                        'message' => 'Duration must be a positive number of days'
                    ], 422);
                }
                
                $days = (int)$validated['value'];
                $currentDate = Carbon::now();
                
                // Calculate new end date (current date + duration days)
                $newEndDate = $currentDate->copy()->addDays($days+1);
                
                // Update start_date to current date
                Setting::updateOrCreate(
                    ['key' => 'start_date'],
                    [
                        'value' => $currentDate->toDateString(),
                        'description' => 'System start date (always current date)'
                    ]
                );
                
                // Update end_date
                Setting::updateOrCreate(
                    ['key' => 'end_date'],
                    [
                        'value' => $newEndDate->toDateString(),
                        'description' => 'System end date calculated from offer duration'
                    ]
                );
                
                // Store the offer_duration setting
                $setting = Setting::updateOrCreate(
                    ['key' => 'offer_duration'],
                    [
                        'value' => $days,
                        'description' => $validated['description'] ?? "Offer duration: {$days} days"
                    ]
                );
                
                return response()->json([
                    'data' => $setting,
                    'message' => "Offer duration set to {$days} days. Start date updated to today and end date to {$newEndDate->toDateString()}"
                ]);
            }
    
            // Normal update for other keys
            $setting = Setting::updateOrCreate(
                ['key' => $validated['key']],
                [
                    'value' => $validated['value'],
                    'description' => $validated['description'] ?? null
                ]
            );
            
            return response()->json([
                'data' => $setting,
                'message' => 'Setting upserted successfully'
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to upsert setting',
                'error' => $e->getMessage()
            ], 500);
        }
    }

     



}