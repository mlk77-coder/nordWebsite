<?php
// CORS is handled by Laravel middleware - see config/cors.php and app/Http/Middleware/ForceCors.php
// DO NOT add CORS headers here as it causes duplicate header issues

use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Determine if the application is in maintenance mode...
// REMOVED /.. SINCE WE'RE IN ROOT
if (file_exists($maintenance = __DIR__.'/storage/framework/maintenance.php')) {
    require $maintenance;
}

// Register the Composer autoloader...
// REMOVED /.. SINCE WE'RE IN ROOT
require __DIR__.'/vendor/autoload.php';

// Bootstrap Laravel and handle the request...
// REMOVED /.. SINCE WE'RE IN ROOT
/** @var Application $app */
$app = require_once __DIR__.'/bootstrap/app.php';

$app->handleRequest(Request::capture());