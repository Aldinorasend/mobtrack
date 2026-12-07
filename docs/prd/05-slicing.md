# 05 - Slicing

Phase B. Build the UI from the approved Figma frames with a clean data boundary,
so Phase C only swaps the data source.

## Dependencies

```
next@15 react@19 react-dom@19 typescript
tailwindcss@4 @tailwindcss/postcss
shadcn/ui (radix primitives, class-variance-authority, clsx, tailwind-merge)
lucide-react
@supabase/supabase-js @supabase/ssr
zod react-hook-form @hookform/resolvers
date-fns
@dnd-kit/core @dnd-kit/sortable
@tiptap/react @tiptap/starter-kit
sonner
```

No redraw of shadcn components beyond token wiring. No UI component library
beyond shadcn/ui. TipTap is the rich text editor (an editor engine, not a UI
library) and is the sole exception.

## Folder structure

```
src/
  app/
    layout.tsx
    globals.css
    login/page.tsx
    (app)/
      layout.tsx                    # sidebar + top bar + auth guard
      page.tsx                      # today
      tabs/page.tsx                 # tabs overview
      tabs/[tabId]/page.tsx
      tabs/[tabId]/modules/[moduleId]/page.tsx
      tabs/[tabId]/modules/[moduleId]/sub-modules/[subModuleId]/page.tsx
      tasks/[taskId]/page.tsx
      calendar/page.tsx
      search/page.tsx
      settings/page.tsx
  components/
    ui/                             # shadcn primitives
    layout/                         # AppSidebar, TopBar, MobileTabBar, Breadcrumbs
    shared/                         # StatusLabel, DeadlineText, ProgressBar, MetricStrip, EmptyState, ConfirmDialog, PageHeader
    tabs/                           # TabList, TabRow, TabDialog, ApplyTemplateDialog
    modules/                        # ModuleRow, ModuleDialog, ModuleMeta
    sub-modules/                    # SubModuleRow, SubModuleDialog, SubModuleMeta
    tasks/                          # TaskCard, TaskBoard, TaskBoardColumn, TaskList, TaskRow, TaskDialog, TaskMetaPanel, BeforeAfter
    logs/                           # LogTimeline, LogFilter, TimelineEntry, LogComposer
    attachments/                    # AttachmentList, AttachmentRow, UploadDropzone, AttachmentPreview
    calendar/                       # CalendarMonth, CalendarCell, CalendarEntry, CalendarFilters, MobileAgendaList
    search/                         # SearchBar, SearchFilters, SearchResultGroup, SearchResultRow
    settings/                       # SettingsNav, AccountSection, ExportSection, ImportSection, DangerZone
  lib/
    supabase/client.ts              # browser client
    supabase/server.ts              # server client with cookies
    supabase/admin.ts               # secret-key client, server only
    queries/                        # read functions, server only
    actions/                        # server actions ("use server")
    validators/                     # zod schemas
    utils/date.ts status.ts export.ts slug.ts cn.ts
    constants.ts                    # product name, status order, log types, limits
    types.ts                        # app-level types derived from database.ts
  types/
    database.ts                     # supabase generated types
  middleware.ts                     # session refresh + route guard
supabase/
  migrations/
  seed/
```

## Data boundary

Every screen reads through `src/lib/queries/<entity>.ts`. No component imports
the Supabase client directly, except `lib/supabase/*`.

Every mutation goes through `src/lib/actions/<entity>.ts` with `"use server"`.

During Phase B, `src/lib/queries` may return fixtures from
`src/lib/fixtures/*.ts` controlled by `NEXT_PUBLIC_USE_FIXTURES=true`. Fixtures
must match the query return types exactly. Phase C deletes the fixtures and
implements the real queries. No component changes at that point.

## Shared contract

```ts
// src/lib/actions/types.ts
export type ActionResult<T = null> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };
```

Server actions never throw to the client. They catch, log server-side, and
return `{ ok: false }`. Components show a toast with `error`.

## Query functions

```ts
getTodaySummary()
getTabs()
getTabDetail(tabId)            // tab + module summaries ordered by position
getModuleDetail(moduleId)      // module + sub module summaries + breadcrumb
getSubModuleDetail(subModuleId) // sub module + tasks + breadcrumb
getTaskDetail(taskId)          // task + logs + attachments + breadcrumb
getCalendarEntries(range, filters)
searchNodes(query, filters)
getSettingsData()              // admin email + counts
```

Each returns typed rows and includes derived fields from the views, never
recomputed in the browser. Progress and status come from the database.

## Actions

| Action | Notes |
|---|---|
| `createTab`, `updateTab`, `deleteTab`, `reorderTabs` | delete returns removed file count |
| `createModule`, `updateModule`, `deleteModule`, `moveModule` | dates validated |
| `createSubModule`, `updateSubModule`, `deleteSubModule`, `moveSubModule` | supports moving to another module |
| `createTask`, `updateTask`, `deleteTask`, `moveTask` | `moveTask` sets status and position |
| `createLogEntry`, `updateLogEntry`, `deleteLogEntry` | |
| `createTaskChange`, `updateTaskChange`, `deleteTaskChange` | before/after, 0..1 per task |
| `createUploadUrl`, `registerAttachment`, `deleteAttachment` | see upload flow |
| `applyTemplate(templateId, tabTitle)` | single transaction |
| `exportMarkdown`, `exportJson` | returns a signed download URL or streams a zip |
| `importJson(file, mode)` | server only, validated |
| `changePassword`, `signOut` | auth |

All actions: validate with zod, verify `is_admin` through the session, then
write through the server client so RLS is still enforced.

## Rendering strategy

- App shell is a server component. Session read via `@supabase/ssr`.
- Pages are server components that call query functions.
- Interactive islands are client components: sidebar expansion, dialogs, forms,
  board, calendar filters, search input, log composer, upload.
- Mutations: server action call from a client component, then
  `router.refresh()` or `revalidatePath` for the affected paths.
- Kanban drag uses `useOptimistic` so the card moves immediately, then reconciles
  on action result. On failure, the card returns and a toast explains.
- `middleware.ts` refreshes the Supabase session and redirects unauthenticated
  requests to `/login?next=<path>`.

## Route files per segment

Each route segment gets:

- `page.tsx` - data load and layout.
- `loading.tsx` - skeleton matching the final layout.
- `error.tsx` - client error boundary with retry.
- `not-found.tsx` where an id can be missing.

Today skeleton: metric strip, three row skeletons, three right-column blocks.
Board skeleton: 6 columns with 3 card skeletons each.
Task skeleton: title, description block, timeline rows, metadata rail.

## Component mapping

| Figma component | Code file |
|---|---|
| StatusLabel | `components/shared/status-label.tsx` |
| StatusFilterChip | `components/shared/status-filter-chip.tsx` |
| DeadlineText | `components/shared/deadline-text.tsx` |
| ProgressBar | `components/shared/progress-bar.tsx` |
| MetricStrip | `components/shared/metric-strip.tsx` |
| Breadcrumbs | `components/layout/breadcrumbs.tsx` |
| Sidebar | `components/layout/app-sidebar.tsx` |
| TopBar | `components/layout/top-bar.tsx` |
| BottomTabBar | `components/layout/mobile-tab-bar.tsx` |
| ModuleRow | `components/modules/module-row.tsx` |
| TaskCard | `components/tasks/task-card.tsx` |
| BeforeAfter | `components/tasks/before-after.tsx` |
| KanbanColumn | `components/tasks/task-board-column.tsx` |
| TaskListView | `components/tasks/task-list.tsx` |
| TaskRow | `components/tasks/task-row.tsx` |
| TimelineEntry | `components/logs/timeline-entry.tsx` |
| LogFilter | `components/logs/log-filter.tsx` |
| LogComposer | `components/logs/log-composer.tsx` |
| AttachmentRow | `components/attachments/attachment-row.tsx` |
| AttachmentPreview | `components/attachments/attachment-preview.tsx` |
| UploadDropzone | `components/attachments/upload-dropzone.tsx` |
| CalendarCell | `components/calendar/calendar-cell.tsx` |
| CalendarEntry | `components/calendar/calendar-entry.tsx` |
| SearchResultRow | `components/search/search-result-row.tsx` |
| TemplateCard | `components/tabs/template-card.tsx` |
| SettingsNav | `components/settings/settings-nav.tsx` |
| EmptyState | `components/shared/empty-state.tsx` |
| ConfirmDialog | `components/shared/confirm-dialog.tsx` |

## Design token wiring

Map Figma variables to CSS custom properties in `globals.css`:

```css
@theme {
  --color-surface-base: ...;
  --color-surface-raised: ...;
  --color-border-subtle: ...;
  --color-text-primary: ...;
  --color-accent-default: ...;
  --color-status-blocked-bg: ...;
  --color-status-blocked-fg: ...;
  /* one pair per status */
  --radius-card: 10px;
  --radius-dialog: 12px;
}
```

Tailwind v4 `@theme` only. No hardcoded hex in components. Values are copied
from `docs/design/tokens.json`; that file is the source, not the Figma file.
The app is dark by default:

```html
<html lang="en" class="dark">
```

Keep a `.light` block in `globals.css` populated from `lightOverrides` for
future use, but do not ship a theme switch in v1. No `next-themes` required
unless a switch is added later; if it is, `defaultTheme="dark"` and
`enableSystem={false}` are mandatory.

Fonts load through `next/font/google` (Geist and Geist Mono) and set
`--font-sans` and `--font-mono`.

## Kanban behavior

- `DndContext` with one droppable per status column and sortable task cards.
- Full-width board container on desktop (`220–260px` columns); `Backlog` and
  `Done` columns toggleable to a collapsed `44px` vertical rail.
- Drag start: card lifts with a subtle shadow and 2 degree tilt is optional, keep
  it flat if the design says so.
- Drag over: column gets an accent border and a drop hint at the top.
- Drop: compute new status and index, call `moveTask`.
- Keyboard: card menu "Move to" lists the other five statuses plus "Move up" and
  "Move down". This is mandatory.
- Column empty state is a droppable zone with "No tasks".
- Done column: dropping sets `completed_at` server side.
- Below 768px the board is not rendered at all. The sub module screen forces
  list view and hides the Board/List switch.

## Upload flow

1. Client validates type and size against `constants.ts` before upload.
2. Call `createUploadUrl(taskId, fileName, mimeType, size)`.
3. Action validates, checks the task exists, returns a signed upload token and
   the final storage path.
4. Client uploads directly to Supabase Storage with the token, showing progress.
5. Call `registerAttachment(...)` to insert metadata. On failure, the client
   removes the uploaded object.
6. Row shows immediately with an optimistic entry; refresh reconciles.

## Forms

- `react-hook-form` with `zodResolver`.
- Schemas live in `lib/validators` and are shared by client and action.
- Field errors render under the field, aria-describedby wired.
- Submit button shows loading and is disabled while pending.
- Date fields use shadcn calendar popover, display `dd MMM yyyy`, store
  `yyyy-MM-dd`.
- Unsaved changes prompt when closing a dialog with edits.

## Search

- Query string in the URL: `q`, `level`, `tab`, `status`, `overdue`, `from`,
  `to`.
- Client debounce 250ms then `router.replace` with new params.
- Server action or query function performs the search; results capped at 100.
- Highlight matches with a safe wrapper that escapes HTML before inserting
  `<mark>`.

## Error and empty handling

- Query returns null for a missing id -> call `notFound()`.
- Authorization failure -> redirect to `/login`.
- Mutation failure -> toast and full rollback of optimistic state.
- Export failure -> inline panel with retry, no silent failure.

## Accessibility implementation

- Radix primitives keep focus management for dialogs, menus, tabs.
- `aria-live="polite"` region for toast container.
- Drag alternative in the card menu.
- Skip link to main content as the first focusable element.
- `prefers-reduced-motion` disables drag lift and progress animation.
- Mobile navigation is a bottom tab bar with `aria-current="page"`. No drawer.

## Slicing order

1. Project scaffold, tokens, theme provider, base layout.
2. Shared components: StatusLabel, StatusFilterChip, DeadlineText, ProgressBar,
   MetricStrip, EmptyState, ConfirmDialog, dialogs and form primitives.
3. App shell: sidebar, top bar, mobile bottom tab bar, breadcrumbs, auth guard.
4. Today with fixtures.
5. Tab detail, Module detail: row lists, reorder.
6. Sub Module detail: list first, then board with drag and drop.
7. Task detail: description, timeline with type filter, attachment rows.
8. Calendar.
9. Search.
10. Settings with sub-nav, template picker, export and import UI.
11. Responsive pass at 390, 768, 1440. Verify dark tokens and focus rings.
12. Loading, empty, error states for every route.

## Definition of done for Phase B

- Every frame in the Figma file has a matching route or dialog.
- No hardcoded colors, spacing that is not on the scale, or ad hoc text sizes.
- `pnpm typecheck` and `pnpm lint` pass.
- No `any` in new code. No `console.log` left behind.
- All interactive elements reachable by keyboard.
- Fixtures type-check against the same return types as the real queries.
