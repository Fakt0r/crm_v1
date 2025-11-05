<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\OrderStoreRequest;
use App\Http\Requests\OrderUpdateRequest;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index(Request $request) {
        $q = Order::with(['client','status'])->orderByDesc('id');
        if ($s = $request->get('q')) {
            $q->where(function($qq) use ($s) {
                $qq->where('title','like',"%$s%" )
                   ->orWhere('number','like',"%$s%");
            });
        }
        if ($status = $request->get('status')) {
            $q->whereHas('status', fn($st)=>$st->where('code',$status)->orWhere('id',$status));
        }
        return $q->paginate($request->integer('per_page', 20));
    }

    public function store(OrderStoreRequest $request) {
        $order = Order::create($request->validated());
        return response()->json($order->load(['client','status']), 201);
    }

public function show(Order $order)
{
    // Завантажуємо тільки те, що реально існує
    return $order->load(['client', 'status', 'items']);
}

    public function update(OrderUpdateRequest $request, Order $order) {
        $order->update($request->validated());
        return $order->fresh()->load(['client','status']);
    }

    public function destroy(Order $order) {
        $order->delete();
        return response()->json(['ok'=>true]);
    }

    public function setStatus(Request $request, Order $order) {
        $request->validate(['status'=>'required']);
        $order->status_id = is_numeric($request->status) ? (int)$request->status : optional(\App\Models\Status::where('code',$request->status)->first())->id;
        $order->save();
        return response()->json(['ok'=>true,'order'=>$order->load('status')]);
    }
}
