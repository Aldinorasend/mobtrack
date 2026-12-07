# MobTrack — Documentation

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Purpose

Central documentation for MobTrack: product rules, feature specifications,
backend and API contracts, engineering standards, delivery process, decisions,
and the change audit. This folder links to, not duplicates, the approved PRD.

## Sources

- `docs/prd/00-index.md` — approved product documentation (authoritative).
- `docs/design/` — approved design output.
- This README and the files under `docs/` — the documentation system.

## Layout

| Path | Purpose |
|---|---|
| `prd/` | Approved product, data model, screens, slicing, backend, acceptance. |
| `design/` | Approved design artifacts (tokens, route reference, Figma spec). |
| `product/` | Product context, journeys, roles, glossary (distilled, links to PRD). |
| `features/` | One specification per feature. |
| `backend/` | Data and server responsibilities. |
| `api/` | Approved API/RPC contracts and templates. |
| `engineering/` | Code conventions, testing, security, observability, quality gates. |
| `delivery/` | Release process, checklists, rollback, incidents. |
| `decisions/` | Architecture decision records. |
| `ai/` | Agent workflow and prompts. |
| `audit/` | Change audit entries. |
| `archive/` | Deprecated or superseded documents. |

## Key documents

- `documentation-plan.md` — folder order, deliverables, evidence required, review gates.
- `project-status.md` — what is documented vs implemented vs shipped.
- `architecture.md` — boundaries and approved decisions.

## Status legend

`Draft`, `In review`, `Active`, `Deprecated`, `Template`. Creating a document
does not make its requirements approved.
