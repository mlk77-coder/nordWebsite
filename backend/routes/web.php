<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BlogController;
Route::get('/', function () {
    return view('welcome');
});


Route::get('/share/blog/{id}', [App\Http\Controllers\Api\BlogController::class, 'share'])->name('share.blog');
