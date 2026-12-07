# Feature: Export (Markdown + JSON)

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/02-data-model.md` Export JSON, Export Markdown
- `docs/prd/03-ui-screens.md` §9 Settings Data
- `docs/prd/06-backend.md` Export
- `docs/prd/07-acceptance.md` §11

## 1. Goal, scope, actors

- **Goal:** Make data portable — one Markdown file per tab and one JSON dump.
- **Scope:** Markdown zip export, JSON export, from Settings.
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- JSON: one file `mobtrack-export-YYYY-MM-DD.json` with envelope `format`,
  `version`, `exported_at`, and seven data arrays (including `task_changes`).
  (`02` Export JSON)
- Markdown: one file per tab in `mobtrack-markdown-YYYY-MM-DD/`, slugified
  file name, following the documented template; empty sections omitted; order
  follows `position`. (`02` Export Markdown)
- `exportMarkdown` zips the files (add `jszip`) and returns a 10-minute signed
  URL; `exportJson` wraps the seven tables and returns a signed URL. (`06`
  Export)
- Both are disabled while another export runs for the same user. (`06` Export)
- UI: "Download Markdown (.zip)" and "Download JSON" with progress text while
  generating. (`03` §9)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. Settings → Data → Export. Download Markdown or JSON.
2. Markdown preserves tree, dates, logs, attachment names; JSON preserves ids
   and all seven arrays.

## 6. Access scope and data handling

- Single admin; reads all seven tables with the user client (RLS applies).
  (`06` Export)

## 7. Backend/API dependencies and missing contracts

- Actions: `exportMarkdown`, `exportJson`. (`05` Actions)
- Missing: exact shapes are `TBA [API CONTRACT REQUIRED]` — owner: backend
  engineer, gate: Phase C.

## 8. States

- **Generating:** buttons disabled with progress text.
- **Empty export:** valid file with empty arrays, not an error.
- **Failure:** inline panel with Retry, no silent failure.

## 9. Acceptance criteria

Traceable to `07-acceptance.md` §11: AC-11.1, AC-11.2, AC-11.3, AC-11.10,
AC-11.11. Evidence: screenshot or recorded result per check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact action shapes | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
