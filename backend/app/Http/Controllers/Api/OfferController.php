<?php
// app/Http/Controllers/OfferController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Offer;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class OfferController extends Controller
{
    /**
     * Get all offer texts
     */
    public function index(): JsonResponse
    {
        try {
            $offer = Offer::first();
            
            if (!$offer) {
                // Create default offer if none exists
                $offer = Offer::create([
                    'limited_time' => 'Limited Time Offer! Get a whopping ',
                    'off' => '% off for the next ',
                    'miss' => ' days! Don\'t miss out!',
                ]);
            }

            return response()->json([
                'success' => true,
                'data' => $offer
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch offer data',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update offer texts
     */
    public function update(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'limited_time' => 'sometimes|string|max:255',
                'off' => 'sometimes|string|max:255',
                'miss' => 'sometimes|string|max:255',
            ]);

            $offer = Offer::first();

            if (!$offer) {
                $offer = Offer::create($validated);
            } else {
                $offer->update($validated);
            }

            return response()->json([
                'success' => true,
                'message' => 'Offer updated successfully',
                'data' => $offer
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update offer',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get offer texts for frontend (simplified version)
     */
    public function show(): JsonResponse
    {
        $offer = Offer::first();

        if (!$offer) {
            return response()->json([
                'limitedTime' => 'Limited Time Offer! Get a whopping ',
                'off' => '% off for the next ',
                'miss' => ' days! Don\'t miss out!',
            ]);
        }

        return response()->json([
            'limitedTime' => $offer->limited_time,
            'off' => $offer->off,
            'miss' => $offer->miss,
        ]);
    }
}