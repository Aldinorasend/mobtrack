# Feature: Today dashboard

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/03-ui-screens.md` §2 Today
- `docs/prd/06-backend.md` `getTodaySummary`
- `docs/prd/07-acceptance.md` §8

## 1. Goal, scope, actors

- **Goal:** Decide what to do next in one scan.
- **Scope:** metric strip, needs-attention groups, in-progress list, right
  column (by tab, recently finished, latest knowledge), empty onboarding.
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- Metric strip: one bordered container, four cells (Active, Overdue, Due this
  week, Done this week), each linking to a filtered `/search`. (`03` §2)
- Needs attention: grouped Overdue, Blocked, Due this week; empty groups
  omitted; max 5 rows per group with "View all N". (`03` §2)
- In progress: tasks in `in_progress` or `review`, max 5. (`03` §2)
- Right column: By tab (name, status dot, progress bar, done/total), Recently
  finished (last 5), Latest knowledge (last 3). (`03` §2)
- Empty account: one panel "Start with a tab. Modules and tasks live inside
  it." with "Create tab" and "Use Mobile App template". (`03` §2)
- Mobile: metric strip 2×2; right column stacks below. (`03` §2)
- Overdue and due-soon counts count tasks only. (`06` `getTodaySummary`)
- "This week" is Monday to Sunday local time. (`07` AC-8.8)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. Open `/`; scan the metric strip, then needs attention.
2. Change a task's status inline; it updates optimistically.
3. Read By tab progress and Latest knowledge.

## 6. Access scope and data handling

- Single admin; reads via `getTodaySummary` only. (`06` Queries)

## 7. Backend/API dependencies and missing contracts

- Query: `getTodaySummary()` — today, dueToday, activeTasks, overdueTasks,
  dueThisWeek, completedThisWeek, overdueList, blockedList, dueThisWeekList,
  inProgressList, progressByTab, recentlyFinished, latestKnowledge. (`06`
  Queries)
- Missing: exact shape is `TBA [API CONTRACT REQUIRED]` — owner: backend
  engineer, gate: Phase C.

## 8. States

- **Loading:** metric strip + three row + three right-column skeletons.
- **Empty account:** onboarding panel, no zeros-only grid.
- **Error:** inline panel with Retry.

## 9. Acceptance criteria

Traceable to `07-acceptance.md` §8: AC-8.1–AC-8.8. Evidence: screenshot or
recorded result per check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact `getTodaySummary` shape | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
