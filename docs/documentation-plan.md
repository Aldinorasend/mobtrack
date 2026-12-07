# Documentation Plan

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/00-index.md` — reading order and phase gates.
- `docs/prd/` 01–08 — approved product and engineering content.
- This file — the build order and review boundaries for the documentation system.

## Objective

Produce a complete, maintainable documentation system that records the approved
product and engineering decisions, distinguishes observed from proposed from
missing information, and leaves an append-only change audit.

## Folder order and review boundaries

Work in reviewable batches. Stop after each batch for review; continue only on
approval.

| # | Batch | Deliverables | Review gate |
|---|---|---|---|
| 0 | Setup | Root `AGENTS.md`, `docs/README.md`, `docs/AGENTS.md`, this plan, `project-status.md`, `architecture.md`, templates, audit policy, first audit entry | Structure and classification rules agreed |
| 1 | `product/` | README, `product-context.md`, `user-journeys.md`, `roles-and-permissions.md`, `glossary.md` | Distillation matches PRD, no invented rules |
| 2 | `features/` | README, `_template.md`, one spec per feature (see list below), created one at a time | Each spec's requirements trace to PRD |
| 3 | `backend/` | README, data and server responsibilities | **Deferred** — after the BE contract exists |
| 4 | `api/` | README, `_contract-template.md`, contract indexes for RPC/actions/queries | **Deferred** — after the BE contract exists |
| 5 | `engineering/` | README, code conventions, testing, security, observability, quality gates | No invented tooling; TBA where unset |
| 6 | `delivery/` | README, release process, checklist, rollback, incident template | No invented environments or gates |
| 7 | `decisions/` | README, `ADR-0000-template.md`, ADRs for approved decisions | ADRs reference PRD decisions |
| 8 | `ai/` | README, `agent-workflow.md`, `prompts/` | Workflow matches the rules in `AGENTS.md` |

`audit/` policy ships in the setup batch; one entry is appended per batch.
`archive/` README is added when the first document is deprecated.

`backend/` and `api/` are deferred per the owner (2026-12-07): the backend
contract is written after Phase B/C (slicing + backend), not before.

## Evidence required

- **Observed** claims: exact file path (and line where useful).
- **Confirmed** claims: PRD file and section.
- **Proposed** claims: explicitly labeled, with owner and pending approval.
- **TBA** claims: named role and blocked gate, using `TBA [UNCONFIRMED]` or
  `TBA [API CONTRACT REQUIRED]`.

## Planned feature specs (`features/`)

Derived from `01-product.md` scope and `05-slicing.md` routes. One spec each:

1. Authentication
2. Tabs
3. Modules
4. Sub Modules
5. Tasks
6. Kanban board and list view
7. Task detail (description)
8. Log entries
9. Attachments
10. Derived status and progress (rollup)
11. Today dashboard
12. Calendar
13. Search
14. Starter templates
15. Export (Markdown + JSON)
16. Import (JSON restore)

Each spec follows `features/_template.md`. Do not generate all specs in one
pass; create and review them one at a time.

## Verification

The repository has no `package.json` yet, so no build/lint/typecheck runs.
Verification for documentation batches is manual: link resolution against the
files present, and traceability of Confirmed claims to PRD sections. Record
exact outcomes in the batch's audit entry. Do not claim a check passed unless it
ran.
