<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Transaction;

class ChargeController extends Controller
{
    public function index()
    {
        return Transaction::where('type', 'charge')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'description' => 'required',
            'montant' => 'required',
            'category' => 'required',
            'payement' => 'required',
            'date' => 'required',
            'type' => 'required',

        ]);

        $charge = Transaction::create($validated);

        return response()->json([
            "success" => true,
            "data" => $charge
        ]);
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'description' => 'required',
            'montant' => 'required',
            'category' => 'required',
            'payement' => 'required',
            'date' => 'required',
            'type' => 'required',
        ]);

        $charge = Transaction::findOrFail($id);
        $charge->update($validated);

        return response()->json([
            "success" => true,
            "data" => $charge
        ]);
    }

    public function destroy($id)
    {
        Transaction::findOrFail($id)->delete();
        return response()->json(['message' => 'deleted']);
    }
}
