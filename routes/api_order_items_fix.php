use App\Http\Controllers\Api\OrderItemController;

/* 🔧 Виправлені маршрути для фронтенду */
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/orders/{order}/items', [OrderItemController::class, 'index']);
    Route::post('/orders/{order}/items', [OrderItemController::class, 'store']);
    Route::put('/items/{item}', [OrderItemController::class, 'update']);
    Route::delete('/items/{item}', [OrderItemController::class, 'destroy']);
});
