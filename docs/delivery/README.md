# Delivery

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Purpose

Release, deployment, rollback, and incident handling. Grounded in the PRD; any
choice the PRD leaves open is marked TBA, not invented.

## Sources

- `docs/prd/00-index.md` — stack, deploy, local commands, phase gates.
- `docs/prd/06-backend.md` — migrations, operations, RLS checklist.
- `docs/prd/07-acceptance.md` — definition of done and sign-off.

## Documents

| File | Purpose |
|---|---|
| `release-process.md` | Release and deployment flow. |
| `release-checklist.md` | Per-release checks. |
| `rollback-guide.md` | Code, migration, and data recovery. |
| `incident-report-template.md` | Incident record template. |

## Owner

TBA (project owner).

## Review gate

Confirmed claims trace to the PRD. Environments, CI, monitoring, and deploy
URLs are `TBA [UNCONFIRMED]` until the owner configures them.
