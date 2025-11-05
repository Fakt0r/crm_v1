<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;

class OrderController extends Controller
{
    public function index(Request $r)
    {
        $query = Order::with(['status','client'])->latest();

        if ($r->filled('q'))
            $query->where('title','like','%'.$r->q.'%')
                  ->orWhere('number','like','%'.$r->q.'%');

        if ($r->filled('client_id'))
            $query->where('client_id',$r->client_id);

        if ($r->filled('status_id'))
            $query->where('status_id',$r->status_id);

        if ($r->filled('date_from'))
            $query->whereDate('created_at','>=',$r->date_from);

        if ($r->filled('date_to'))
            $query->whereDate('created_at','<=',$r->date_to);

        if ($r->filled('due_from'))
            $query->whereDate('due_date','>=',$r->due_from);

        if ($r->filled('due_to'))
            $query->whereDate('due_date','<=',$r->due_to);

        return response()->json($query->paginate(20));
    }

    public function store(Request $r)
    {
        $data = $r->all();
        $order = Order::create($data);
        return response()->json($order->load(['client','status']),201);
    }

    public function show(Order $order)
    {
        return response()->json($order->load(['client','status']));
    }

    public function update(Request $r, Order $order)
    {
        $order->update($r->all());
        return response()->json($order->load(['client','status']));
    }

    public function destroy(Order $order)
    {
        $order->delete();
        return response()->json(['message'=>'Deleted']);
    }
}
