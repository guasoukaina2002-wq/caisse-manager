<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

use App\Http\Controllers\RecetteController;
use App\Http\Controllers\ChargeController;
use App\Http\Controllers\AdminController;


Route::group(["prefix" => "recettes", "controller" => RecetteController::class], function() {
    Route::get('/', 'index');
    Route::post('/', [RecetteController::class, 'store']);
    Route::put('/{id}', [RecetteController::class, 'update']);
    Route::delete('/{id}', [RecetteController::class, 'destroy']);
});

Route::get('/charges', [ChargeController::class, 'index']);
Route::post('/charges', [ChargeController::class, 'store']);
Route::put('/charges/{id}', [ChargeController::class, 'update']);
Route::delete('/charges/{id}', [ChargeController::class, 'destroy']);

Route::get('/test', function() {
    return response()->json([
        "message" => "test"
    ]);
});

use App\Http\Controllers\AuthController;
Route::post('/login', [AuthController::class, 'login']);

Route::get('/admin/profile', [AdminController::class, 'profile']);

Route::middleware('is_admin')->group(function () {
    Route::get('/admin/users', [AdminController::class, 'usersIndex']);
    Route::post('/admin/users', [AdminController::class, 'usersStore']);
    Route::get('/admin/categories', [AdminController::class, 'categoriesIndex']);
    Route::post('/admin/categories', [AdminController::class, 'categoriesStore']);
    Route::get('/admin/payments', [AdminController::class, 'paymentsIndex']);
    Route::post('/admin/payments', [AdminController::class, 'paymentsStore']);
});
