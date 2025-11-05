<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\OrderItem;
use App\Models\Order;

class OrderItemController extends Controller
{
    private function recalcOrderTotal($orderId)
    {
        $sum = OrderItem::where('order_id', $orderId)->sum('total');
        Order::where('id', $orderId)->update(['price_total' => $sum]);
    }

    public function index($orderId)
    {
        return OrderItem::where('order_id', $orderId)->orderBy('id', 'asc')->get();
    }

    public function store(Request $request, $orderId)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'quantity' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
            'comment' => 'nullable|string',
        ]);

        $data['order_id'] = $orderId;
        $data['total'] = $data['quantity'] * $data['price'];

        $item = OrderItem::create($data);
        $this->recalcOrderTotal($orderId);

        return response()->json($item, 201);
    }

    public function update(Request $request, $id)
    {
        $item = OrderItem::findOrFail($id);

        $data = $request->validate([
            'name' => 'required|string|max:255',
            'quantity' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
            'comment' => 'nullable|string',
        ]);

        $data['total'] = $data['quantity'] * $data['price'];

        $item->update($data);
        $this->recalcOrderTotal($item->order_id);

        return response()->json($item);
    }

    public function destroy($id)
    {
        $item = OrderItem::findOrFail($id);
        $orderId = $item->order_id;
        $item->delete();
        $this->recalcOrderTotal($orderId);

        return response()->json(['message' => 'Deleted']);
    }
}
