<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Client;
use Illuminate\Http\Request;

class ClientController extends Controller
{
    public function index(Request $request) {
        $q = Client::query()->orderBy('id','desc');
        if ($s = $request->get('search')) {
            $q->where(function($qq) use ($s){
                $qq->where('contact_name','like',"%$s%" )
                   ->orWhere('org_name','like',"%$s%" )
                   ->orWhere('phone','like',"%$s%" )
                   ->orWhere('email','like',"%$s%" );
            });
        }
        return $q->paginate($request->integer('per_page', 20));
    }
    public function store(Request $request){
        $data = $request->validate(['org_name'=>'nullable|string','contact_name'=>'nullable|string','phone'=>'nullable|string','email'=>'nullable|email','notes'=>'nullable|string']);
        return Client::create($data);
    }
    public function show(Client $client){ return $client; }
    public function update(Request $request, Client $client){
        $data = $request->validate(['org_name'=>'nullable|string','contact_name'=>'nullable|string','phone'=>'nullable|string','email'=>'nullable|email','notes'=>'nullable|string']);
        $client->update($data); return $client;
    }
    public function destroy(Client $client){ $client->delete(); return response()->json(['ok'=>true]); }
}
