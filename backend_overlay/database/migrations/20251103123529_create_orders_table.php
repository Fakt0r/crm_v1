<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('client_id')->nullable();
            $table->string('number')->nullable();
            $table->string('title')->nullable();
            $table->text('description')->nullable();
            $table->unsignedBigInteger('status_id')->nullable();
            $table->dateTime('due_date')->nullable();
            $table->string('priority')->nullable();
            $table->decimal('price_total', 12, 2)->nullable();
            $table->string('currency', 8)->default('UAH');
            $table->timestamps();
            $table->softDeletes();

            $table->foreign('client_id')->references('id')->on('clients')->nullOnDelete();
            $table->foreign('status_id')->references('id')->on('statuses')->nullOnDelete();
            $table->index(['status_id', 'due_date']);
        });
    }
    public function down(): void {
        Schema::dropIfExists('orders');
    }
};
