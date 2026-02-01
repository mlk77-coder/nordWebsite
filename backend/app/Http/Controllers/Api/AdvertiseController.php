<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Advertise;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class AdvertiseController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Advertise::query();
        
        // Filter by status
        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }
        
        // Search in advertise_text and promo_code
        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('advertise_text', 'like', "%{$search}%")
                  ->orWhere('promo_code', 'like', "%{$search}%");
            });
        }
        
        // Order by latest first
        $query->latest();
        
        $perPage = $request->per_page ?? 50;
        $advertisements = $query->paginate($perPage);
        
        return response()->json([
            'data' => $advertisements->items(),
            'current_page' => $advertisements->currentPage(),
            'last_page' => $advertisements->lastPage(),
            'per_page' => $advertisements->perPage(),
            'total' => $advertisements->total(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'advertise_text' => 'required|string|max:1000',
            'promo_code' => 'nullable|string|max:50',
            'status' => 'required|in:active,inactive',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

        $advertise = Advertise::create($validated);

        return response()->json([
            'data' => $advertise,
            'message' => 'Advertisement created successfully'
        ], 201);
    }

    public function show(Advertise $advertisement): JsonResponse
    {
        return response()->json([
            'data' => $advertisement
        ]);
    }

    public function update(Request $request, Advertise $advertisement): JsonResponse
    {
        $validated = $request->validate([
            'advertise_text' => 'sometimes|required|string|max:1000',
            'promo_code' => 'nullable|string|max:50',
            'status' => 'sometimes|required|in:active,inactive',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

        $advertisement->update($validated);

        return response()->json([
            'data' => $advertisement,
            'message' => 'Advertisement updated successfully'
        ]);
    }

    public function destroy(Advertise $advertisement): JsonResponse
    {
        $advertisement->delete();

        return response()->json([
            'message' => 'Advertisement deleted successfully'
        ]);
    }

    public function active(): JsonResponse
    {
        $advertisements = Advertise::active()->get();
        
        return response()->json([
            'data' => $advertisements
        ]);
    }
}