# Rollback Guide

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/06-backend.md` — migrations, operations, export/import.
- `docs/prd/02-data-model.md` — import modes.

## Code rollback

**Confirmed:** redeploy a previous commit to Vercel.

**TBA [UNCONFIRMED]:** Vercel's automatic rollback / instant rollback settings.
Owner: product owner. Gate: first rollback.

## Migration rollback

**Confirmed:** never edit an applied migration. Roll forward with a corrective
migration instead. (`06` Operations "Migration safety")

## Data recovery

**Confirmed** options, in order:

1. JSON restore: import the latest export with `replace` from Settings (typing
   `IMPORT`). (`02` Export JSON, `03` Settings Data)
2. Supabase daily backup. (`06` Operations)

Note: `replace` wipes all data tables before reinserting parent-first, in a
single transaction; a validation failure rolls back everything. (`02` Export
JSON rules, `06` Import)

## Storage recovery

**Confirmed:** the orphan sweep compares `task_attachments` / `task_changes`
paths with `storage.objects` to find stray files. (`06` Storage details)

## TBA [UNCONFIRMED]

- Automated backup/restore procedures beyond Supabase defaults.
- Recovery time objective (RTO) and recovery point objective (RPO). None set.
