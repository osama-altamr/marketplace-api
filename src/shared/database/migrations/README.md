# Database migrations

Migrations live in `src/shared/database/migrations/`. TypeORM uses the DataSource in `src/shared/database/data-source.ts`.

## 1. Build and run migrations

```bash
npm run migration:run
```

This builds the app and runs all pending migrations against your Postgres DB.

## 2. Revert last migration

```bash
npm run migration:revert
```

## 3. Generate a new migration

After changing ORM entities, generate a migration:

```bash
npm run build
npx typeorm migration:generate src/shared/database/migrations/YourMigrationName -d dist/shared/database/data-source.js
```

Replace `YourMigrationName` with a descriptive name (e.g. `AddProductCategory`). A new file will be created in `src/shared/database/migrations/`.

## Env

Set DB env vars (e.g. in `.env`):

- `DB_HOST` (default: localhost)
- `DB_PORT` (default: 5432)
- `DB_USERNAME` (default: postgres)
- `DB_PASSWORD` (default: postgres)
- `DB_NAME` (default: marketplace)
