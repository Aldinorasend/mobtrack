# MobTrack — Agent Instructions

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

Single-user project management web app for a solo mobile developer. This
repository currently contains the approved product design and the documentation
system. No application code exists yet.

## Entry point

Read `docs/README.md` first, then `docs/prd/00-index.md`.

## Source of truth

- `docs/prd/` — approved product, data model, screens, slicing, backend,
  acceptance, and design system. Authoritative for business rules and schema.
- `docs/design/` — approved design output (tokens, route reference, Figma spec).
- `docs/` — the documentation system (status, architecture, features, api,
  engineering, delivery, decisions, audit).

## Rules for every agent

1. Do not invent product rules, permissions, API fields, status values,
   infrastructure, security guarantees, or release evidence.
2. Classify every claim as one of:
   - **Observed** — read directly from the repository.
   - **Confirmed** — stated in an approved source (the PRD).
   - **Proposed** — an implementation choice not yet approved.
   - **TBA** — a missing decision or contract. Always name the responsible role
     and the gate it blocks.
3. Never mark a check as passed unless it actually ran. Record unrun checks
   explicitly.
4. Every task that changes repository content gets an audit entry under
   `docs/audit/entries/YYYY/MM/`.
5. Preserve existing documents and unrelated changes. Record conflicts between
   sources instead of silently choosing one.
6. `docs/prd/02-data-model.md` is the single source of truth for schema. Do not
   invent fields, tables, or enums beyond it.

## Workflow

Follow `docs/documentation-plan.md`. Work in reviewable batches; stop after each
folder for review.
