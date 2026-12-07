# Feature: Task detail (description)

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/03-ui-screens.md` §6 Task detail
- `docs/prd/05-slicing.md` Forms, Component mapping
- `docs/prd/07-acceptance.md` §2, §4

## 1. Goal, scope, actors

- **Goal:** Read and edit one task's description and metadata in context.
- **Scope:** header, description edit, metadata rail. Logs, attachments, and
  before/after are separate specs (`logs.md`, `attachments.md`,
  `before-after.md`).
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- Breadcrumb to the sub module; title is an editable `h1` (24px). (`03` §6)
- Status control (dot + label button opening a menu) and overflow menu with
  "Delete task" in the header. (`03` §6)
- Below the title: muted mono line with created and updated timestamps.
  (`03` §6)
- Description read mode with an Edit action; edit opens a TipTap rich text
  editor with Save and Cancel, line breaks preserved; empty shows
  "Add a description". (`03` §6)
- Metadata rail (desktop 280px): definition list — Status (menu), Started,
  Deadline, Finished (with `auto` note), Created, Updated, then Parent links
  (Tab, Module, Sub Module) with status dots. Delete lives in the header
  overflow, not the rail. (`03` §6)
- Mobile: single column; rail becomes a collapsible summary under the title.
  (`03` §6)
- Not found: "Task not found" panel with a link back to the sub module.
  (`03` §6)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. Open a task → `/tasks/[taskId]`; see header, description, then sections.
2. Click Edit on description → TipTap editor; Save/Cancel; line breaks kept.
3. Change status via the header status control.
4. Edit Finished in the metadata rail; it still requires Done status.
5. Delete the task from the header overflow after confirmation.

## 6. Access scope and data handling

- Single admin; reads via `getTaskDetail`; writes via server actions under RLS.
  (`06` Queries, Actions)

## 7. Backend/API dependencies and missing contracts

- Query: `getTaskDetail(taskId)` — task row, breadcrumb, logs, attachments,
  change record. (`06` Queries)
- Actions: `updateTask` (description, title, status, dates). (`05` Actions)
- Missing: exact shapes are `TBA [API CONTRACT REQUIRED]` — owner: backend
  engineer, gate: Phase C.

## 8. States

- **Loading:** title, description block, timeline rows, metadata rail
  skeleton.
- **Empty description:** low-emphasis "Add a description".
- **Error:** inline panel with Retry.
- **Not found:** "Task not found" with a link back.

## 9. Acceptance criteria

Traceable to `07-acceptance.md`: AC-2.9 (delete from header), AC-4.6 (edit
finished timestamp). Description editing is covered by the Phase B slicing
definition of done (no invented rules; TipTap rich text renders). Evidence:
screenshot or recorded result per check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact query/action shapes | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
