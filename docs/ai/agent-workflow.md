# Agent Workflow

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `AGENTS.md` (root)
- `docs/AGENTS.md`
- `docs/documentation-plan.md`

## Entry

1. Read `docs/README.md`, then `docs/prd/00-index.md`.
2. Identify the task type: documentation, code, or both.

## Classification

Every claim is one of:

- **Observed** — read from the repository.
- **Confirmed** — stated in an approved source (the PRD).
- **Proposed** — an implementation choice not yet approved.
- **TBA** — missing. Name the role and the gate it blocks:
  - `TBA [UNCONFIRMED]` — missing decision.
  - `TBA [API CONTRACT REQUIRED]` — missing backend contract.

## Workflow

1. Work in reviewable batches. Stop after each folder for review.
2. Trace Confirmed claims to PRD sections. Do not invent product rules,
   permissions, fields, statuses, or infrastructure.
3. Record conflicts between sources; do not silently pick one.
4. Append one audit entry per logical task under `docs/audit/entries/YYYY/MM/`.
   Entries are append-only.
5. Never claim a check passed unless it ran. Mark unrun checks.

## Verification

The repository has no `package.json` yet, so no build/lint/typecheck runs.
Verification is manual: link resolution and traceability. Record exact outcomes
in the audit entry.
