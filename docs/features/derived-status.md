# Feature: Derived status and progress (rollup)

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` G4, Principles, Glossary
- `docs/prd/02-data-model.md` Rollup, Summaries view
- `docs/prd/03-ui-screens.md` Status presentation, Progress
- `docs/prd/07-acceptance.md` §3

## 1. Goal, scope, actors

- **Goal:** Make parent status and progress trustworthy by computing them from
  children, never typed.
- **Scope:** derived status (rollup) and progress for Tab, Module, Sub Module.
- **Actors:** the single owner (super admin). Status is read-only for parents.

## 2. Confirmed requirements

- Parent status is computed, read-only, with one info icon and tooltip
  "Computed from child items". (`01` Principles, `03` Status presentation)
- Rollup precedence over direct children (`02` Rollup):
  1. any `blocked` → `blocked`
  2. else any `review` → `review`
  3. else all `done` → `done`
  4. else any `in_progress` or any `done` → `in_progress`
  5. else any `todo` → `todo`
  6. else all `backlog` → `backlog`
  7. no children → `backlog`
- `rollup_status` is an immutable SQL function reused at each hop; it is
  associative for the precedence above. (`02` Rollup)
- Progress counts tasks only: bar plus `7/12 tasks` and percent. Parents with
  no tasks show "No tasks yet" and no bar. (`03` Progress)
- Summary views (`v_sub_module_summary`, `v_module_summary`, `v_tab_summary`)
  expose status, `total_tasks`, `done_tasks`, `overdue_tasks`, `progress_pct`.
  (`02` Summaries view)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. Change a task's status (board, list, or menu).
2. The parent sub module, module, and tab status update from children; no
   manual step.
3. Overdue counts derive from children whose `due_date` is past and status is
   not done.

## 6. Access scope and data handling

- Single admin; derived fields come from summary views, not recomputed in the
  browser. (`02` Summaries view, `05` Query functions)

## 7. Backend/API dependencies and missing contracts

- Views `v_sub_module_summary`, `v_module_summary`, `v_tab_summary`;
  `rollup_status` function. (`02` Rollup)
- Queries return derived fields from the views. (`05` Query functions)
- Missing: exact view/query shapes are `TBA [API CONTRACT REQUIRED]` — owner:
  backend engineer, gate: Phase C.

## 8. States

- **No tasks:** "No tasks yet", no bar, status `backlog`.
- **Partial:** progress bar + `done/total` + percent.
- **Done:** 100%.
- **Blocked:** `blocked` status, shown with the derived info icon.

## 9. Acceptance criteria

Traceable to `07-acceptance.md` §3: AC-3.1–AC-3.13. Evidence: screenshot or
recorded result per check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact view/query shapes | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
