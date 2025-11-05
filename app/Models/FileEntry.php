<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FileEntry extends Model
{
    use HasFactory;
    protected $table = 'files';
    protected $fillable = ['order_id','uploaded_by','disk','path','original_name','size','mime','hash','preview_path'];
}
