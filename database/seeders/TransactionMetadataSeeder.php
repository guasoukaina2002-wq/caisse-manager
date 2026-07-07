<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TransactionMetadataSeeder extends Seeder
{
    /**
     * Seed default categories and payment methods.
     */
    public function run(): void
    {
        DB::table('categories')->upsert([
            ['name' => 'domiciliation', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'location', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'sous location', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'formation', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'declarations financieres', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'autre', 'created_at' => now(), 'updated_at' => now()],
        ], ['name'], ['updated_at']);

        DB::table('payment_methods')->upsert([
            ['name' => 'espece', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'carte bancaire', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'autre', 'created_at' => now(), 'updated_at' => now()],
        ], ['name'], ['updated_at']);
    }
}

