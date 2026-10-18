# Supabase setup

All app data lives in one Supabase project, shared by every signed-in user. The URL and the
publishable (anon) key are set in [src/main/supabaseClient.ts](src/main/supabaseClient.ts)
(`SUPABASE_URL` / `SUPABASE_ANON_KEY` in the environment override them). The anon key is not a
secret: without a signed-in session, Row-Level Security gives it no access to anything.

Project dashboard: https://supabase.com/dashboard/project/vecaqehmgssrihrymcec

## 1. Schema

Open **SQL Editor → New query**, paste the contents of [supabase/schema.sql](supabase/schema.sql)
and run it. The script is idempotent: run it again after every change to the file.

It creates 13 tables. Every entity table stores the whole object as JSONB in `data`, with `id`
and a few columns the app sorts or filters by:

| Table | Holds |
| --- | --- |
| `suppliers`, `raw_materials`, `components`, `products` | the catalog |
| `raw_material_aliases`, `component_aliases` | name aliases learned from stock imports |
| `stock_snapshots` | imported stock files |
| `production_plans`, `shortage_reports`, `email_batches` | plans, their shortage reports and RFQ emails |
| `orders`, `workflow_templates` | orders with their task workflows |
| `app_config` | key/value configuration for the app (e.g. the Anthropic API key) |

Row-Level Security: signed-in users can read and write every entity table; `app_config` is
read-only for them, so secrets can be changed only from the dashboard.

## 2. Configuration rows

The AI features (polishing RFQ emails) read the Anthropic key from `app_config`. Set or rotate
it in the SQL Editor:

```sql
insert into public.app_config (key, value) values ('anthropic_api_key', 'sk-ant-…')
  on conflict (key) do update set value = excluded.value, updated_at = now();
```

Without the row the app works and falls back to the unpolished email drafts.

## 3. Accounts

1. **Authentication → Providers → Email**: turn off **Enable Sign Ups**, so nobody can create an
   account from the app.
2. **Authentication → Users → Add user → Create new user**, for each person: email, a temporary
   password, **Auto Confirm User** on.

People sign in in the app with that email and password; the session is kept on the machine.

## 4. Backups

The app writes a daily backup of all tables to its user-data folder (`backups/`) on start and
on quit, and can copy it to a private GitHub repo (see `config/backup-config.example.yml`).
**Settings → Backup** exports and restores a backup file. Supabase's own backups depend on the
project's plan.
