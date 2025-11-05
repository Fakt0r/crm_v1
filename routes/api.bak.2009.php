<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\FileController;
use App\Http\Controllers\Api\StatusController;

Route::post('/auth/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function() {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    Route::get('/statuses', [StatusController::class, 'index']);

    Route::get('/clients', [ClientController::class, 'index']);
    Route::post('/clients', [ClientController::class, 'store']);
    Route::get('/clients/{client}', [ClientController::class, 'show']);
    Route::put('/clients/{client}', [ClientController::class, 'update']);
    Route::delete('/clients/{client}', [ClientController::class, 'destroy']);

    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/orders/{order}', [OrderController::class, 'show']);
    Route::put('/orders/{order}', [OrderController::class, 'update']);
    Route::delete('/orders/{order}', [OrderController::class, 'destroy']);
    Route::post('/orders/{order}/status', [OrderController::class, 'setStatus']);

    Route::get('/orders/{order}/files', [FileController::class, 'index']);
    Route::post('/orders/{order}/files', [FileController::class, 'store']);
    Route::get('/files/{file}/download', [FileController::class, 'download']);
    Route::delete('/files/{file}', [FileController::class, 'destroy']);
});

// Orders API
Route::middleware('auth:sanctum')->group(function () {
    Route::get("/orders", [\App\Http\Controllers\OrderController::class, "index"]);
    Route::get("/orders/{id}", [\App\Http\Controllers\OrderController::class, "show"]);
    Route::post("/orders", [\App\Http\Controllers\OrderController::class, "store"]);
    Route::put("/orders/{id}", [\App\Http\Controllers\OrderController::class, "update"]);
    Route::delete("/orders/{id}", [\App\Http\Controllers\OrderController::class, "destroy"]);
    Route::get("/orders", [\App\Http\Controllers\OrderController::class, "index"]);
    Route::get("/orders/{id}", [\App\Http\Controllers\OrderController::class, "show"]);
    Route::post("/orders", [\App\Http\Controllers\OrderController::class, "store"]);
    Route::put("/orders/{id}", [\App\Http\Controllers\OrderController::class, "update"]);
    Route::delete("/orders/{id}", [\App\Http\Controllers\OrderController::class, "destroy"]);
    Route::get("/orders", [\App\Http\Controllers\OrderController::class, "index"]);
    Route::get("/orders/{id}", [\App\Http\Controllers\OrderController::class, "show"]);
    Route::post("/orders", [\App\Http\Controllers\OrderController::class, "store"]);
    Route::put("/orders/{id}", [\App\Http\Controllers\OrderController::class, "update"]);
    Route::delete("/orders/{id}", [\App\Http\Controllers\OrderController::class, "destroy"]);
    Route::get('/orders', [\App\Http\Controllers\OrderController::class, 'index']);
    Route::post('/orders', [\App\Http\Controllers\OrderController::class, 'store']);
    Route::put('/orders/{id}', [\App\Http\Controllers\OrderController::class, 'update']);
    Route::delete('/orders/{id}', [\App\Http\Controllers\OrderController::class, 'destroy']);
});

// === Order Items Routes ===
Route::middleware('auth:sanctum')->group(function () {
    Route::get('orders/{order}/items', [\App\Http\Controllers\OrderItemController::class, 'index']);
    Route::post('order-items', [\App\Http\Controllers\OrderItemController::class, 'store']);
    Route::put('order-items/{id}', [\App\Http\Controllers\OrderItemController::class, 'update']);
    Route::delete('order-items/{id}', [\App\Http\Controllers\OrderItemController::class, 'destroy']);
});
