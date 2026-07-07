<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Transaction ;

class RecetteController extends Controller
{
    public function index(){
        return Transaction ::where('type', 'reccet')->get();
    }

    public function store(Request $request){
        $validated = $request-> validate ([
            'description' => 'required' , 
            'montant' => 'required' , 
            'category' => 'required' , 
            'payement' => 'required',
            'date'=> 'required',
            'type'=> 'required',

        ]);

        $recette = Transaction ::create($validated);
        
        return response()->json([
            "success" => true,
            "data"=> $recette
        ]);   
    }

    public function update(Request $request, $id){
        $validated = $request->validate([
            'description' => 'required',
            'montant' => 'required',
            'category' => 'required',
            'payement' => 'required',
            'date' => 'required',
            'type' => 'required',
        ]);

        $recette = Transaction::findOrFail($id);
        $recette->update($validated);

        return response()->json([
            "success" => true,
            "data"=> $recette
        ]);
    }

    public function destroy($id){
        Transaction ::findOrFail($id)->delete();
        return  response()->json(['message' => 'deleted']);
    }

}
