# Feature: Calendar

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/03-ui-screens.md` §7 Deadline calendar
- `docs/prd/06-backend.md` `getCalendarEntries`
- `docs/prd/07-acceptance.md` §9

## 1. Goal, scope, actors

- **Goal:** See deadlines across all levels (module, sub module, task) on a
  month grid or mobile agenda.
- **Scope:** month grid, agenda, filters, day popover, entry navigation.
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- Month grid, 7 columns, week starts Monday. (`03` §7)
- Toolbar 48px: previous, next, month label, "Today", "Filters". (`03` §7)
- Filters: tab, level (module/sub module/task), status (Done hidden by
  default), "Overdue only"; applied filters show as removable chips. (`03` §7)
- Day cell: date top-left, up to 3 entries; entry has a 3px status bar, level
  letter M/S/T, single-line title; overflow "+N more" opens a day popover.
  (`03` §7)
- Today cell: 1px accent border; out-of-month muted. (`03` §7)
- Mobile: agenda list grouped by date with sticky headers; filters open a
  full-height sheet. (`03` §7)
- `getCalendarEntries(from, to, filters)` is a union of module, sub module, and
  task deadlines; done excluded by default. (`06` Queries)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. Open `/calendar`; scan the month.
2. Filter by tab/level/status/overdue; chips appear below the toolbar.
3. Click an entry to open its owning screen; "+N more" lists a day's entries.

## 6. Access scope and data handling

- Single admin; reads via `getCalendarEntries` under RLS. (`06` Queries)

## 7. Backend/API dependencies and missing contracts

- Query: `getCalendarEntries(from, to, filters)` with level, id, title, status,
  path. (`06` Queries)
- Missing: exact shape is `TBA [API CONTRACT REQUIRED]` — owner: backend
  engineer, gate: Phase C.

## 8. States

- **Loading:** calendar cell skeletons.
- **Empty month:** grid stays; "Nothing due this month."
- **Error:** inline panel with Retry.

## 9. Acceptance criteria

Traceable to `07-acceptance.md` §9: AC-9.1–AC-9.8. Evidence: screenshot or
recorded result per check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact `getCalendarEntries` shape | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
