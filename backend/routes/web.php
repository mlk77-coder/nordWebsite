<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BlogController;
use App\Models\User;
use App\Mail\RegistrationConfirmation;

Route::get('/', function () {
    return view('welcome');
});


Route::get('/share/blog/{id}', [App\Http\Controllers\Api\BlogController::class, 'share'])->name('share.blog');

// Email preview route (for testing only - remove in production)
Route::get('/preview-registration-email', function () {
    // Create a sample user for preview
    $user = new User([
        'name' => 'John Doe',
        'email' => 'john.doe@example.com',
        'company_name' => 'Acme Corporation',
        'company_address' => '123 Business Street, Suite 100',
        'company_city' => 'Oslo',
        'company_country' => 'Norway',
        'company_phone' => '+47 123 45 678',
        'registration_valid_until' => '2027-12-31',
    ]);
    
    return new RegistrationConfirmation($user);
});
