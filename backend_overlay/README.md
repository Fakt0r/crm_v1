# Backend overlay for Laravel

1) Create fresh Laravel app (LTS):
```bash
composer create-project laravel/laravel skycrm
cd skycrm
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

2) Copy this overlay into your Laravel project root (merge `app/`, `database/`, `routes/`, etc.).

3) Update `.env` (DB creds). For SPA auth, ensure:
```
SANCTUM_STATEFUL_DOMAINS=localhost:5173
SESSION_DOMAIN=localhost
```

4) Run migrations:
```bash
php artisan migrate
```

5) Seed default statuses (optional quick SQL):
```sql
insert into statuses(code,name,order_index) values
('NEW_ORDER','Новий',1),('Spusk_gotov','Спуск готов',2),('Post','Пост',3),('Pause','Пауза',4),('Gotovo','Готово',5);
```

6) Make an admin user (tinker):
```bash
php artisan tinker
>>> \App\Models\User::create(['name'=>'Admin','email'=>'admin@example.com','password'=>bcrypt('admin123')]);
```

7) Serve API:
```bash
php artisan serve --host=0.0.0.0 --port=8000
```

**Legacy import**: define a `legacy` connection in `config/database.php` and run `php artisan legacy:import` (see `app/Console/Commands/ImportLegacy.php`). Adjust mappings to your legacy table names.
