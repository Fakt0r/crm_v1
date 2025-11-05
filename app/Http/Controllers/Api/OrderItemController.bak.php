<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\OrderItem;
use Illuminate\Http\Request;

class OrderItemController extends Controller
{
    public function index($orderId)
    {
        return OrderItem::where('order_id', $orderId)->get();
    }

    public function store(Request $request, $orderId)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'quantity' => 'integer|min:1',
            'price' => 'numeric|min:0',
            'total' => 'numeric|min:0',
            'comment' => 'nullable|string',
        ]);

        $data['order_id'] = $orderId;
        $item = OrderItem::create($data);
        return response()->json($item, 201);
    }

    public function update(Request $request, OrderItem $item)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'quantity' => 'integer|min:1',
            'price' => 'numeric|min:0',
            'total' => 'numeric|min:0',
            'comment' => 'nullable|string',
        ]);

        $item->update($data);
        return response()->json($item);
    }

    public function destroy(OrderItem $item)
    {
        $item->delete();
        return response()->json(['deleted' => true]);
    }
}
