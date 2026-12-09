# Slicing Feature Guide

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

Deterministic per-feature slicing guide. Read `branching.md` first. This file
lists the exact branch, files, and component names for each feature so a cheap
model copies them instead of inventing.

## Hard rules (do not invent)

1. Do not create a route, component, token, status, or dependency not listed
   here or in the referenced source.
2. Never write a hex color in a component. Use token classes from
   `src/app/globals.css`.
3. Copy component file names exactly from the Component map below.
4. Do not touch files outside the current feature's scope.
5. Every feature must pass `pnpm typecheck` and `pnpm lint` before review.
6. Phase B reads data through `src/lib/queries/*` fixtures. No component
   imports the Supabase client directly.
7. Status is a dot + text label, never a pill (except removable filter chips).

## Fixed vocabulary (copy exactly)

- Statuses (6): `backlog`, `todo`, `in_progress`, `review`, `blocked`, `done`
- Log types (4): `obstacle`, `challenge`, `knowledge`, `notes`
- Revision types (2): `ui`, `functional`
- Routes (10):
  - `/login`
  - `/` (Today)
  - `/tabs`
  - `/tabs/[tabId]`
  - `/tabs/[tabId]/modules/[moduleId]`
  - `/tabs/[tabId]/modules/[moduleId]/sub-modules/[subModuleId]`
  - `/tasks/[taskId]`
  - `/calendar`
  - `/search`
  - `/settings`

## Token classes (from `src/app/globals.css`)

- Surfaces: `bg-surface-base`, `bg-surface-raised`, `bg-surface-sunken`
- Borders: `border-subtle`, `border-strong`
- Text: `text-text-primary`, `text-text-secondary`, `text-text-muted`,
  `text-text-inverse`
- Accent: `bg-accent-default`, `bg-accent-hover`, `text-accent-text`,
  `bg-accent-subtle`
- Destructive: `bg-destructive-default`, `text-destructive-text`,
  `bg-destructive-subtle`
- Status: `bg-status-<status>-bg`, `text-status-<status>-fg`
  (e.g. `bg-status-blocked-bg`, `text-status-blocked-fg`)
- Radius: `rounded-input`, `rounded-card`, `rounded-dialog`, `rounded-pill`
- Shadow: `shadow-overlay`
- Font: `font-sans`, `font-mono`
- Type: `text-h1`, `text-h2`, `text-h3`, `text-body`, `text-body-sm`,
  `text-label`, `text-mono`

Never use a hex. Always a token class.

## Component map (copy file names exactly)

Under `src/components/`:

| Area | Files |
|---|---|
| shared | `shared/status-label.tsx`, `shared/status-filter-chip.tsx`, `shared/deadline-text.tsx`, `shared/progress-bar.tsx`, `shared/metric-strip.tsx`, `shared/empty-state.tsx`, `shared/confirm-dialog.tsx`, `shared/page-header.tsx` |
| layout | `layout/app-sidebar.tsx`, `layout/top-bar.tsx`, `layout/mobile-tab-bar.tsx`, `layout/breadcrumbs.tsx` |
| tabs | `tabs/tab-list.tsx`, `tabs/tab-row.tsx`, `tabs/tab-dialog.tsx`, `tabs/template-card.tsx`, `tabs/apply-template-dialog.tsx` |
| modules | `modules/module-row.tsx`, `modules/module-dialog.tsx`, `modules/module-meta.tsx` |
| sub-modules | `sub-modules/sub-module-row.tsx`, `sub-modules/sub-module-dialog.tsx`, `sub-modules/sub-module-meta.tsx` |
| tasks | `tasks/task-card.tsx`, `tasks/task-board.tsx`, `tasks/task-board-column.tsx`, `tasks/task-list.tsx`, `tasks/task-row.tsx`, `tasks/task-dialog.tsx`, `tasks/task-meta-panel.tsx`, `tasks/before-after.tsx` |
| logs | `logs/log-timeline.tsx`, `logs/log-filter.tsx`, `logs/timeline-entry.tsx`, `logs/log-composer.tsx` |
| attachments | `attachments/attachment-list.tsx`, `attachments/attachment-row.tsx`, `attachments/upload-dropzone.tsx`, `attachments/attachment-preview.tsx` |
| calendar | `calendar/calendar-month.tsx`, `calendar/calendar-cell.tsx`, `calendar/calendar-entry.tsx`, `calendar/calendar-filters.tsx`, `calendar/mobile-agenda-list.tsx` |
| search | `search/search-bar.tsx`, `search/search-filters.tsx`, `search/search-result-group.tsx`, `search/search-result-row.tsx` |
| settings | `settings/settings-nav.tsx`, `settings/account-section.tsx`, `settings/export-section.tsx`, `settings/import-section.tsx`, `settings/danger-zone.tsx` |

Component variants and states come from `docs/prd/08-design-system.md`
"Component contract". Screen layout comes from `docs/prd/03-ui-screens.md`.

## States (every screen)

Every screen implements all of: loading (skeleton), empty, error (inline panel
with Retry). Dialogs/forms add disabled and success. The exact copy for each
state is in `docs/features/<slug>.md` and `03-ui-screens.md`.

## Verification gate (every feature)

```
pnpm typecheck
pnpm lint
```

Both must exit clean before the branch is reviewed. Then visually compare the
screen against its Figma frame (name in `03-ui-screens.md`).

---

## Per feature

### 00 — Scaffold (foundation)

- Branch: `features/00-scaffold`
- Commit: `chore(scaffold): init Next.js 15 app, tokens, theme, fonts`
- Build:
  - `next@15`, Tailwind CSS v4, shadcn/ui, Geist + Geist Mono, TipTap deps.
  - `src/app/globals.css` `@theme` populated from `docs/design/tokens.json`
    (already done in the base scaffold; verify values match, no hex elsewhere).
  - `<html lang="en" class="dark">` in `src/app/layout.tsx`.
  - Shared primitives: `shared/status-label.tsx`, `shared/status-filter-chip.tsx`,
    `shared/deadline-text.tsx`, `shared/progress-bar.tsx`, `shared/metric-strip.tsx`,
    `shared/empty-state.tsx`, `shared/confirm-dialog.tsx`, `shared/page-header.tsx`.
  - App shell: `layout/app-sidebar.tsx`, `layout/top-bar.tsx`,
    `layout/mobile-tab-bar.tsx`, `layout/breadcrumbs.tsx`, `src/app/(app)/layout.tsx`,
    `src/middleware.ts`.
  - `src/lib/constants.ts`, `src/lib/utils/cn.ts`, `src/lib/utils/date.ts`,
    `src/lib/utils/status.ts`, `src/lib/actions/types.ts`.
- Verify: `pnpm typecheck`, `pnpm lint`, `pnpm dev` renders tokens.

### 01 — Authentication

- Branch: `features/authentication`
- Spec: `docs/features/authentication.md`
- Route: `/login`
- Build: `src/app/login/page.tsx`; auth guard in `src/app/(app)/layout.tsx`
  and `src/middleware.ts` (redirect to `/login?next=`).
- States: loading (button disabled), error (one inline `role="alert"`).
- Verify: typecheck + lint.

### 02 — Tabs

- Branch: `features/tabs`
- Spec: `docs/features/tabs.md`
- Routes: `/tabs`, `/tabs/[tabId]`
- Build: `src/app/(app)/tabs/page.tsx`, `src/app/(app)/tabs/[tabId]/page.tsx`;
  `tabs/tab-list.tsx`, `tabs/tab-row.tsx`, `tabs/tab-dialog.tsx`.
- States: loading (table skeleton), empty ("No tabs yet."), error.

### 03 — Modules

- Branch: `features/modules`
- Spec: `docs/features/modules.md`
- Route: `/tabs/[tabId]/modules/[moduleId]`
- Build: `src/app/(app)/tabs/[tabId]/modules/[moduleId]/page.tsx`;
  `modules/module-row.tsx`, `modules/module-dialog.tsx`, `modules/module-meta.tsx`.
- States: loading, empty, error; date warning hint ("Latest child due ...").

### 04 — Sub Modules

- Branch: `features/sub-modules`
- Spec: `docs/features/sub-modules.md`
- Route: `/tabs/[tabId]/modules/[moduleId]/sub-modules/[subModuleId]`
- Build: `src/app/(app)/tabs/[tabId]/modules/[moduleId]/sub-modules/[subModuleId]/page.tsx`;
  `sub-modules/sub-module-row.tsx`, `sub-modules/sub-module-dialog.tsx`,
  `sub-modules/sub-module-meta.tsx`.
- Note: the Board/List views of this screen are the `kanban` feature.

### 05 — Tasks

- Branch: `features/tasks`
- Spec: `docs/features/tasks.md`
- Build: `tasks/task-dialog.tsx`, `tasks/task-row.tsx`; fixtures in
  `src/lib/queries/`.
- Rules: `completed_at` only when `status === "done"`; status changes are
  optimistic and revert with a toast on failure.

### 06 — Kanban board and list view

- Branch: `features/kanban`
- Spec: `docs/features/kanban.md`
- Build: `tasks/task-board.tsx`, `tasks/task-board-column.tsx`,
  `tasks/task-list.tsx`, `tasks/task-card.tsx`. Uses dnd-kit.
- Rules: 6 columns in order; drop into Done sets `completed_at`, drop out
  clears it; `useOptimistic`; keyboard "Move to status" menu is mandatory.
- Below 768px: list only, board not rendered.

### 07 — Task detail (description)

- Branch: `features/task-detail`
- Spec: `docs/features/task-detail.md`
- Route: `/tasks/[taskId]`
- Build: `src/app/(app)/tasks/[taskId]/page.tsx`; `tasks/task-meta-panel.tsx`.
- Rules: description edit uses TipTap; not-found panel "Task not found".

### 08 — Log entries

- Branch: `features/logs`
- Spec: `docs/features/logs.md`
- Build: `logs/log-timeline.tsx`, `logs/log-filter.tsx`,
  `logs/timeline-entry.tsx`, `logs/log-composer.tsx`.
- Rules: one timeline newest first (not tabs); type filter All + 4 types;
  composer uses TipTap; `Cmd/Ctrl+Enter` submits.

### 09 — Attachments

- Branch: `features/attachments`
- Spec: `docs/features/attachments.md`
- Build: `attachments/attachment-list.tsx`, `attachments/attachment-row.tsx`,
  `attachments/upload-dropzone.tsx`, `attachments/attachment-preview.tsx`.
- Rules: 10 MB limit, MIME allowlist; per-file progress; image preview dialog.

### 10 — Before / After

- Branch: `features/before-after`
- Spec: `docs/features/before-after.md`
- Build: `tasks/before-after.tsx`.
- Rules: optional 0..1 record; `revision_type` `ui` | `functional`; each side
  is TipTap text or a screenshot (separate from the attachment list).

### 11 — Derived status and progress

- Branch: `features/derived-status`
- Spec: `docs/features/derived-status.md`
- Build: derived flag on `shared/status-label.tsx`; `shared/progress-bar.tsx`.
- Rules: parent status read-only with info icon + tooltip
  "Computed from child items"; progress counts tasks only; "No tasks yet" with
  no bar when a parent has no tasks.
- Cross-cutting: touches shared components; merge after `tasks`.

### 12 — Today dashboard

- Branch: `features/today`
- Spec: `docs/features/today.md`
- Route: `/`
- Build: `src/app/(app)/page.tsx`; uses `shared/metric-strip.tsx`,
  `shared/progress-bar.tsx`, `shared/status-label.tsx`.
- States: loading (strip + rows + right column skeletons), empty account
  onboarding panel, error.

### 13 — Calendar

- Branch: `features/calendar`
- Spec: `docs/features/calendar.md`
- Route: `/calendar`
- Build: `calendar/calendar-month.tsx`, `calendar/calendar-cell.tsx`,
  `calendar/calendar-entry.tsx`, `calendar/calendar-filters.tsx`,
  `calendar/mobile-agenda-list.tsx`.
- Rules: week starts Monday; level letters M/S/T; `+N more` day popover.

### 14 — Search

- Branch: `features/search`
- Spec: `docs/features/search.md`
- Route: `/search`
- Build: `search/search-bar.tsx`, `search/search-filters.tsx`,
  `search/search-result-group.tsx`, `search/search-result-row.tsx`.
- Rules: 250ms debounce; query in `q`; escape HTML before `<mark>`; cap 100.

### 15 — Starter templates

- Branch: `features/templates`
- Spec: `docs/features/templates.md`
- Build: `tabs/template-card.tsx`, `tabs/apply-template-dialog.tsx`.
- Rules: Mobile App template = 1 tab, 5 modules, 15 sub modules, 0 tasks;
  read-only tree preview.

### 16 — Export

- Branch: `features/export`
- Spec: `docs/features/export.md`
- Build: `settings/export-section.tsx`.
- Rules: "Download Markdown (.zip)" and "Download JSON"; disabled while
  generating.

### 17 — Import

- Branch: `features/import`
- Spec: `docs/features/import.md`
- Build: `settings/import-section.tsx`.
- Rules: Replace requires typing `IMPORT`; result panel with inserted/skipped
  counts.
