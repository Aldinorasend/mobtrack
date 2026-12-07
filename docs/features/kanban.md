# Feature: Kanban board and list view

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/03-ui-screens.md` §5 Sub Module detail
- `docs/prd/05-slicing.md` Kanban behavior
- `docs/prd/06-backend.md` RPC `move_task`
- `docs/prd/07-acceptance.md` §7

## 1. Goal, scope, actors

- **Goal:** Move tasks across status columns and reorder them, with a list
  view as an equivalent alternative.
- **Scope:** board, list, view switch, sort, drag and drop, keyboard moves.
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- Six columns in order: Backlog, Todo, In Progress, Review, Blocked, Done.
  (`03` §5)
- Drag a card across columns; dropping into Done sets `completed_at`, dropping
  out clears it. (`05` Kanban behavior, `02` Trigger)
- `Backlog` and `Done` collapse to a 44px vertical rail. (`03` §5)
- Card menu: Open, Edit, Move to status, Move up, Move down, Delete. Keyboard
  move is mandatory. (`03` §5, `05` Kanban behavior)
- List view columns: Task, Status, Deadline, Finished, Logs, Files; default
  sort deadline ascending; footer "+ Add task". (`03` §5)
- View switch Board/List hidden below 768; below 768 the screen is list-only
  and the board is not rendered. (`03` §5, `05` Kanban behavior)
- Sort (Manual, Deadline, Status, Updated) and view live in the URL. (`03` §5)
- Drag uses `useOptimistic`; on failure the card returns and a toast explains.
  (`05` Rendering strategy)
- Column empty state is a droppable "No tasks" zone. (`05` Kanban behavior)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. Open a sub module on desktop → board with six columns.
2. Drag a card to another column; it moves optimistically and persists.
3. Drop into Done → finished timestamp set; drop out → cleared.
4. Use the card menu "Move to status" as the keyboard/pointer alternative.
5. Switch to List for the table view; state is kept in the URL.

## 6. Access scope and data handling

- Single admin; reads via `getSubModuleDetail`; writes via `moveTask` / RPC
  `move_task` under RLS. (`06` Queries, RPC)

## 7. Backend/API dependencies and missing contracts

- RPC: `move_task(p_task_id, p_status, p_position)` — rejects positions outside
  `0..count`. (`06` RPC)
- Action: `moveTask` sets status and position. (`05` Actions)
- Missing: exact shapes are `TBA [API CONTRACT REQUIRED]` — owner: backend
  engineer, gate: Phase C.

## 8. States

- **Loading:** board skeleton (6 columns × 3 cards).
- **Empty column:** dashed "No tasks" droppable zone.
- **Empty sub module:** "No tasks yet." with "New task".
- **Dragging:** card lifts; drop hint is a 2px accent line.
- **Drop failure:** card returns to origin and a toast names the failure.
- **Mobile:** board hidden; list-only with card rows.

## 9. Acceptance criteria

Traceable to `07-acceptance.md` §7: AC-7.1–AC-7.12. Evidence: screenshot or
recorded result per check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact `move_task`/`moveTask` shapes | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
