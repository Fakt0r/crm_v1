<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\FileController;
use App\Http\Controllers\Api\StatusController;
use App\Http\Controllers\Api\OrderItemController;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
Route::post('/auth/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Protected Routes (auth:sanctum)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    // Statuses
    Route::get('/statuses', [StatusController::class, 'index']);

    // Clients
    Route::get('/clients', [ClientController::class, 'index']);
    Route::post('/clients', [ClientController::class, 'store']);
    Route::get('/clients/{client}', [ClientController::class, 'show']);
    Route::put('/clients/{client}', [ClientController::class, 'update']);
    Route::delete('/clients/{client}', [ClientController::class, 'destroy']);

    // Orders
    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/orders/{order}', [OrderController::class, 'show']);
    Route::put('/orders/{order}', [OrderController::class, 'update']);
    Route::delete('/orders/{order}', [OrderController::class, 'destroy']);
    Route::post('/orders/{order}/status', [OrderController::class, 'setStatus']);

    // Files
    Route::get('/orders/{order}/files', [FileController::class, 'index']);
    Route::post('/orders/{order}/files', [FileController::class, 'store']);
    Route::get('/files/{file}/download', [FileController::class, 'download']);
    Route::delete('/files/{file}', [FileController::class, 'destroy']);
});

/*
|--------------------------------------------------------------------------
| Order Items API (temporary public)
|--------------------------------------------------------------------------
*/
Route::get('/orders/{order}/items', [OrderItemController::class, 'index']);
Route::post('/orders/{order}/items', [OrderItemController::class, 'store']);
Route::put('/items/{item}', [OrderItemController::class, 'update']);
Route::delete('/items/{item}', [OrderItemController::class, 'destroy']);
