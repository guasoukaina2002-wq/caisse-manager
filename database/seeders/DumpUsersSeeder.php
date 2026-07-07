<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class DumpUsersSeeder extends Seeder
{
    /**
     * Seed user records extracted from dumps/Dump20260417.sql.
     */
    public function run(): void
    {
        DB::table('users')->upsert([
            [
                'id' => 1,
                'name' => 'Caisse Admin',
                'email' => 'admin@caisse-manager.test',
                'email_verified_at' => '2026-04-17 09:00:00',
                'password' => Hash::make('password'),
                'remember_token' => null,
                'created_at' => '2026-04-17 09:00:00',
                'updated_at' => '2026-04-17 09:00:00',
            ],
            [
                'id' => 2,
                'name' => 'Service Manager',
                'email' => 'manager@caisse-manager.test',
                'email_verified_at' => '2026-04-17 09:00:00',
                'password' => Hash::make('password'),
                'remember_token' => null,
                'created_at' => '2026-04-17 09:00:00',
                'updated_at' => '2026-04-17 09:00:00',
            ],
        ], ['id'], [
            'name',
            'email',
            'email_verified_at',
            'password',
            'remember_token',
            'created_at',
            'updated_at',
        ]);
    }
}
