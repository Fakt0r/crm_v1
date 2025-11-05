#!/bin/bash
set -e
echo "=== 🚀 SkyCRM: фінальне виправлення routes/api.php для Order Items ==="

# Резервна копія
cp /var/www/skycrm/routes/api.php /var/www/skycrm/routes/api.final.bak.$(date +%H%M).php

# Видаляємо старі рядки order-items / items
sed -i '/order-items/d' /var/www/skycrm/routes/api.php
sed -i '/items/d' /var/www/skycrm/routes/api.php

# Додаємо правильний блок
cat >> /var/www/skycrm/routes/api.php <<'PHP'

/* === ✅ Order Items API (Final Fixed) === */
use App\Http\Controllers\Api\OrderItemController;

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/orders/{order}/items', [OrderItemController::class, 'index']);
    Route::post('/orders/{order}/items', [OrderItemController::class, 'store']);
    Route::put('/items/{item}', [OrderItemController::class, 'update']);
    Route::delete('/items/{item}', [OrderItemController::class, 'destroy']);
});
PHP

# Очищення кешу
php artisan route:clear
php artisan optimize:clear

# Перевірка
php artisan route:list | grep items

echo "=== ✅ Маршрути для Order Items повністю відновлені ==="
