<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\PaymentMethod;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    public function profile(Request $request)
    {
        $email = $request->query('email');

        if (!$email) {
            return response()->json([
                'message' => 'Email is required.',
            ], 422);
        }

        $user = User::where('email', $email)->first();

        if (!$user) {
            return response()->json([
                'message' => 'User not found.',
            ], 404);
        }

        return response()->json([
            'data' => $user,
        ]);
    }

    public function usersIndex()
    {
        return response()->json([
            'data' => User::query()
                ->select('id', 'name', 'email', 'created_at')
                ->orderByDesc('id')
                ->get(),
        ]);
    }

    public function usersStore(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email',
            'password' => 'required|string|min:6|max:255',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        return response()->json([
            'success' => true,
            'data' => $user,
        ], 201);
    }

    public function categoriesIndex()
    {
        return response()->json([
            'data' => Category::query()
                ->orderBy('name')
                ->get(),
        ]);
    }

    public function categoriesStore(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:categories,name',
        ]);

        $category = Category::create([
            'name' => trim($validated['name']),
        ]);

        return response()->json([
            'success' => true,
            'data' => $category,
        ], 201);
    }

    public function paymentsIndex()
    {
        return response()->json([
            'data' => PaymentMethod::query()
                ->orderBy('name')
                ->get(),
        ]);
    }

    public function paymentsStore(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:payment_methods,name',
        ]);

        $paymentMethod = PaymentMethod::create([
            'name' => trim($validated['name']),
        ]);

        return response()->json([
            'success' => true,
            'data' => $paymentMethod,
        ], 201);
    }
}

