# 03 - UI Screens

Ten screens plus dialogs. English copy. Dark mode only in v1. Visual values
come from `08-design-system.md`. This file fixes structure, behavior, and
states.

The interface is a work tool, not a showcase. It must feel familiar on first
use: a persistent sidebar, lists and tables for comparable data, a task view
that keeps context, and standard dialogs. Nothing decorative carries meaning.

## Principles

1. **Familiar over novel.** Use patterns the owner already knows from issue
   trackers and email: app shell, breadcrumb, table, master-detail, bottom tab
   bar on mobile, form label above field.
2. **One accent.** Indigo for primary action, active navigation, and focus.
   Status uses its own semantic colors and nothing else.
3. **Information before decoration.** A row shows what changes a decision:
   name, status, deadline, progress. No illustration, no empty flourish.
4. **Actions are visible.** No primary action behind a hover, a swipe, or a
   gesture alone. Hover may reveal secondary actions, never the only path.
5. **States are honest.** Loading, empty, error, overdue, and blocked are
   designed, not left to fallbacks.
6. **Quiet motion.** Transitions only on state change, 120-150ms. No entrance
   animation, no parallax, no attention-seeking loops.

## Anti-slop rules

- No gradients, glass, glow, mesh, neon, or 3D illustration.
- No emoji as icons. Lucide only.
- No card inside a card. Two surface levels maximum.
- No row of four identical stat cards. Metrics are one strip.
- No pill for every metadata. Status is a dot plus a text label.
- No centered marketing layout inside the app. Login is the only centered
  screen.
- No heading larger than 24px except the login product name.
- No decorative motion, no fake progress, no artificial delays in dialogs.
- No tooltip that carries information not available another way.
- No icon-only button without an accessible name.
- No drag or swipe as the only way to do something.
- Numbers right aligned, tabular, no thousands separator below 1000.
- Empty state: one sentence, one action. No illustration required.

## App shell

### Desktop (>= 1280px)

- Sidebar 256px, fixed, collapses to a 64px icon rail. State persists.
- Sidebar top: product name, collapse button.
- Sidebar primary navigation, then a `List` section header.
  - Today (`/`)
  - List (`/tabs`) — section header links to `/tabs`, followed by the tabs list
  - Calendar (`/calendar`)
  - Search (`/search`)
  - List rows: one row per tab with a status dot, title, and task count. The
    active tab expands to show its modules inline, one level only. Modules link
    to the module screen. When collapsed to the `64px` icon rail, each tab
    renders as a compact monogram button with its derived status dot and a
    tooltip showing full title and count.
  - Settings pinned at the bottom.
- Active item: `accent/subtle` background plus a 2px accent bar on the left.
- Top bar 48px: breadcrumb left, search input (240px field — pressing `Enter`
  or clicking the search icon navigates to `/search?q=<query>`, and `/` focuses
  this input without leaving the current screen) center, primary "New" button
  right. "New" creates the correct child for the current context and is hidden
  on Settings.
- Content: 24px padding, max width 1200, centered when wider. Exception: Sub
  Module Board view spans full available workspace width. No global footer.

### Tablet (768px - 1279px)

- 64px icon rail with tooltips and accessible names.
- Top bar 48px. Content padding 20px.
- Same page structure as desktop, narrower columns.

### Mobile (< 768px)

- Top app bar 56px: back button on nested screens, current page title, overflow
  menu for page actions. On `Today`, the back button is replaced by the
  product name and the right side shows a Settings gear icon button linking to
  `/settings`.
- Bottom tab bar 56px plus safe area: Today, List, Calendar, Search.
  Icon 20px, label 11px, active item uses `accent/text` and a 2px top
  indicator.
- No drawer, no floating action button. Hierarchy is navigated by drill-down
  and the back button. Browser and app back behave identically.
- Page-level create action: primary icon button in the top bar with an
  accessible name, plus a full-width "New ..." row at the top of an empty list.
- Content padding 16px, single column.
- Kanban is not available. Sub module screen is list only.

### Keyboard

- `Escape` closes the topmost dialog, popover, or menu.
- `Enter` submits a focused form.
- `/` focuses search when no input is focused.
- `g` then `t` opens Today, `g` then `c` opens Calendar. No other shortcuts.
- Every drag has a keyboard and pointer alternative: row menu with "Move up",
  "Move down", and "Move to status ...".
- Focus order follows visual order. A skip link to main content is the first
  focusable element.

## Route map

| Route | Screen |
|---|---|
| `/login` | Sign in |
| `/` | Today (dashboard) |
| `/tabs` | List overview |
| `/tabs/[tabId]` | Tab detail |
| `/tabs/[tabId]/modules/[moduleId]` | Module detail |
| `/tabs/[tabId]/modules/[moduleId]/sub-modules/[subModuleId]` | Sub Module detail |
| `/tasks/[taskId]` | Task detail |
| `/calendar` | Deadline calendar |
| `/search` | Search results |
| `/settings` | Settings |

All routes except `/login` require a session. Unauthenticated access redirects
to `/login` with a `next` parameter. List state (sort, filters, view) lives in
the URL so back restores it.

## Layout patterns

### Page header

Every screen except login and task detail:

```
Breadcrumb (13px, muted)
Title (24px, 600)                    [primary action]
Meta line (13px, muted/secondary)
```

The meta line holds status, progress, deadlines, and counts as plain text
separated by a middot. No chips in the header. The primary action is a button,
top right; page-level secondary actions live in an overflow menu next to it.

### List row

Preferred over cards for containers.

- Height 56-64px depending on whether a description line is shown.
- Structure: drag handle (on hover/focus), title 14px medium, description 13px
  muted single line, then metadata columns, then overflow menu.
- Whole row is a link; the overflow menu and drag handle stop propagation.
- Hover: `surface/raised`. Focus-visible: 2px focus ring inset. No shadow.

### Data table

Used for tasks and any dense comparable set. Semantic `Table` with header cells.

- Header 36px, `surface/sunken`, 12px medium muted labels.
- Rows 40-44px, 1px bottom border, hover `surface/raised`.
- Column alignment: text left, numbers right, status left, actions right.
- Sticky header inside scroll container.
- Sort control in the column header, not in a toolbar above.
- Below 768px the table becomes card rows.

### Master-detail

Task detail uses content plus a metadata rail. The rail is not a set of cards;
it is a definition list separated by 1px rules.

### Forms and dialogs

- Labels above fields, 12px medium. No placeholder-only labels.
- One column, max 480px form width. Date pairs share a row.
- Footer right aligned: secondary "Cancel", primary action. Destructive dialog
  uses a destructive primary button and names the object.
- On failed submit: focus moves to an error summary at the top of the form, and
  each field keeps its inline error.
- Mobile: dialog becomes a full-height sheet with a sticky footer.
- No artificial delay. A destructive confirm is a deliberate click, not a timer.

### Feedback states

- Loading: skeletons that match final layout. No spinner after first load.
- Empty: 24px icon, one sentence, one primary action. Secondary action only if
  it is a real alternative.
- Error: inline panel with what failed and a Retry button. Field errors inline.
- Success: toast bottom right desktop, top on mobile, 4s, dismissible.

## Shared behavior

### Status presentation

- Format: 8px dot + 13px label. No chip in tables, headers, or task views.
- Colors from `08-design-system.md`. Backlog and done are muted; blocked is the
  only red.
- Chips are reserved for filters, where they are interactive and removable.
- Derived status (tab, module, sub module) is read only. One info icon sits next
  to the status in the page header, with the tooltip "Computed from child
  items". No per-row markers.
- Task status changes through a menu button that shows the current dot and
  label, in the task header, the table cell, or the card menu.

### Deadline presentation

- Text with a calendar icon only when today or overdue.
- Formats: `No deadline`, `Due today`, `Due in 3 days`, `3 days overdue`.
- Overdue text uses `destructive/text` color and the row gets a 2px
  destructive left border in lists. Color is not the only signal; the words say
  it.
- Done tasks never show overdue.

### Progress

- Format: bar plus `7/12 tasks` and percent in text. Bar is decorative only.
- Parents with no tasks show `No tasks yet` and no bar.
- Progress counts tasks only.

### Destructive actions

- Confirm dialog names the object and the cascade: "Deleting Module X also
  deletes 3 sub modules, 12 tasks, 8 log entries, and 2 attachments."
- Counts are fetched before the dialog opens.
- Primary button is destructive: "Delete module". Cancel is secondary and
  focused by default.
- Confirm button is not timed or disabled artificially.
- "Delete all data" additionally requires typing `DELETE`.

### Create and edit

- Containers: dialog with title, description, and dates where supported.
- Tasks: dialog with title, status, start date, deadline, description.
- Create actions appear where the result appears: module list header, sub
  module header, board column header, list footer row.
- Inline rename available from the row overflow menu and by clicking the title
  on the detail screen.
- Mutations are optimistic where the result is local (status, rename, reorder).
  Failure reverts and shows a toast naming the action.

### Empty, loading, error per screen

Every screen defines all three. Empty states use the page's primary action.
Loading never replaces the shell, only content. Error keeps the shell and
offers Retry.

## 1. Sign in - `/login`

The only centered screen.

- 400px panel, 1px border, `surface/raised`.
- Product name 24px, one line of purpose below.
- Fields: email, password with show/hide. Labels above.
- Primary button full width: "Sign in". Loading disables and keeps width.
- Invalid credentials: one inline error above the button, `role="alert"`, no
  hint about which field is wrong.
- No sign up, no forgot password. Password change is in Settings.
- Success redirects to `next` or `/`.
- Mobile: panel full width with 16px margins.

## 2. Today - `/`

Purpose: decide what to do next, in one scan.

Header: title "Today", date on the right in mono 12, muted.

1. **Metric strip.** One bordered container, four equal cells separated by 1px
   rules. Label 12 muted, value 20 semibold tabular. Cells link to the matching
   filtered list:
   - Active
   - Overdue
   - Due this week
   - Done this week
   No card styling, no icons, no trends.

2. **Needs attention.** Section heading with count.
   - Groups in order: Overdue, Blocked, Due this week. Empty group is omitted.
   - Row: inline status menu button (`StatusLabel` dot + label), task title 14
     medium, path `Tab / Module / Sub Module` 12 muted, deadline right aligned.
   - Max 5 rows per group, then "View all N".
   - Task title links to the task; changing status via the inline status menu
     updates optimistically.

3. **In progress.** Tasks with status In Progress or Review, max 5 rows, same
   row format (including inline status menu). Secondary to Needs attention.

4. Right column on desktop (stacked on mobile):
   - **By tab**: row per tab with name, status dot, progress bar, `done/total`.
   - **Recently finished**: last 5 tasks, title plus finished timestamp in mono.
   - **Latest knowledge**: last 3 knowledge entries, body clamped to two lines,
     task title and date as meta.

Mobile: metric strip becomes 2x2 cells inside the same container. Needs
attention first, then In progress, then the right column sections.

Empty account: replace all sections with one panel: "Start with a tab. Modules
and tasks live inside it." Actions: "Create tab" primary, "Use Mobile App
template" secondary.

Loading: skeleton for the metric strip, three row skeletons, three right-column
blocks. Error: inline panel with Retry.

## 2b. List overview - `/tabs`

Purpose: browse, reorder, and create top-level Tabs (primary hierarchy entry
point on mobile; also accessible from the sidebar `List` header on desktop).

Header:

- Breadcrumb: Today / List.
- Title: "List".
- Meta: `N tabs`, `N tasks` total.
- Primary: "New tab".

Content: tab list rows (no card grid).

Columns: Name (14 medium + one-line description), Status (dot + derived label),
Progress (bar + `done/total`), Modules (`N modules`), Overdue (`N overdue` when
> 0), Actions (overflow: Rename, Export tab, Delete tab).

- The table scrolls horizontally. Column widths are fixed so the table is wider
  than the content area; the viewport clips it and shows a horizontal scrollbar.
  The Actions column sits past the right edge until the user scrolls.
- Row opens `/tabs/[tabId]`. Drag handle reorders; menu has Move up/down.
- Empty: "No tabs yet." Primary "Create tab", secondary "Use Mobile App
  template".

## 3. Tab detail - `/tabs/[tabId]`

Purpose: compare modules and open one.

Header:

- Breadcrumb: Today / <Tab title>.
- Title with inline rename on click.
- Meta: derived status with info icon, progress, `N modules`, `N tasks`.
- Primary: "New module". Overflow: "Export this tab", "Delete tab".

Content: module list, not a card grid.

Columns:

| Column | Content |
|---|---|
| Name | 14 medium plus description clamped to one line |
| Status | dot + label, derived |
| Progress | bar plus `done/total` |
| Deadline | deadline text |
| Items | `N sub modules`, muted |
| Updated | relative date, muted |
| Actions | overflow menu on hover/focus, always visible on mobile |

- Row opens the module. Drag handle reorders; menu also has Move up/down.
- A module with an overdue task shows the deadline cell in destructive text.
- Below the list: nothing. No duplicate summary count. The header already has
  the totals.

Empty: panel with "No modules in this tab yet." Primary "New module",
secondary "Apply Mobile App template".

## 4. Module detail - `/tabs/[tabId]/modules/[moduleId]`

Purpose: manage sub modules inside a fixed window.

Header:

- Breadcrumb: Today / <Tab> / <Module>.
- Title with inline rename.
- Meta: derived status with info icon, progress, Started, Deadline, task count.
- If the latest child deadline is after the module deadline, append one line
  under the meta: "Latest child due 10 Feb 2026, after this module deadline."
  Muted warning text, not a banner.
- Primary: "New sub module". Overflow: "Move to another tab", "Delete".

Content: sub module list rows.

Columns: Name (plus one-line description), Status, Progress, Deadline, Tasks,
Actions. Updated column hidden below 1280.

- Row opens the sub module. Overflow: Edit, Move to another module, Delete.
- Status counts for all tasks under the module appear as one text line under
  the header meta: `4 todo · 1 in progress · 1 blocked`. Not clickable, not
  chips.

Empty: "No sub modules yet." Primary "New sub module".

## 5. Sub Module detail - `/tabs/[tabId]/modules/[moduleId]/sub-modules/[subModuleId]`

Purpose: do the work.

Header:

- Breadcrumb with all ancestors.
- Title with inline rename.
- Meta: derived status with info icon, progress, Started, Deadline, overdue
  count when above zero.
- Primary: "New task". Overflow: "Edit details", "Delete".

Toolbar, one row, 40px:

- View switch: Board / List. Hidden below 768; mobile is always List.
- Sort: Manual (Position), Deadline, Status, Updated. Manual (Position) is
  default for Board; Deadline ascending is default for List.
- Both stored in the URL.

### Board (768px and above)

- Full workspace width (breaks out of the 1200px centered container) with 12px
  column gaps.
- Six columns: Backlog, Todo, In Progress, Review, Blocked, Done.
- Column width 220px minimum, flexible up to 260px. `Backlog` and `Done`
  columns include a collapse toggle to shrink into a 44px vertical rail (label
  + count) so active columns fit on a 1440px screen without horizontal scroll.
  At 768px three columns are visible and the board scrolls horizontally inside
  its container. The page never scrolls horizontally.
- Column header: status dot, label, count, and a plus icon button with the
  accessible name "Add task in <status>".
- Task card: title 14 medium, deadline text 12, log count and attachment count
  with icons, overflow menu. No description snippet.
- Card menu: Open, Edit, Move to status (list), Move up, Move down, Delete.
- Drag: whole card is draggable. Drop on a column appends to that status.
  Dropping into Done sets `completed_at`; dropping out clears it. Drop hint is
  a 2px accent line, not a highlight wash.
- Empty column: dashed 1px border, "No tasks", plus button.
- Column scrolls independently. Board height fits the viewport.

### List

- Table columns: Task, Status, Deadline, Finished, Logs, Files.
- Default sort: deadline ascending, tasks without a deadline last.
- Status cell is a button with dot and label opening a status menu.
- Finished shows date plus time in mono, `auto` in muted text when set by the
  system.
- Logs and Files show icon plus count, zero counts muted.
- Row click opens the task. Footer row: "+ Add task" opens the create dialog.
- Tablet hides Finished and Files.
- Mobile: card rows with title, status, deadline, log and file counts. No table
  markup.

Empty: "No tasks yet." Primary "New task".

## 6. Task detail - `/tasks/[taskId]`

Purpose: one task, its history, its files, and its parent context.

Desktop: content max 720px plus 280px metadata rail, 32px gap, rail right.
Mobile: single column, rail becomes a collapsible summary.

Header:

- Breadcrumb to the sub module.
- Title as an editable heading, `h1` 24.
- Right: status control (dot + label button opening a menu) and overflow menu
  with Delete task.
- Below title: muted mono line with created and updated timestamps.

Content column:

1. **Description.** Read mode with an Edit action. Edit opens a TipTap rich
   text editor with Save and Cancel; line breaks preserved. Empty: "Add a
   description" as a low-emphasis button.

2. **Before / After.** Optional record of what changed, usually a UI change.
   - Label: "UI revision" or "Functional revision".
   - Two columns "Before" and "After". Each cell holds one screenshot (image)
     or a TipTap rich text note, or is empty.
   - Screenshots upload through the attachment flow but store separately from
     the general attachment list, under the task's `changes/` storage path.
   - Omitted until created: a low-emphasis "Add before / after" action.
   - Delete removes the whole record after confirmation.

3. **Attachments.** Compact file list placed directly under Description so
   screenshots and error traces remain in view while reading or writing logs.
   - Row: 40px thumbnail for images or file-type icon, file name 14, meta
     `PNG · 1.2 MB` in mono 12, download and delete actions.
   - Image rows open a preview dialog with download.
   - Upload: "Add files" button, an inline drop target shown on drag over, and
     clipboard image paste (`Cmd/Ctrl + V`) when focused in the task view.
     Allowed types and 10 MB limit stated once under the section heading.
   - Progress: per-file row with 2px progress bar, replaceable by an error row.

4. **Logs.** One chronological timeline, newest first. Not four tabs.
   - Filter row: All, Obstacles, Challenges, Knowledge, Notes. Counts in
     parentheses. Filter is a segmented control, state in the URL.
   - Composer at the top of the section: type select (default Notes), TipTap
     rich text editor, "Add entry". `Cmd/Ctrl + Enter` submits. Focus moves to
     the new entry after add.
   - Entry: type label 12 with its dot, timestamp `29 Jan 2026, 14:20` in mono
     muted, body 14 rich text (TipTap), line breaks preserved, edit and delete actions revealed
     on hover/focus on desktop and via an always-visible `...` menu on tablet
     and mobile (`< 1280px`).
   - Entries are not boxed. A 1px left rule runs down the timeline.
   - Empty filter result: "No entries of this type yet."

Metadata rail (desktop):

- Definition list, sections separated by 1px rules, no cards.
- Status (menu), Started, Deadline, Finished (with `auto` note), Created,
  Updated.
- Parent: Tab, Module, Sub Module as links with status dot each.
- Delete task lives in the header overflow, not the rail.

Mobile:

- Summary line under the title: status, deadline, and a chevron to expand
  started/finished/parents.
- Description, before / after, attachments, logs follow in that order.
- Sticky bottom bar with the primary action for the current section: "Add
  entry" when the composer is focused, otherwise hidden.

Not found: panel with "Task not found" and a link back to the sub module.

## 7. Deadline calendar - `/calendar`

Purpose: see deadlines across all levels.

- Month grid, 7 columns, week starts Monday.
- Toolbar 48px: previous, next, month label, "Today", then "Filters" on the
  right.
- Filters in a popover: tab, level (module, sub module, task), status (Done
  hidden by default), "Overdue only". Applied filters show as removable chips
  below the toolbar, not in the toolbar.
- Day cell: date number top left, then up to 3 entries. Entry is text 12 with a
  3px status bar on the left, single line truncated, level letter M/S/T in
  muted mono before the title. No pills.
- Overflow: "+N more" opens a popover listing the day's entries.
- Today: 1px accent border on the cell. Out-of-month dates muted.
- Entry click navigates to the owning screen.

Mobile: agenda list, grouped by date with sticky date headers. Entries show
level label, title, status dot, and path. "Filters" opens a full-height sheet.
Month navigation stays at the top.

Empty month: the grid stays; a single centered line "Nothing due this month."

## 8. Search - `/search`

Purpose: find any node or log entry fast.

- Search field autofocused, 250ms debounce, query in `q`, clear button.
- Below: standard `Select` buttons for Level, Tab, Status, and an `"Overdue
  only"` `Switch` toggle. Applied values show in the control label. `"Clear
  filters"` appears only when a filter is active.
- Results as sections by level: Tabs, Modules, Sub Modules, Tasks, Logs. Section
  header with count.
- Row: title with matched term marked, path in 12 muted, then status dot and
  deadline. Logs show type label, date, and a two-line snippet.
- No result cards, no grouping inside cards.
- Cap 100 with "Showing first 100 results" under the list.
- Query under 2 characters with no active filters: hint, no results, no network
  call. When any filter (Level, Tab, Status, Overdue only) is active, results
  load even with an empty query.
- Empty: "No matches for <query>." plus "Clear filters" if filters are active.
- Mobile: filters collapse into a single "Filters" button opening a sheet.

## 9. Settings - `/settings`

Desktop: sub-nav 200px on the left (Account, Templates, Data), panel max 640px
on the right. Mobile: a `Select` at the top switches section.

### Account

Email read only. Change password form with current, new, confirm. Sign out
button, secondary. No cards; sections separated by 1px rules.

### Templates

List of starter templates: name, one-line description, "Apply to new tab"
action. Applying opens a dialog for the tab title with a read-only tree preview.

### Data

Three blocks in this order, separated by rules:

- **Export.** "Download Markdown (.zip)" and "Download JSON" with one line of
  content description each. Disabled with progress text while generating.
- **Import.** File picker, mode radio (Replace all data / Merge), warning text,
  confirmation input `IMPORT` when Replace is selected, then a result panel with
  inserted and skipped counts.
- **Danger zone.** "Delete all data", destructive text. Requires typing
  `DELETE`. States clearly what is removed, including storage files.

## Starter template picker

Entry points: the "New tab" dialog (checkbox "Start from template"), the tab
detail empty state, and Settings.

Preview is a read-only tree of modules and sub modules. Applying creates the tab
and children in one transaction. Templates never create tasks. Default template
is Mobile App from `01-product.md`.

## Responsive summary

| Element | Desktop (1440) | Tablet (768) | Mobile (390) |
|---|---|---|---|
| Sidebar | 256, collapsible | 64 rail | bottom tab bar |
| Top bar | 48, breadcrumb + search | 48 | 56, back + title + overflow |
| Metric strip | 4 cells | 4 cells | 2x2 cells |
| Container lists | rows with 7 columns | rows, fewer columns | card rows |
| Kanban | full-width 6 cols (Backlog/Done collapsible) | 3 visible, inner scroll | not available |
| Sub module default | Board | Board | List |
| Task detail | content + 280 rail | content + 240 rail | stacked, collapsible meta |
| Logs | timeline + filter | timeline + filter | timeline + filter |
| Attachments | file rows | file rows | file rows |
| Calendar | month grid | month grid | agenda list |
| Settings | sub-nav + panel | sub-nav + panel | select + panel |
| Dialogs | centered | centered | full-height sheet |

## Accessibility baseline

- Inputs have labels, not placeholders only. Errors use `aria-describedby`.
- Failed form submit moves focus to a focusable error summary at the top; inline
  errors stay.
- Status is text plus color. Overdue uses words as well as color.
- Focus-visible ring on every interactive element, including inside dialogs.
- Dialogs trap focus, close on Escape, and restore focus to the trigger.
- Bottom tab bar items are links with `aria-current="page"`; icons are
  `aria-hidden`.
- Icon-only buttons have accessible names.
- Drag and drop has a menu alternative and keyboard operation.
- Contrast: AA for text and UI boundaries. Check status text on its own
  surface, not just the dot.
- `prefers-reduced-motion` removes transitions and drag lift.
- Tables use real table semantics; mobile card lists keep list semantics.
- Skip link to main content.
- Sticky headers and bottom bars never obscure focused elements.

## Pre-delivery checklist

- [ ] No gradient, glass, glow, or decorative illustration.
- [ ] No card nested inside a card.
- [ ] No pill used for plain metadata.
- [ ] Every status has a text label.
- [ ] Every drag has a menu or button alternative.
- [ ] Every list has an empty state with one primary action.
- [ ] Every screen has loading, empty, and error states.
- [ ] No primary action hidden behind hover or swipe.
- [ ] Error summary receives focus after failed submit.
- [ ] 390px: no horizontal page scroll, 44px touch targets.
- [ ] 768px: board shows 3 columns, rail 64.
- [ ] 1440px: content max 1200 (full-width in Board view), sidebar 256.
- [ ] Dark contrast checked on status text, deadlines, and muted meta.
- [ ] No emoji anywhere.
