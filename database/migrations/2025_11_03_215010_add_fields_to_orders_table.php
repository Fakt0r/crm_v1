<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            if (!Schema::hasColumn('orders', 'delivery_city')) $table->string('delivery_city')->nullable();
            if (!Schema::hasColumn('orders', 'product_name')) $table->string('product_name')->nullable();
            if (!Schema::hasColumn('orders', 'color')) $table->string('color')->nullable();
            if (!Schema::hasColumn('orders', 'size')) $table->string('size')->nullable();
            if (!Schema::hasColumn('orders', 'postpress')) $table->string('postpress')->nullable();
            if (!Schema::hasColumn('orders', 'lamination')) $table->string('lamination')->nullable();
            if (!Schema::hasColumn('orders', 'price_total')) $table->decimal('price_total', 10, 2)->nullable();
            if (!Schema::hasColumn('orders', 'balance')) $table->decimal('balance', 10, 2)->nullable();
            if (!Schema::hasColumn('orders', 'paid')) $table->decimal('paid', 10, 2)->nullable();
            if (!Schema::hasColumn('orders', 'payment_type')) $table->string('payment_type')->nullable();
            if (!Schema::hasColumn('orders', 'assembly_number')) $table->string('assembly_number')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn([
                'delivery_city',
                'product_name',
                'color',
                'size',
                'postpress',
                'lamination',
                'price_total',
                'balance',
                'paid',
                'payment_type',
                'assembly_number',
            ]);
        });
    }
};
