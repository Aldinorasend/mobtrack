# Feature: Sub Modules

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` Scope of v1, Glossary
- `docs/prd/02-data-model.md` Tables, Rules, RLS, Validation
- `docs/prd/03-ui-screens.md` §4 Module detail, §5 Sub Module detail
- `docs/prd/06-backend.md` Server actions
- `docs/prd/07-acceptance.md` §2, §3, §4

## 1. Goal, scope, actors

- **Goal:** Group tasks inside a Module with start and due dates, and open one
  to work on its tasks.
- **Scope:** create, rename, describe, set dates, move to another module,
  delete. The Board/List views of a sub module are covered by `kanban.md`.
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- A Sub Module is a smaller unit inside a Module with a start and due date and
  no status column (status is derived). (`01-product.md` Glossary, `02` Rules)
- `title` trimmed 1..120; `description` max 5000, nullable; `start_date` /
  `due_date` optional with `due_date >= start_date`. (`02` Tables, Validation)
- `position` is scoped to the parent module. (`02` Rules)
- Move to another module is supported (`moveSubModule`); child tasks move with
  it and both parents' counts update. (`05` Actions, `07` AC-2.8)
- RLS `admin_all` gated by `is_admin()`. (`02` Auth and RLS)
- Delete cascades tasks, logs, and files with a confirm dialog showing counts.
  (`03` Destructive actions, `06` Delete with files)
- Sub Module detail header: breadcrumb with all ancestors, inline rename,
  derived status with info icon, progress, Started, Deadline, overdue count,
  primary "New task", overflow "Edit details" / "Delete". (`03` §5)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD. The view switch, board, and list live in `kanban.md`.

## 5. User journeys and business rules

1. From a module, click "New sub module"; set title, description, dates.
2. It appears in the module's sub module list.
3. Open it → the sub module screen; add tasks or switch Board/List.
4. Move a sub module to another module via the overflow; its tasks follow.
5. Delete a sub module → confirm dialog lists the full cascade.

## 6. Access scope and data handling

- Single admin; `is_admin()` gate; RLS on `sub_modules`. (`02` Auth and RLS)
- Delete removes descendant rows by cascade and storage files first. (`06`
  Delete with files)

## 7. Backend/API dependencies and missing contracts

- Actions: `createSubModule`, `updateSubModule`, `deleteSubModule`,
  `moveSubModule`. (`05` Actions)
- Query: `getSubModuleDetail(subModuleId)` — sub module row, breadcrumb, tasks
  ordered by status then position with attachment and log counts. (`06`
  Queries; task ordering feeds `kanban.md`)
- Missing: exact action/query shapes are `TBA [API CONTRACT REQUIRED]` —
  owner: backend engineer, gate: Phase C.

## 8. States

- **Loading:** list skeleton.
- **Empty:** "No sub modules yet." with "New sub module".
- **Error:** inline panel with Retry.
- **Create/edit:** dialog with date fields; field error on invalid dates.
- **Delete:** destructive confirm with cascade counts.

## 9. Acceptance criteria

Traceable to `07-acceptance.md`: AC-2.4, AC-2.8, AC-2.10, AC-2.15, AC-2.16,
AC-2.17 (CRUD/move/delete/validation); AC-3.x (derived status); AC-4.2 (dates
optional). Board/list checks are in `kanban.md`. Evidence: screenshot or
recorded result per check.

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
