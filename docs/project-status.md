# Project Status

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/00-index.md` — phase gates (Design → Slicing → Backend → Verification).
- `docs/prd/` 01–08 — approved content.
- Repository inspection on 2026-12-07.

## State definitions

| State | Meaning |
|---|---|
| Documented | Written in an approved source (PRD or docs). |
| Implemented | Code exists in the repository. |
| Integrated | Units work together end to end. |
| Tested | Verification run and passed with recorded evidence. |
| Production-ready | Deployed and accepted against `07-acceptance.md`. |

## Current status (2026-12-07)

| Area | State | Evidence |
|---|---|---|
| Product rules | Documented | `docs/prd/01-product.md` |
| Data model & schema | Documented | `docs/prd/02-data-model.md` |
| UI screens & behavior | Documented | `docs/prd/03-ui-screens.md` |
| Design output (Figma, tokens) | Documented | `docs/design/` (design phase done) |
| Slicing plan | Documented | `docs/slicing-plan.md` |
| Backend (Supabase, RLS, storage) | Documented | `docs/prd/06-backend.md` |
| Acceptance criteria | Documented | `docs/prd/07-acceptance.md` |
| Application code | Not implemented | No `src/`, no `package.json` |
| Tests | Not implemented | No test files or runner |
| CI / checks | Not configured | No `.github/` workflows |
| Deploy | Not configured | No Vercel/Supabase project recorded |

Phase A (Design) is complete. Phases B (Slicing), C (Backend), and D
(Verification) have not started.

## Open decisions

| Decision | State | Owner | Blocks |
|---|---|---|---|
| Supabase project region | `TBA [UNCONFIRMED]` | Product owner | Phase C |
| `ADMIN_EMAIL` value | `TBA [UNCONFIRMED]` | Product owner | Phase C seed |
| Vercel project / deploy URL | `TBA [UNCONFIRMED]` | Product owner | Phase D |
| Owner name for doc metadata | `TBA [UNCONFIRMED]` | Product owner | Doc hygiene |
| Exact RPC return shapes not yet specified | `TBA [API CONTRACT REQUIRED]` | Backend engineer | Phase C |
