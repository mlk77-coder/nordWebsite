<?php

use App\Http\Controllers\Api\BlogController;
use App\Http\Controllers\Api\SettingController;
use App\Http\Controllers\Api\PricingPlanController;
use App\Http\Controllers\Api\AdvertiseController;
use App\Http\Controllers\Api\AnalyticsController;
use App\Http\Controllers\Api\DownloadableResourceController;
use App\Http\Controllers\Api\ContactFormController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\TicketController;
use App\Http\Controllers\Api\ControlStyleController;
use App\Http\Controllers\Api\OfferController;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Response;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;



// ========== AUTH ROUTES ==========
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected routes (require authentication)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
});



// Blog API Routes
Route::apiResource('blogs', BlogController::class);
// Image upload route
Route::post('/blogs/upload-image', [BlogController::class, 'uploadImage']);
// Additional routes for specific needs
Route::get('/blogs/category/{category}', [BlogController::class, 'index']);
Route::get('/blogs/status/{status}', [BlogController::class, 'index']);
Route::delete('/blogs/{blog}', [BlogController::class, 'destroy']);
Route::get('/admin/blogs', [BlogController::class, 'adminIndex']);
Route::get('/admin/blogs/getStatistics', [BlogController::class, 'getStatistics']);

// Add this route to serve public files
Route::get('/storage/resource-files/{filename}', function ($filename) {
    $path = 'resource-files/' . $filename;
    
    if (!Storage::disk('public')->exists($path)) {
        abort(404);
    }

    $file = Storage::disk('public')->get($path);
    $type = Storage::disk('public')->mimeType($path);

    return Response::make($file, 200)
        ->header('Content-Type', $type)
        ->header('Content-Disposition', 'inline; filename="' . $filename . '"');
})->name('storage.resource-files');


Route::get('/settings', [SettingController::class, 'index']);
Route::get('/settings/offer', [SettingController::class, 'getOfferSettings']);
Route::get('/settings/pricing', [SettingController::class, 'getPricingSettings']);
Route::get('/settings/exchange-rates', [SettingController::class, 'getExchangeRateSettings']);
Route::get('/settings/by-keys', [SettingController::class, 'getByKeys']);

// Settings API Routes - Update operations
Route::post('/settings', [SettingController::class, 'store']);
Route::put('/settings/{key}', [SettingController::class, 'update']);
Route::post('/settings/upsert', [SettingController::class, 'upsert']);


Route::get('/pricing-plans', [PricingPlanController::class, 'index']);
Route::get('/pricing-plans/active', [PricingPlanController::class, 'active']);
Route::get('/pricing-plans/popular', [PricingPlanController::class, 'popular']);
Route::get('/pricing-plans/monthly', [PricingPlanController::class, 'monthly']);
Route::get('/pricing-plans/yearly', [PricingPlanController::class, 'yearly']);
Route::get('/pricing-plans/currency/{currency}', [PricingPlanController::class, 'getByCurrency']);
Route::get('/pricing-plans/{id}', [PricingPlanController::class, 'show']);
Route::put('/pricing-plans/{id}', [PricingPlanController::class, 'update']);



// Advertisement Routes
Route::get('/advertisements', [App\Http\Controllers\Api\AdvertiseController::class, 'index']);
Route::get('/advertisements/active', [App\Http\Controllers\Api\AdvertiseController::class, 'active']);
Route::get('/advertisements/{advertisement}', [App\Http\Controllers\Api\AdvertiseController::class, 'show']);
Route::post('/advertisements', [App\Http\Controllers\Api\AdvertiseController::class, 'store']);
Route::put('/advertisements/{advertisement}', [App\Http\Controllers\Api\AdvertiseController::class, 'update']);
Route::delete('/advertisements/{advertisement}', [App\Http\Controllers\Api\AdvertiseController::class, 'destroy']);



// Add this new route for tracking
Route::post('/analytics/track', [AnalyticsController::class, 'trackEvent']);
Route::post('/analytics/trackBlogVisit', [AnalyticsController::class, 'trackBlogVisit']);

Route::get('/analytics/summary', [AnalyticsController::class, 'getSummary']);
Route::get('/analytics/top-countries', [AnalyticsController::class, 'getTopCountries']);
Route::get('/analytics/country-info', [AnalyticsController::class, 'getCountryInfo']);
Route::get('/analytics/blog-statistics', [AnalyticsController::class, 'getBlogStatistics']);
Route::get('/analytics/country-details', [AnalyticsController::class, 'getCountryDetails']);
Route::delete('/analytics/clear-data', [AnalyticsController::class, 'clearData']);
Route::get('/analytics/blog-details/{blogId}', [AnalyticsController::class, 'getBlogDetails']);
Route::delete('/analytics/clear-blog-data', [AnalyticsController::class, 'clearBlogData']);

// Add these individual routes:
Route::get('/downloadable-resources', [DownloadableResourceController::class, 'index']);
Route::post('/downloadable-resources', [DownloadableResourceController::class, 'store']);
Route::put('/downloadable-resources/{id}', [DownloadableResourceController::class, 'update']);
Route::delete('/downloadable-resources/{id}', [DownloadableResourceController::class, 'destroy']);

Route::get('/contact-form', [ContactFormController::class, 'index']);
Route::post('/contact-form', [ContactFormController::class, 'store']);
Route::get('/contact-form/{id}', [ContactFormController::class, 'show']);
Route::patch('/contact-form/{id}/status', [ContactFormController::class, 'updateStatus']);
Route::post('/contact-form/bulk-status', [ContactFormController::class, 'bulkUpdateStatus']);
Route::get('/contact-form-stats', [ContactFormController::class, 'statistics']);

Route::get('/consultation-bookings', [ContactFormController::class, 'bookedSlots']);



Route::apiResource('tickets', TicketController::class);
Route::patch('/tickets/{id}/status', [TicketController::class, 'updateStatus']);
Route::patch('/tickets/bulk-status', [TicketController::class, 'bulkUpdateStatus']);
Route::get('/tickets-statistics', [TicketController::class, 'statistics']);




// Control Styles Routes
Route::get('/control-styles', [ControlStyleController::class, 'index']);
Route::get('/control-styles/group/{group}', [ControlStyleController::class, 'getByGroup']);
Route::get('/control-styles/{key}', [ControlStyleController::class, 'getValue']);
Route::get('/control-styles-animations/settings', [ControlStyleController::class, 'getAnimationSettings']);
Route::get('/control-styles-multiple', [ControlStyleController::class, 'getMultiple']);
Route::put('/control-styles/{id}', [ControlStyleController::class, 'update']);



Route::prefix('offers')->group(function () {
    Route::get('/', [OfferController::class, 'index']);
    Route::get('/texts', [OfferController::class, 'show']);
    Route::put('/update', [OfferController::class, 'update']);
});
