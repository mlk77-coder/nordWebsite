<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Ticket;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use App\Mail\ComplaintNotification;
use App\Mail\ComplaintNotificationClient;
use App\Mail\TicketClosedNotification;
use App\Mail\TicketClosedNotificationClient;
use Illuminate\Support\Facades\DB;


class TicketController extends Controller
{
    /**
     * Get paginated tickets with filters
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $query = Ticket::query();

            // Apply status filter
            if ($request->has('status') && $request->status !== 'all' && $request->status !== '') {
                $query->byStatus($request->status);
            }

            // Apply search filter
            if ($request->has('search') && !empty($request->search)) {
                $query->search($request->search);
            }

            // Get paginated results with safe defaults
            $perPage = min($request->get('per_page', 15), 100); // Limit max per_page to 100
            $page = max($request->get('page', 1), 1); // Ensure page is at least 1

            $tickets = $query->orderBy('created_at', 'desc')
                            ->paginate($perPage, ['*'], 'page', $page);

            return response()->json([
                'success' => true,
                'data' => $tickets->items(),
                'pagination' => [
                    'current_page' => $tickets->currentPage(),
                    'last_page' => $tickets->lastPage(),
                    'per_page' => $tickets->perPage(),
                    'total' => $tickets->total(),
                ]
            ]);

        } catch (\Exception $e) {
            Log::error('Error fetching tickets: ' . $e->getMessage(), [
                'trace' => $e->getTraceAsString(),
                'request' => $request->all()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch tickets',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    /**
     * Store a newly created ticket
     */
    public function store(Request $request): JsonResponse
    {
        // Validate the request data
        $validator = Validator::make($request->all(), [
            'client_name' => 'required|string|max:255',
            'client_email' => 'required|email|max:255', // Add this line
            'problem_description' => 'required|string|max:1000',
            'responsable_person' => 'required|string|max:255',
            'status' => 'required|in:open,under processing,closed',
        ]);
    
        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }
    
        try {
            // Create the ticket
            $ticket = Ticket::create([
                'client_name' => $request->client_name,
                'client_email' => $request->client_email, // Add this line
                'problem_description' => $request->problem_description,
                'responsable_person' => $request->responsable_person,
                'status' => $request->status,
            ]);
           
            // send notification to client
            Mail::to($ticket->client_email)->send(new ComplaintNotificationClient($ticket));
           
            // send notification to complaint
            Mail::to('complaint@nordsafe-ehs.com')->send(new ComplaintNotification($ticket));
            
            
            Log::info('Ticket created successfully', [
                'id' => $ticket->id,
                'client_name' => $ticket->client_name,
                'status' => $ticket->status
            ]);
    
            return response()->json([
                'success' => true,
                'message' => 'Ticket created successfully',
                'data' => [
                    'id' => $ticket->id,
                    'client_name' => $ticket->client_name,
                    'status' => $ticket->status
                ]
            ], 201);
    
        } catch (\Exception $e) {
            Log::error('Error creating ticket: ' . $e->getMessage(), [
                'client_name' => $request->client_name,
                'responsable_person' => $request->responsable_person
            ]);
    
            return response()->json([
                'success' => false,
                'message' => 'Failed to create ticket. Please try again.'
            ], 500);
        }
    }
    /**
     * Get a specific ticket
     */
    public function show($id): JsonResponse
    {
        try {
            $ticket = Ticket::findOrFail($id);

            return response()->json([
                'success' => true,
                'data' => $ticket
            ]);

        } catch (\Exception $e) {
            Log::error('Error fetching ticket: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Ticket not found'
            ], 404);
        }
    }

    /**
     * Update a ticket
     */
    public function update(Request $request, $id): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'client_name' => 'sometimes|required|string|max:255',
            'client_email' => 'sometimes|required|email|max:255', // Add this line
            'problem_description' => 'sometimes|required|string|max:1000',
            'responsable_person' => 'sometimes|required|string|max:255',
            'status' => 'sometimes|required|in:open,under processing,closed',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $ticket = Ticket::findOrFail($id);
            $ticket->update($request->all());

            return response()->json([
                'success' => true,
                'message' => 'Ticket updated successfully',
                'data' => $ticket
            ]);

        } catch (\Exception $e) {
            Log::error('Error updating ticket: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Failed to update ticket'
            ], 500);
        }
    }

    /**
     * Update the status of a ticket
     */
    public function updateStatus(Request $request, $id): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'status' => 'required|in:open,under processing,closed'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            DB::beginTransaction();
            
            $ticket = Ticket::findOrFail($id);
            $previousStatus = $ticket->status;
            $ticket->update(['status' => $request->status]);

            // Send email notification when status changes to closed
            if ($request->status === 'closed' && $previousStatus !== 'closed') {
                // Send notification to client
                Mail::to($ticket->client_email)->send(new TicketClosedNotificationClient($ticket));
                
                // Send notification to complaint department
                Mail::to('complaint@nordsafe-ehs.com')->send(new TicketClosedNotification($ticket, $previousStatus));
                
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Status updated successfully',
                'data' => $ticket
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error updating ticket status: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Failed to update status'
            ], 500);
        }
    }

    /**
     * Update multiple tickets status
     */
    public function bulkUpdateStatus(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'ids' => 'required|array',
            'ids.*' => 'required|integer|exists:tickets,id',
            'status' => 'required|in:open,under processing,closed'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            Ticket::whereIn('id', $request->ids)
                  ->update(['status' => $request->status]);

            return response()->json([
                'success' => true,
                'message' => 'Status updated for selected tickets'
            ]);

        } catch (\Exception $e) {
            Log::error('Error bulk updating tickets: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Failed to update tickets'
            ], 500);
        }
    }

    /**
     * Delete a ticket
     */
    public function destroy($id): JsonResponse
    {
        try {
            $ticket = Ticket::findOrFail($id);
            $ticket->delete();

            return response()->json([
                'success' => true,
                'message' => 'Ticket deleted successfully'
            ]);

        } catch (\Exception $e) {
            Log::error('Error deleting ticket: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Failed to delete ticket'
            ], 500);
        }
    }

    /**
     * Get statistics for dashboard
     */
    public function statistics(): JsonResponse
    {
        try {
            $total = Ticket::count();
            $open = Ticket::where('status', 'open')->count();
            $underProcessing = Ticket::where('status', 'under processing')->count();
            $closed = Ticket::where('status', 'closed')->count();

            return response()->json([
                'success' => true,
                'data' => [
                    'total' => $total,
                    'open' => $open,
                    'under_processing' => $underProcessing,
                    'closed' => $closed
                ]
            ]);

        } catch (\Exception $e) {
            Log::error('Error fetching ticket statistics: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch statistics'
            ], 500);
        }
    }
}