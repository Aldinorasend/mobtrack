# Release Process

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/00-index.md` — stack, deploy, phase gates, local commands.
- `docs/prd/06-backend.md` — migrations, operations.
- `docs/prd/07-acceptance.md` — definition of done.

## Environments

**Confirmed:** Deploy targets are Vercel (app) and Supabase Cloud (data, auth,
storage). (`00-index.md` Stack)

**TBA [UNCONFIRMED]:** number and names of environments (production only vs
staging), Vercel project name, Supabase project region and URL. Owner: product
owner. Gate: first deploy.

## Deployment

**Confirmed** steps, in order:

1. Apply migrations: `npx supabase db push`. Never edit an applied migration;
   add a new one. (`06` Migrations, Operations)
2. Generate types: `npx supabase gen types typescript --linked > src/types/database.ts`.
3. Set environment variables on Vercel; `SUPABASE_SECRET_KEY` is server-only,
   never `NEXT_PUBLIC_`. (`00` Environment variables)
4. Build and deploy the app to Vercel.

**TBA [UNCONFIRMED]:** CI automation for these steps. None exists. Owner:
product owner. Gate: CI setup.

## Release gates

Phases are gates; a phase starts only when the previous output is approved.
(`00` Execution order)

- Phase A — Design approved.
- Phase B — Slicing definition of done met.
- Phase C — Backend applied and wired.
- Phase D — `07-acceptance.md` all sections passed; sign-off record filled.

## Validation

- `pnpm typecheck`, `pnpm lint`, `pnpm build` pass before release. (`00` Local
  commands)
- RLS verification checklist (`06` RLS verification checklist) run before Phase
  D sign-off with the anon key.

## Data ownership and authorization

- Single admin; all writes go through server actions under RLS. (`02`, `06`)
- `SUPABASE_SECRET_KEY` is server-only and never in the browser bundle. (`00`)

## Monitoring

**TBA [UNCONFIRMED]:** monitoring and alerting tooling. None specified in the
PRD. Owner: product owner. Gate: post-release operations.

## Recovery

- Backups: Supabase daily backups plus a weekly JSON export by the owner.
  (`06` Operations)
- Orphan storage sweep: monthly query comparing `task_attachments` /
  `task_changes` paths with `storage.objects`. (`06` Operations, Storage)
