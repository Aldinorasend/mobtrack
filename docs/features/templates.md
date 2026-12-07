# Feature: Starter templates

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` Default content, Scope
- `docs/prd/03-ui-screens.md` Starter template picker
- `docs/prd/06-backend.md` `apply_template`
- `docs/prd/07-acceptance.md` §12

## 1. Goal, scope, actors

- **Goal:** Scaffold a new tab with a known module/sub-module structure in one
  transaction.
- **Scope:** starter templates, apply from entry points, read-only preview.
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- Default template "Mobile App": 1 tab, 5 modules, 15 sub modules, zero tasks.
  (`01` Default content, `06` `apply_template`)
- `apply_template(p_template, p_title)` inserts tab + modules + sub modules in
  one transaction; raises on unknown template; no tasks created. (`06` RPC)
- Entry points: "New tab" dialog (checkbox "Start from template"), tab detail
  empty state, and Settings. (`03` Starter template picker)
- Preview is a read-only tree of modules and sub modules. (`03` Starter
  template picker)
- The seed uses the same insert path as the template, exercising it on first
  run. (`01` Default content)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. From an entry point, open the template picker; preview the tree.
2. Enter a tab title and apply; the tab and children appear.
3. Applying twice creates two independent tabs.

## 6. Access scope and data handling

- Single admin; RPC is `security definer`, checks `is_admin()`, grant to
  `authenticated` only. (`06` RPC)

## 7. Backend/API dependencies and missing contracts

- RPC: `apply_template(p_template text, p_title text) returns uuid`. (`06` RPC)
- Missing: exact shape is `TBA [API CONTRACT REQUIRED]` — owner: backend
  engineer, gate: Phase C.

## 8. States

- **Apply:** single transaction; failure leaves no partial tab.
- **Preview:** read-only tree, non-interactive.

## 9. Acceptance criteria

Traceable to `07-acceptance.md` §12: AC-12.1–AC-12.5. Evidence: screenshot or
recorded result per check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact `apply_template` shape | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
