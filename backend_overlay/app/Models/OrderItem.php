<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    use HasFactory;
    protected $fillable = ['order_id','product_name','qty','price','attrs','files_linked'];
    protected $casts = ['attrs' => 'array', 'files_linked' => 'boolean'];

    public function order() { return $this->belongsTo(Order::class); }
}
