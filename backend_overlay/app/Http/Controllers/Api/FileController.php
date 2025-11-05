<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\FileEntry;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class FileController extends Controller
{
    public function index(Order $order) {
        return $order->files()->orderByDesc('id')->get();
    }

    public function store(Request $request, Order $order) {
        $request->validate(['file'=>'required|file']);
        $path = $request->file('file')->store('orders/'.$order->id, config('filesystems.default','public'));
        $f = FileEntry::create([
            'order_id'=>$order->id,
            'uploaded_by'=>optional($request->user())->id,
            'disk'=>config('filesystems.default','public'),
            'path'=>$path,
            'original_name'=>$request->file('file')->getClientOriginalName(),
            'size'=>$request->file('file')->getSize(),
            'mime'=>$request->file('file')->getClientMimeType(),
        ]);
        return response()->json($f,201);
    }

    public function download(FileEntry $file) {
        return Storage::disk($file->disk)->download($file->path, $file->original_name);
    }

    public function destroy(FileEntry $file) {
        Storage::disk($file->disk)->delete($file->path);
        $file->delete();
        return response()->json(['ok'=>true]);
    }
}
