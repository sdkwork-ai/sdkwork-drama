# drama database module

Canonical authoritative-server lifecycle assets for the `drama` application under `DATABASE_FRAMEWORK_SPEC.md`.

- `databaseRole`: `authoritative-server`
- `moduleId`: `drama`
- `serviceCode`: `DRAMA`
- `owner`: `sdkwork-drama`
- `compliance_level`: `L3`
- `engine`: PostgreSQL only
- `autoMigrate`: disabled by default

Purpose: database lifecycle ownership for the `drama` application — DDL contract, migrations, baselines, seeds, and drift policy for PostgreSQL.

Allowed: `contract/` DDL authority, `ddl/`, `baseline/`, `postgres/`, `migrations/postgres/`, `seeds/`, `drift/policy.yaml`, `fixtures/`.

Forbidden: hand-applying DDL to shared environments without review, tenant/user subject columns without `SUBJECT_ID_SPEC.md` alignment, secrets.

## Initialization state

This module is in **initialization state** for greenfield deployments:

1. **Baseline** — `database/ddl/baseline/{engine}/0001_drama_baseline.sql` contains the full DDL snapshot.
2. **Migrations** - `database/migrations/{engine}/` carries 3 ordered incremental migration(s); the committed baseline plus these migrations replay to the current contract.
3. **Drift** — run `pnpm db:drift:check` before release.

## Commands

```bash
pnpm run db:validate
pnpm run db:materialize:contract
pnpm run db:plan
pnpm run db:init
pnpm run db:migrate
pnpm run db:seed
pnpm run db:status
pnpm run db:drift:check
```
