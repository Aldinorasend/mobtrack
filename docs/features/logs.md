# Feature: Log entries

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` Scope of v1, Glossary
- `docs/prd/02-data-model.md` Tables, Enums, Validation
- `docs/prd/03-ui-screens.md` §6 Logs
- `docs/prd/06-backend.md` Server actions
- `docs/prd/07-acceptance.md` §5

## 1. Goal, scope, actors

- **Goal:** Keep a dated history of obstacles, challenges, knowledge, and notes
  per task.
- **Scope:** create, edit, delete, and filter log entries on a task.
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- Four log types: `obstacle`, `challenge`, `knowledge`, `notes`. (`02` Enums)
- Body is TipTap rich text, trimmed 1..10000 chars. (`02` Validation, rich text
  decision 2026-12-07)
- Logs exist only on tasks. (`01` Glossary, `07` AC-5.10)
- One chronological timeline, newest first, with a type filter (All + 4 types,
  counts). Never four tabs. (`03` §6)
- Composer: type select (default Notes), TipTap rich text editor, "Add entry";
  `Cmd/Ctrl + Enter` submits; focus moves to the new entry. (`03` §6)
- Entry: type label with dot, timestamp `29 Jan 2026, 14:20` in mono, body with
  preserved line breaks, edit/delete on hover/focus (always-visible menu on
  tablet/mobile). (`03` §6)
- RLS `admin_all` gated by `is_admin()`. (`02` Auth and RLS)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. Open a task → Logs section. Add an entry: pick type, type body, submit with
   `Cmd/Ctrl + Enter`.
2. Entries render newest first; the new entry receives focus.
3. Filter by type; counts update and the filter survives reload.
4. Edit or delete an entry; delete confirms.

## 6. Access scope and data handling

- Single admin; `is_admin()` gate; RLS on `task_logs`. (`02` Auth and RLS)
- Deleting a task cascades its logs. (`02` Entity relationship)

## 7. Backend/API dependencies and missing contracts

- Actions: `createLogEntry`, `updateLogEntry`, `deleteLogEntry`. (`05` Actions)
- Query: `getTaskDetail` returns logs grouped newest first. (`06` Queries)
- Missing: exact shapes are `TBA [API CONTRACT REQUIRED]` — owner: backend
  engineer, gate: Phase C.

## 8. States

- **Empty (no logs):** low-emphasis composer ready for the first entry.
- **Empty filter:** "No entries of this type yet."
- **Loading:** timeline skeleton.
- **Submitting:** composer shows submitting state.
- **Error:** inline error; failed submit keeps the text.

## 9. Acceptance criteria

Traceable to `07-acceptance.md` §5: AC-5.1–AC-5.15. Evidence: screenshot or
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
