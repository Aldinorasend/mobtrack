# Feature: Modules

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` Scope of v1, Glossary
- `docs/prd/02-data-model.md` Tables, Rules, RLS, Validation
- `docs/prd/03-ui-screens.md` §4 Module detail
- `docs/prd/06-backend.md` Server actions
- `docs/prd/07-acceptance.md` §2, §3, §4

## 1. Goal, scope, actors

- **Goal:** Group related work inside a Tab with start and due dates, and open
  one to reach its sub modules.
- **Scope:** create, rename, describe, set dates, move to another tab, delete.
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- A Module groups work inside a Tab; it has a start and due date and no status
  column (status is derived). (`01-product.md` Glossary, `02` Rules)
- `title` trimmed 1..120; `description` max 5000, nullable; `start_date` /
  `due_date` optional with `due_date >= start_date` enforced by check.
  (`02` Tables, Validation)
- `position` is scoped to the parent tab. (`02` Rules)
- RLS `admin_all` gated by `is_admin()`. (`02` Auth and RLS)
- Move to another tab is supported (`moveModule`). (`05` Actions, `03` §4)
- Delete cascades descendants and files with a confirm dialog showing counts.
  (`03` Destructive actions, `06` Delete with files)
- Module detail shows derived status, progress, Started, Deadline, task count,
  a status-counts line, and the "Latest child due ... after this module
  deadline" hint when a child deadline exceeds the module deadline. (`03` §4)
- A module with an overdue task shows its deadline cell in destructive text.
  (`03` §3)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. From a tab, click "New module"; set title, description, and optional dates.
2. It appears in the tab's module list with dates.
3. Open the module → `/tabs/[tabId]/modules/[moduleId]`: sub module list,
   inline rename, "New sub module", overflow "Move to another tab" / "Delete".
4. If the latest child due date is after the module deadline, a muted hint line
   appears (display only, no write). (`02` Parent deadline hint)
5. Delete a module → confirm dialog lists the full cascade.

## 6. Access scope and data handling

- Single admin; `is_admin()` gate; RLS on `modules`. (`02` Auth and RLS)
- Delete removes descendant rows by cascade and storage files first. (`06`
  Delete with files)

## 7. Backend/API dependencies and missing contracts

- Actions: `createModule`, `updateModule`, `deleteModule`, `moveModule`.
  (`05` Actions)
- Query: `getModuleDetail(moduleId)` — module row, sub module summaries, parent
  tab, `childLatestDue`, status counts, breadcrumb. (`06` Queries)
- Missing: exact action/query shapes are `TBA [API CONTRACT REQUIRED]` —
  owner: backend engineer, gate: Phase C.

## 8. States

- **Loading:** list skeleton.
- **Empty:** "No sub modules yet." with "New sub module".
- **Error:** inline panel with Retry.
- **Create/edit:** dialog with date fields; field error on invalid dates.
- **Delete:** destructive confirm with cascade counts.
- **Date warning:** muted "Latest child due ..." hint (not a banner).

## 9. Acceptance criteria

Traceable to `07-acceptance.md`: AC-2.3, AC-2.4, AC-2.11, AC-2.15, AC-2.16,
AC-2.17 (CRUD/move/delete/validation); AC-3.x (derived status); AC-4.2 (dates
optional), AC-4.11 (deadline hint). Evidence: screenshot or recorded result per
check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact action/query shapes | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
