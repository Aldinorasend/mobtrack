# Feature: Search

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/03-ui-screens.md` §8 Search
- `docs/prd/05-slicing.md` Search
- `docs/prd/06-backend.md` `searchNodes`
- `docs/prd/07-acceptance.md` §10

## 1. Goal, scope, actors

- **Goal:** Find any node or log entry fast.
- **Scope:** search field, filters, grouped results, highlight.
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- Search field autofocused, 250ms debounce, query in `q`, clear button.
  (`03` §8)
- Filters: Level, Tab, Status, "Overdue only" switch; "Clear filters" appears
  only when a filter is active. (`03` §8)
- Results grouped by level: Tabs, Modules, Sub Modules, Tasks, Logs, with
  section counts. (`03` §8)
- Row: title with matched term marked, path in muted, status dot and deadline;
  logs show type, date, and a two-line snippet. (`03` §8)
- Cap 100 with "Showing first 100 results". (`03` §8)
- Query under 2 characters with no filter: hint, no network call; with an
  active filter, results load even with empty query. (`03` §8)
- Highlight escapes HTML before inserting `<mark>`. (`05` Search)
- `searchNodes`: `ilike` on containers, `tsvector` on tasks, `ilike` on log
  bodies with `length >= 3`. (`06` Queries)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. Type in the search field (or use the top-bar search). Results debounce.
2. Add filters; they combine in the URL.
3. Reload restores query and filters.

## 6. Access scope and data handling

- Single admin; reads via `searchNodes` under RLS. (`06` Queries)

## 7. Backend/API dependencies and missing contracts

- Query: `searchNodes(query, filters)` capped at 100. (`06` Queries)
- Missing: exact shape is `TBA [API CONTRACT REQUIRED]` — owner: backend
  engineer, gate: Phase C.

## 8. States

- **Hint:** query < 2 chars, no filter.
- **Empty match:** "No matches for <query>." plus "Clear filters" if active.
- **Error:** inline panel with Retry.

## 9. Acceptance criteria

Traceable to `07-acceptance.md` §10: AC-10.1–AC-10.8. Evidence: screenshot or
recorded result per check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact `searchNodes` shape | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
