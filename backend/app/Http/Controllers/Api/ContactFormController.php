<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactForm;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use App\Mail\ContactFormConfirmation;
use App\Mail\ConsultationNotification;
use App\Models\ConsultationBooking;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class ContactFormController extends Controller
{


    /**
     * Get paginated contact form submissions with filters
     */
    public function index(Request $request): JsonResponse
    {
        try {
            // Log::info('Contact form index called', ['request' => $request->all()]);

            // $query = ContactForm::query();
            $query = ContactForm::with('consultationBooking');

            // Apply filters
            if ($request->has('status') && $request->status !== 'all' && $request->status !== '') {
                $query->where('status', $request->status);
            }

            if ($request->has('search') && !empty($request->search)) {
                $search = $request->search;
                $query->where(function($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%")
                      ->orWhere('company', 'like', "%{$search}%")
                      ->orWhere('service_type', 'like', "%{$search}%");
                });
            }

            // Get paginated results with safe defaults
            $perPage = min($request->get('per_page', 15), 100); // Limit max per_page to 100
            $page = max($request->get('page', 1), 1); // Ensure page is at least 1

            $submissions = $query->orderBy('created_at', 'desc')
                                ->paginate($perPage, ['*'], 'page', $page);

            // Log::info('Contact forms fetched successfully', ['count' => $submissions->count()]);

            return response()->json([
                'success' => true,
                'data' => $submissions->items(),
                'pagination' => [
                    'current_page' => $submissions->currentPage(),
                    'last_page' => $submissions->lastPage(),
                    'per_page' => $submissions->perPage(),
                    'total' => $submissions->total(),
                ]
            ]);

        } catch (\Exception $e) {
            Log::error('Error fetching contact forms: ' . $e->getMessage(), [
                'trace' => $e->getTraceAsString(),
                'request' => $request->all()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch contact forms',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    /**
     * Store a newly created contact form submission
     */
    public function store(Request $request): JsonResponse
    {
        // Validate the request data
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'company' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'service_type' => 'required|string|max:255',
            'message' => 'nullable|string|max:1000',
            'language' => 'required|string|max:10',
            'date' => 'required|date',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {


            
            // reject weekends
            $date = Carbon::parse($request->date);
            if ($date->isWeekend()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Consultations are not available on weekends'
                ], 422);
            }
            
            // Check slot availability FIRST
            $exists = ConsultationBooking::where('date', $request->date)
                ->where('start_time', $request->start_time)
                ->exists();
            
            if ($exists) {
                return response()->json([
                    'success' => false,
                    'message' => 'This time slot is already booked. Please choose another one.'
                ], 409);
            }
            
            

            // Create the contact form submission
            $contactForm = ContactForm::create([
                'name' => $request->name,
                'email' => $request->email,
                'company' => $request->company,
                'phone_number' => $request->phone,
                'service_type' => $request->service_type,
                'message' => $request->message,
                'language' => $request->language, 
                'status' => 'new'
            ]);
            
            // Create booking safely
             $booking = null;
            DB::transaction(function () use ($request, $contactForm) {
                $booking = ConsultationBooking::create([
                    'contact_form_id' => $contactForm->id,
                    'date' => $request->date,
                    'start_time' => $request->start_time,
                    'end_time' => $request->end_time,
                    'status' => 'reserved',
                ]);
            });
            


           // Reload contact form with booking relationship
            $contactForm->load('consultationBooking');
            
            

        Log::info('Contact form recieved successfully with language = ',  [$request->language]);
            // Try to send confirmation email to user

        try {
                Mail::to($contactForm->email)->send(new ContactFormConfirmation($contactForm,$booking));
                Mail::to('consultation@nordsafe-ehs.com')->send(new ConsultationNotification($contactForm));
                
                $emailSent = true;
                // Log::info('Confirmation email sent successfully', [
                //     'id' => $contactForm->id,
                //     'email' => $contactForm->email
                // ]);
            } catch (\Exception $emailException) {
                $emailError = $emailException->getMessage();
                // Log::error('Failed to send confirmation email: ' . $emailError, [
                //     'id' => $contactForm->id,
                //     'email' => $contactForm->email
                // ]);
                // Don't throw the exception - continue with the response
            }

            // Log the submission
            // Log::info('Contact form submitted successfully', [
            //     'id' => $contactForm->id,
            //     'email' => $contactForm->email,
            //     'service_type' => $contactForm->service_type,
            //     'confirmation_email_sent' => $emailSent
            // ]);



            return response()->json([
                'success' => true,
                'message' => 'Contact form submitted successfully',
                'data' => [
                    'id' => $contactForm->id,
                    'name' => $contactForm->name,
                    'email' => $contactForm->email
                ]
            ], 201);

        } catch (\Exception $e) {
            Log::error('Error submitting contact form: ' . $e->getMessage(), [
                'email' => $request->email,
                'service_type' => $request->service_type
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to submit contact form. Please try again.'
            ], 500);
        }
    }



    public function bookedSlots(Request $request): JsonResponse
    {
        $request->validate([
            'date' => 'required|date'
        ]);
    
        $slots = \App\Models\ConsultationBooking::where('date', $request->date)
            ->where('status', '!=', 'cancelled')
            ->get(['start_time', 'end_time']);
    
        return response()->json([
            'success' => true,
            'data' => $slots
        ]);
    }




    /**
     * Get a specific contact form submission
     */
    public function show($id): JsonResponse
    {
        try {
            // $submission = ContactForm::findOrFail($id);
            $submission = ContactForm::with('consultationBooking')->findOrFail($id);


            return response()->json([
                'success' => true,
                'data' => $submission
            ]);

        } catch (\Exception $e) {
            Log::error('Error fetching contact form: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Contact form submission not found'
            ], 404);
        }
    }

    /**
     * Update the status of a contact form submission
     */
    public function updateStatus(Request $request, $id): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'status' => 'required|in:new,contacted,quoted,converted,archived'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $submission = ContactForm::findOrFail($id);
            $submission->update(['status' => $request->status]);

            return response()->json([
                'success' => true,
                'message' => 'Status updated successfully',
                'data' => $submission
            ]);

        } catch (\Exception $e) {
            Log::error('Error updating contact form status: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Failed to update status'
            ], 500);
        }
    }

    /**
     * Update multiple contact form submissions status
     */
    public function bulkUpdateStatus(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'ids' => 'required|array',
            'ids.*' => 'required|integer|exists:contact_forms,id',
            'status' => 'required|in:new,contacted,quoted,converted,archived'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            ContactForm::whereIn('id', $request->ids)
                      ->update(['status' => $request->status]);

            return response()->json([
                'success' => true,
                'message' => 'Status updated for selected submissions'
            ]);

        } catch (\Exception $e) {
            Log::error('Error bulk updating contact forms: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Failed to update submissions'
            ], 500);
        }
    }

    /**
     * Get statistics for dashboard
     */
    public function statistics(): JsonResponse
    {
        try {
            $total = ContactForm::count();
            $new = ContactForm::where('status', 'new')->count();
            $contacted = ContactForm::where('status', 'contacted')->count();
            $quoted = ContactForm::where('status', 'quoted')->count();
            $converted = ContactForm::where('status', 'converted')->count();

            return response()->json([
                'success' => true,
                'data' => [
                    'total' => $total,
                    'new' => $new,
                    'contacted' => $contacted,
                    'quoted' => $quoted,
                    'converted' => $converted
                ]
            ]);

        } catch (\Exception $e) {
            Log::error('Error fetching contact form statistics: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch statistics'
            ], 500);
        }
    }



}