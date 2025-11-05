<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Order extends Model
{
    use HasFactory, SoftDeletes;
    protected $fillable = [
        'client_id','number','title','description','status_id','due_date','priority','price_total','currency'
    ];

    protected $casts = ['due_date' => 'datetime'];

    public function client() { return $this->belongsTo(Client::class); }
    public function status() { return $this->belongsTo(Status::class); }
    public function items() { return $this->hasMany(OrderItem::class); }
    public function files() { return $this->hasMany(FileEntry::class); }
    public function messages() { return $this->hasMany(Message::class); }
}
