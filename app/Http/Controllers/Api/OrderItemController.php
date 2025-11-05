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

    // GET /api/orders/{order}/items
    public function index($orderId)
    {
        return OrderItem::where('order_id', $orderId)->orderBy('id', 'asc')->get();
    }

    // POST /api/orders/{order}/items
    public function store(Request $request, $orderId)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'quantity' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
            'comment' => 'nullable|string'
        ]);

        $data['order_id'] = $orderId;
        $data['total'] = $data['price'] * $data['quantity'];
        $item = OrderItem::create($data);
        $this->recalcOrderTotal($orderId);
        return response()->json($item, 201);
    }

    // PUT /api/items/{item}
    public function update(Request $request, $id)
    {
        $item = OrderItem::findOrFail($id);
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'quantity' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
            'comment' => 'nullable|string'
        ]);
        $data['total'] = $data['price'] * $data['quantity'];
        $item->update($data);
        $this->recalcOrderTotal($item->order_id);
        return response()->json($item);
    }

    // DELETE /api/items/{item}
    public function destroy($id)
    {
        $item = OrderItem::findOrFail($id);
        $orderId = $item->order_id;
        $item->delete();
        $this->recalcOrderTotal($orderId);
        return response()->json(['deleted' => true]);
    }
}
