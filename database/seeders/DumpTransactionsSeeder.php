<?php

namespace Database\Seeders;

use Carbon\CarbonImmutable;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DumpTransactionsSeeder extends Seeder
{
    /**
     * Seed transaction records extracted from dumps/Dump20260417.sql.
     */
    public function run(): void
    {
        $categories = [
            'domiciliation',
            'location',
            'sous location',
            'formation',
            'declarations financieres',
            'autre',
        ];

        $payments = ['espece', 'carte bancaire', 'autre'];

        $records = [];
        $now = CarbonImmutable::now();

        for ($index = 1; $index <= 200; $index++) {
            $date = $now->subDays($index * 2);

            $records[] = [
                'id' => $index,
                'description' => "Recette auto {$index}",
                'montant' => 300 + (($index * 137) % 9700),
                'category' => $categories[$index % count($categories)],
                'payement' => $payments[$index % count($payments)],
                'date' => $date->toDateString(),
                'type' => 'reccet',
                'created_at' => $date->toDateTimeString(),
                'updated_at' => $date->toDateTimeString(),
            ];
        }

        for ($index = 1; $index <= 200; $index++) {
            $date = $now->subDays(($index * 2) + 1);

            $records[] = [
                'id' => 1000 + $index,
                'description' => "Charge auto {$index}",
                'montant' => 200 + (($index * 113) % 7600),
                'category' => $categories[$index % count($categories)],
                'payement' => $payments[$index % count($payments)],
                'date' => $date->toDateString(),
                'type' => 'charge',
                'created_at' => $date->toDateTimeString(),
                'updated_at' => $date->toDateTimeString(),
            ];
        }

        DB::table('transaction')->upsert($records, ['id'], [
            'description',
            'montant',
            'category',
            'payement',
            'date',
            'type',
            'created_at',
            'updated_at',
        ]);
    }
}
