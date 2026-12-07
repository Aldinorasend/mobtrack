# Feature: Tasks

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` Scope of v1, Glossary
- `docs/prd/02-data-model.md` Tables, Enums, Triggers, RLS, Validation
- `docs/prd/03-ui-screens.md` §5, §6
- `docs/prd/06-backend.md` Server actions, RPC
- `docs/prd/07-acceptance.md` §2, §3, §4

## 1. Goal, scope, actors

- **Goal:** Represent one concrete unit of work under a Sub Module, carrying
  status, dates, completion, logs, and attachments.
- **Scope:** create, rename, describe, set status and dates, move, delete. The
  board/list rendering is `kanban.md`; detail content is `task-detail.md`;
  rollup is `derived-status.md`.
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- A Task exists only under a Sub Module; it is the leaf that carries logs and
  files. (`01-product.md` Glossary, `02` Entity relationship)
- `title` trimmed 1..160; `description` max 5000; `status` is
  `node_status` (backlog, todo, in_progress, review, blocked, done), default
  `backlog`. (`02` Tables, Enums)
- `start_date` / `due_date` optional with `due_date >= start_date`; `completed_at`
  only when `status = 'done'`. (`02` Tables constraints)
- `completed_at` is set automatically on transition to `done` and cleared when
  leaving `done`, unless set explicitly in the same update. (`02` Triggers)
- `position` is scoped to the parent sub module. (`02` Rules)
- RLS `admin_all` gated by `is_admin()`. (`02` Auth and RLS)
- Task cannot be created at tab or module level; the API rejects a
  `sub_module_id` that is a module. (`07` AC-2.6)
- Delete cascades logs and attachments; storage files removed first. (`06`
  Delete with files)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. From a sub module, click "New task" (or a column's add button). It appears
   in board and list.
2. Set status via the status menu, a drag, or the card menu; dropping into Done
   sets `completed_at`, dropping out clears it.
3. Set dates; the DB rejects `due_date` before `start_date`.
4. Delete a task → confirm dialog; logs and files are removed.

## 6. Access scope and data handling

- Single admin; `is_admin()` gate; RLS on `tasks`. (`02` Auth and RLS)
- Delete removes descendant rows by cascade and storage files first. (`06`
  Delete with files)

## 7. Backend/API dependencies and missing contracts

- Actions: `createTask`, `updateTask`, `deleteTask`, `moveTask` (`moveTask`
  sets status and position). (`05` Actions)
- RPC: `move_task(p_task_id, p_status, p_position)` — locks the sub module's
  rows, shifts siblings, inserts at the target position. (`06` RPC)
- Missing: exact action/RPC shapes are `TBA [API CONTRACT REQUIRED]` — owner:
  backend engineer, gate: Phase C.

## 8. States

- **Loading:** card/row skeleton.
- **Empty:** "No tasks yet." with "New task".
- **Error:** inline panel with Retry.
- **Create/edit:** dialog; field errors inline.
- **Status change:** optimistic; failure reverts with a toast.
- **Delete:** destructive confirm with cascade counts.

## 9. Acceptance criteria

Traceable to `07-acceptance.md`: AC-2.5, AC-2.6, AC-2.7, AC-2.9, AC-2.13,
AC-2.14, AC-2.15, AC-2.16, AC-2.17; AC-4.3, AC-4.4, AC-4.5, AC-4.6, AC-4.7,
AC-4.8, AC-4.9, AC-4.10 (status, dates, completion, overdue). Evidence:
screenshot or recorded result per check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact action/RPC shapes | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
