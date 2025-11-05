<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Client;

class ClientController extends Controller
{
    public function index() {
        return response()->json(Client::paginate(20));
    }

    public function store(Request $r) {
        $client = Client::create($r->all());
        return response()->json($client, 201);
    }

    public function show(Client $client) {
        return response()->json($client);
    }

    public function update(Request $r, Client $client) {
        $client->update($r->all());
        return response()->json($client);
    }

    public function destroy(Client $client) {
        $client->delete();
        return response()->json(['message'=>'Deleted']);
    }
}
