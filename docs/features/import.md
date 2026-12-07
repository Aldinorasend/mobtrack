# Feature: Import (JSON restore)

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/02-data-model.md` Export JSON rules
- `docs/prd/03-ui-screens.md` §9 Settings Data
- `docs/prd/06-backend.md` Import, `import_dataset`
- `docs/prd/07-acceptance.md` §11

## 1. Goal, scope, actors

- **Goal:** Restore a JSON dump, replacing all data or merging into it.
- **Scope:** JSON import with replace/merge modes, validation, confirmation.
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- Modes: `replace` (wipe then insert parent-first) and `merge` (insert only
  rows whose id does not exist; skip and count conflicts). (`02` Export JSON)
- Import validates `format = 'mobtrack.export'` and `version = 1`; unknown
  version rejected. (`02` Export JSON, `06` Import)
- `import_dataset(p_payload jsonb, p_mode text)` runs in one transaction;
  returns `{ inserted, skipped }`. (`06` RPC)
- `replace` requires typing `IMPORT` in the UI. (`02`, `03` §9)
- File: max 25 MB, MIME `application/json`; referential integrity validated
  (every child id points to an existing parent in the payload). (`06` Import)
- After success, report counts and missing attachment files. (`06` Import)
- Import is available only from Settings. (`02`)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. Settings → Data → Import; pick a file and a mode.
2. `replace` requires typing `IMPORT`; `merge` skips existing ids.
3. A result panel reports inserted and skipped counts, plus missing files.

## 6. Access scope and data handling

- Single admin; RPC `security definer` checks `is_admin()`. (`06` RPC)

## 7. Backend/API dependencies and missing contracts

- Action: `importJson(file, mode)`. (`05` Actions)
- RPC: `import_dataset(p_payload jsonb, p_mode text) returns jsonb`. (`06` RPC)
- Missing: exact shapes are `TBA [API CONTRACT REQUIRED]` — owner: backend
  engineer, gate: Phase C.

## 8. States

- **Invalid file:** clear error, nothing written.
- **Replace without token:** blocked.
- **Mid-transaction failure:** nothing changed (single transaction).
- **Success:** result panel with counts.

## 9. Acceptance criteria

Traceable to `07-acceptance.md` §11: AC-11.4–AC-11.9. Evidence: screenshot or
recorded result per check.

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
