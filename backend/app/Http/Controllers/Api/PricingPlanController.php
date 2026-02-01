<?php

namespace App\Http\Controllers\Api;

use App\Models\PricingPlan;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request; // Add this line

class PricingPlanController extends Controller
{
    /**
     * Display a listing of the pricing plans.
     */
    public function index(): JsonResponse
    {
        try {
            $pricingPlans = PricingPlan::all();
            
            return response()->json([
                'data' => $pricingPlans,
                'message' => 'Pricing plans retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve pricing plans',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display only active pricing plans.
     */
    public function active(): JsonResponse
    {
        try {
            $pricingPlans = PricingPlan::active()
                ->orderBy('currency_code')
                ->orderBy('name')
                ->get();
            
            return response()->json([
                'data' => $pricingPlans,
                'message' => 'Active pricing plans retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve active pricing plans',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get pricing plans by currency.
     */
    public function getByCurrency($currency): JsonResponse
    {
        try {
            $pricingPlans = PricingPlan::active()
                ->where('currency_code', strtoupper($currency))
                ->orderBy('name')
                ->get();
            
            return response()->json([
                'data' => $pricingPlans,
                'message' => "Pricing plans for {$currency} retrieved successfully"
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve pricing plans for currency',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get popular pricing plans.
     */
    public function popular(): JsonResponse
    {
        try {
            $pricingPlans = PricingPlan::active()
                ->popular()
                ->orderBy('currency_code')
                ->orderBy('name')
                ->get();
            
            return response()->json([
                'data' => $pricingPlans,
                'message' => 'Popular pricing plans retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve popular pricing plans',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get monthly pricing plans.
     */
    public function monthly(): JsonResponse
    {
        try {
            $pricingPlans = PricingPlan::active()
                ->monthly()
                ->orderBy('currency_code')
                ->orderBy('name')
                ->get();
            
            return response()->json([
                'data' => $pricingPlans,
                'message' => 'Monthly pricing plans retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve monthly pricing plans',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get yearly pricing plans.
     */
    public function yearly(): JsonResponse
    {
        try {
            $pricingPlans = PricingPlan::active()
                ->yearly()
                ->orderBy('currency_code')
                ->orderBy('name')
                ->get();
            
            return response()->json([
                'data' => $pricingPlans,
                'message' => 'Yearly pricing plans retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve yearly pricing plans',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Display the specified pricing plan.
     */
    public function show($id): JsonResponse
    {
        try {
            $pricingPlan = PricingPlan::find($id);
            
            if (!$pricingPlan) {
                return response()->json([
                    'message' => 'Pricing plan not found'
                ], 404);
            }
            
            return response()->json([
                'data' => $pricingPlan,
                'message' => 'Pricing plan retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to retrieve pricing plan',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
    /**
     * Update the specified pricing plan.
     */
    public function update(Request $request, $id): JsonResponse
    {
        try {
            $pricingPlan = PricingPlan::find($id);
            
            if (!$pricingPlan) {
                return response()->json([
                    'message' => 'Pricing plan not found'
                ], 404);
            }
            
            $validated = $request->validate([
                'name' => 'sometimes|string|max:191',
                'currency_code' => 'sometimes|in:USD,NOK,EUR',
                'price' => 'sometimes|numeric|min:0',
                'period' => 'sometimes|in:month,year',
                'description' => 'sometimes|string|nullable',
                'features' => 'sometimes|json',
                'is_popular' => 'sometimes|boolean',
                'is_active' => 'sometimes|boolean',
            ]);
            
            $pricingPlan->update($validated);
            
            return response()->json([
                'data' => $pricingPlan,
                'message' => 'Pricing plan updated successfully'
            ]);
            
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to update pricing plan',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
}