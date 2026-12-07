# 01 - Product

## Problem

A solo mobile developer plans work mentally and across scattered notes. Deadlines
slip because there is no single place that shows what is running, what is
blocked, and what is due. Lessons learned from a hard task are lost a week
later, so the same problem is solved twice.

## Vision

One private workspace where the whole mobile development effort is broken into
tabs, modules, sub modules, and tasks. Each task carries its own deadline,
current state, blockers, lessons, and supporting screenshots. Opening the app
answers three questions in seconds: what is next, what is late, what did I
learn.

## User

Exactly one user: the owner, acting as super admin. There is no sign-up, no
invite, no roles, no sharing, and no commenting. The email in `ADMIN_EMAIL` is
the only account that can sign in.

## Goals

- G1. Record every work item in one hierarchy that matches how the work is
  actually organized.
- G2. Show deadlines at Module, Sub Module, and Task level, plus when each task
  actually finished.
- G3. Keep a dated history of obstacles, challenges, knowledge gained, and
  notes for the future, per task.
- G4. Make status trustworthy without manual bookkeeping. Parent status is
  always computed from children.
- G5. Make the data portable. Full export to Markdown per tab and JSON dump.
- G6. Keep screenshots and error captures attached to the task they belong to.

## Success signals

- The owner stops keeping a parallel task list in another tool.
- No overdue task is discovered late, because the dashboard surfaces it.
- At least one knowledge entry is written per completed non-trivial task.
- A full export can be restored with no data loss.

## Non-goals (v1)

- Collaboration, sharing, teams, roles, permissions beyond one admin.
- Email or push reminders, notifications of any kind.
- Time tracking, timers, estimates vs actual effort.
- Offline mode, PWA install, sync conflict resolution.
- Recurring tasks and task templates beyond the module starter templates.
- Native mobile app. Responsive web only.
- Files attached anywhere except Task.
- Multi-language UI. English only.
- Light theme and a theme switch. v1 is dark only.
- Public portfolio or share links.
- Third-party integrations (Jira, GitHub, Slack, calendar sync).

## Anti-goals

The product fails if:

- Status becomes manual again and drifts from reality.
- The hierarchy forces more clicks than a flat checklist, so it is abandoned.
- The task screen becomes a form with twenty fields that is never filled in.
- Data lives only in the cloud with no export path.

## Product principles

1. Status is computed, never typed.
2. Depth is optional. A tab with three modules and tasks is a valid, useful
   setup. Empty branches are allowed.
3. Any node is created from its parent screen, in place, without a page reload.
4. Deadline is a day, not a time. `completed_at` is a timestamp.
5. Long text uses the TipTap rich text editor. Line breaks are preserved.
6. Destructive actions require confirmation and are described in full.

## Scope of v1

### Core

- Authentication: email + password sign in, sign out, password change.
- Tabs: create, rename, describe, reorder, delete.
- Modules under a tab: same CRUD plus start date and due date.
- Sub Modules under a module: same CRUD plus start date and due date.
- Tasks under a sub module: same CRUD plus status, start date, due date,
  completed timestamp.
- Kanban board per sub module with drag and drop across status columns.
- List view per sub module as an alternative to the board.
- Derived status and progress on Tab, Module, and Sub Module.
- Dated log entries on a task: obstacle, challenge, knowledge, notes.
- Attachments on a task: image or screenshot upload, list, download, delete.
- Before/after record on a task: optional, classified UI or functional, each
  side a screenshot or rich text.
- Today screen: counts, overdue list, due soon, recent completions, per-tab
  progress.
- Calendar view of all deadlines across every level.
- Global search across node titles, descriptions, log bodies, with filters.
- Module starter templates for mobile development.
- Export: one Markdown file per tab, plus one JSON dump for the whole tree.
- Import: JSON dump restore (replace or merge).

### Explicitly deferred

Everything in Non-goals. Also: priority field, tags, favorites, archive
retention rules, drag and drop reordering across parents, bulk actions, undo
history, command palette, keyboard shortcuts beyond Escape and Enter.

## Glossary

| Term | Meaning |
|---|---|
| Tab | Top level container. No deadline. Represents a broad area of work. |
| Module | Group of related work inside a tab. Has a start and due date. |
| Sub Module | Smaller unit inside a module. Has a start and due date. |
| Task | Concrete unit of work inside a sub module. Has status, dates, completion, logs, attachments. |
| Leaf | A task. The only node that carries logs and files. |
| Derived status | Status computed from children, read-only in the UI. |
| Rollup | Aggregation of child status and progress into a parent. |
| Log entry | One dated note on a task, typed as obstacle, challenge, knowledge, or notes. |
| Overdue | Due date is before today and the effective status is not Done. |
| Strike | A task whose due date passed, or a parent containing one. |

## Default content for a fresh account

Seed data only creates structure, never fake tasks.

Tab: "Mobile App"

Modules:

1. Feature Development
   - Sub Modules: Discovery, Implementation, QA
2. Bug Fixes
   - Sub Modules: Triage, Fix, Regression
3. Refactoring
   - Sub Modules: Plan, Execute, Verify
4. Release
   - Sub Modules: Prep, Build, Store Submission
5. Learning
   - Sub Modules: Research, Spike, Notes

The seed is idempotent and uses the same insert path as the template feature,
so the template logic is exercised on first run.

## Terminology rules for the UI

- Use "Sub Module", spelled with a space, in copy and labels.
- Use "Deadline" for due date, "Started" for start date, "Finished" for
  completion timestamp.
- Use "Blocked" only for the task status. Parent status shown as derived must
  carry a tooltip: "Computed from child items".
