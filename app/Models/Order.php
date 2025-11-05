<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'client_id','created_by','title','description','status_id','number',
        'priority','price_total','currency','due_date','delivery_city','product_name',
        'color','size','postpress','lamination','comment','balance','paid',
        'payment_type','assembly_number'
    ];

    public function client() { return $this->belongsTo(Client::class); }
    public function status() { return $this->belongsTo(Status::class); }

    public function items()
    {
        return $this->hasMany(\App\Models\OrderItem::class, 'order_id', 'id');
    }

    public function files()
    {
        return $this->hasMany(\App\Models\File::class, 'order_id', 'id');
    }
}
