<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ControlStyle;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;

class ControlStyleController extends Controller
{
    /**
     * Get all control styles
     */
    public function index(): JsonResponse
    {
        try {
            $styles = ControlStyle::all();

            return response()->json([
                'success' => true,
                'data' => $styles
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to load control styles',
                'error' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

    /**
     * Update a control style
     */
    public function update(Request $request, $id): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'value' => 'required|string',
        ]);
    
        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }
    
        try {
            $style = ControlStyle::findOrFail($id);
            $style->update([
                'value' => $request->value,
            ]);
    
            return response()->json([
                'success' => true,
                'message' => 'Style updated successfully',
                'data' => $style
            ]);
    
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update style',
                'error' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

    /**
     * Get control styles by group
     */
    public function getByGroup($group): JsonResponse
    {
        try {
            $styles = ControlStyle::byGroup($group)->get();

            return response()->json([
                'success' => true,
                'data' => $styles
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to load control styles',
                'error' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

    /**
     * Get specific control style value
     */
    public function getValue($key): JsonResponse
    {
        try {
            $style = ControlStyle::where('key', $key)->first();

            if (!$style) {
                return response()->json([
                    'success' => false,
                    'message' => 'Style not found'
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data' => [
                    'key' => $style->key,
                    'value' => $style->value,
                    'type' => $style->type
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to load style',
                'error' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

    /**
     * Get multiple control style values
     */
    public function getMultiple(Request $request): JsonResponse
    {
        try {
            $keys = $request->get('keys', []);
            
            if (!is_array($keys) || empty($keys)) {
                return response()->json([
                    'success' => false,
                    'message' => 'No keys provided'
                ], 400);
            }

            $styles = ControlStyle::whereIn('key', $keys)->get();
            $result = [];

            foreach ($keys as $key) {
                $style = $styles->firstWhere('key', $key);
                $result[$key] = $style ? $style->value : null;
            }

            return response()->json([
                'success' => true,
                'data' => $result
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to load styles',
                'error' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

    /**
     * Get animation settings
     */
    public function getAnimationSettings(): JsonResponse
    {
        try {
            $styles = ControlStyle::whereIn('key', [
                'marquee_animation_duration',
                'marquee_animation_enabled'
            ])->get();

            $result = [
                'marquee_animation_duration' => '14s', // default
                'marquee_animation_enabled' => true // default
            ];

            foreach ($styles as $style) {
                if ($style->key === 'marquee_animation_duration') {
                    $result['marquee_animation_duration'] = $style->value;
                } elseif ($style->key === 'marquee_animation_enabled') {
                    $result['marquee_animation_enabled'] = $style->value === 'true';
                }
            }

            return response()->json([
                'success' => true,
                'data' => $result
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to load animation settings',
                'error' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }
}