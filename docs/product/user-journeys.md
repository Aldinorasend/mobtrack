# User Journeys

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/03-ui-screens.md` — screens and navigation.
- `docs/prd/07-acceptance.md` Manual regression script — step-by-step journey.
- `docs/prd/01-product.md` — default content and terminology.

## Note on classification

Journeys here are **Confirmed**: they are synthesized from the PRD screen specs
and the manual regression script, not new product rules. Where a step depends on
an open decision, it is marked TBA rather than assumed.

## J1 — First sign-in and empty account

1. Open any route signed out → redirect to `/login?next=...`. (`03` Route map)
2. Enter email + password; wrong password shows one generic error, no field
   hint. (`03` Sign in)
3. Sign in → land on `next` or `/`. Today shows the empty-account panel:
   "Start with a tab." with "Create tab" and "Use Mobile App template".
   (`03` Today empty account)

## J2 — Build the hierarchy

1. Create a tab (or apply the "Mobile App" template — one tab, five modules,
   fifteen sub modules, zero tasks). (`01` Default content, `06` apply_template)
2. Open the tab, add a module with start and due dates.
3. Open the module, add sub modules with dates.
4. Open a sub module, add tasks. Each task appears in board and list.

(`03` §3–5; `01` Scope)

## J3 — Daily triage (Today)

1. Open `/`. Scan the metric strip (Active, Overdue, Due this week, Done this
   week), each cell linking to a filtered list. (`03` Today)
2. Read Needs attention (Overdue, Blocked, Due this week, max 5 per group).
3. Change a task's status inline; it updates optimistically.
4. Review By tab progress, Recently finished, Latest knowledge.

## J4 — Execute work (board and list)

1. Open a sub module. Board shows six columns: Backlog, Todo, In Progress,
   Review, Blocked, Done. (`03` §5)
2. Drag a card across columns; dropping into Done sets `completed_at`; dropping
   out clears it. (`02` sync_task_completion)
3. Use the card menu "Move to status" as the keyboard alternative.
4. Below 768px the board is unavailable; the screen is list-only.

## J5 — Record lessons (logs)

1. Open a task, go to Logs (one chronological timeline, newest first).
2. Add an entry: pick type (Obstacle, Challenge, Knowledge, Notes), type body,
   `Cmd/Ctrl+Enter` submits. (`03` §6)
3. Filter by type; counts update. Edit or delete entries.

## J6 — Attach evidence

1. In the task, add files (button, drag over, or `Cmd/Ctrl+V` paste).
2. Progress shows per file; an image opens a preview dialog with download.
3. Types/size limited (10 MB, allowlist). (`02` Storage)

## J7 — Find and plan (search and calendar)

1. Search from the top bar or `/search`; 250ms debounce; results grouped by
   level with matched terms marked. (`03` §8)
2. Open `/calendar`; month grid with module/sub module/task deadlines, filters,
   and `+N more` popover. (`03` §7)

## J8 — Backup and restore

1. In Settings → Data, download Markdown (.zip) or JSON. (`03` §9)
2. Import JSON with Replace or Merge; Replace requires typing `IMPORT`.
3. A Replace roundtrip restores the tree with ids preserved. (`02` Export JSON)

## J9 — Sign out

1. Sign out from Settings → Account. Cookies cleared, redirect to `/login`;
   back button does not restore the session. (`07` AC-1.6)

## Open decisions

| Step | State | Owner | Gate |
|---|---|---|---|
| Apply template when `ADMIN_EMAIL` not yet set | `TBA [UNCONFIRMED]` | Product owner | Phase C seed |
