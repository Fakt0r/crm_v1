<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    use HasFactory;
    protected $fillable = ['order_id','user_id','body','type','attachments','read_at'];
    protected $casts = ['attachments' => 'array', 'read_at' => 'datetime'];
}
