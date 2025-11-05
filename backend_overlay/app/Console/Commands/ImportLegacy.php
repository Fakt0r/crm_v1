<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use App\Models\{Client, Order, Status};

class ImportLegacy extends Command
{
    protected $signature = 'legacy:import {--conn=legacy}';
    protected $description = 'Import data from legacy MySQL (set it in config/database.php as connection "legacy")';

    public function handle()
    {
        $conn = $this->option('conn');
        $this->info('Import from connection: '.$conn);

        // Example: map clients
        $rows = DB::connection($conn)->table('clients')->limit(1000).get();
        foreach ($rows as $r) {
            Client::updateOrCreate(
                ['email' => $r->email ?? null, 'phone' => $r->phone ?? null],
                ['org_name'=>$r->org_name ?? null, 'contact_name'=>$r->contact_name ?? null, 'notes'=>$r->notes ?? null]
            );
        }
        $this->info('Clients imported');

        // TODO: map statuses, orders, files — customize here under actual table names/columns.
        return 0;
    }
}
