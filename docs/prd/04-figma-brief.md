# 04 - Figma Brief

Brief for the design phase. Run this in a Figma MCP session before any code.
Output is one Figma file plus the token file, ready for 1:1 slicing.

Visual direction is **dark-first**. Every screen is designed in dark mode. Light
mode exists only as token values and is marked provisional.

## Objective

Design MobTrack for one developer working daily on desktop and checking items on
a phone. The interface must feel like a precise work tool: dense but calm, fast
to scan, no marketing decoration.

## Preconditions

- Read `03-ui-screens.md` for layout and behavior.
- Read `02-data-model.md` for statuses, levels, and fields.
- Read `08-design-system.md` for tokens, component contract, and demo content.
  `08` wins on visual values; this file wins on frames and process.

## File setup

- One Figma file: `MobTrack - Product Design`. No separate library.
- Pages, in order:
  1. `00 Cover` - product name, one-line description, status, date.
  2. `01 Foundations` - color variables, typography, spacing, radius,
     elevation, iconography, status mapping.
  3. `02 Components` - all components with variants and states.
  4. `03 Desktop` - frames at 1440 x 900.
  5. `04 Tablet` - frames at 768 x 1024.
  6. `05 Mobile` - frames at 390 x 844.
  7. `06 Dialogs & States` - modals, sheets, empty, loading, error, toast.
  8. `07 Handoff` - component inventory, spacing rules, behavior annotations,
     decisions taken during design.

Frame naming:

- Screens: `Screen / <Name> / <desktop|tablet|mobile>`
- Components: `MT/<Name>`
- Overlays: `Dialog / <Name>`

Component names use the `MT/` prefix so the slicing phase can map them to
`components/*` without ambiguity.

## Foundations

All values come from `08-design-system.md`. Do not pick new hues or sizes during
the session.

### Variables

- Collection `color`, modes `Dark` and `Light`. Dark is the default mode on every
  frame.
- Collection `space` (1 = 4px, 2 = 8px, 3 = 12px, 4 = 16px, 5 = 20px, 6 = 24px,
  8 = 32px, 10 = 40px, 12 = 48px).
- Collection `radius`: input 6, card 10, dialog 12, pill 999.
- Number variables for control heights: 32 desktop, 36 default row, 44 mobile.

Light mode values exist in the collection but no light frame is produced. Mark
the Light mode as provisional in the handoff page.

### Typography

- Geist for UI, Geist Mono for timestamps, ids, and file metadata.
- Styles: `display/32`, `h1/24`, `h2/20`, `h3/16`, `body/14`, `body-sm/13`,
  `label/12`, `mono/12`.
- Body line height 1.5, headings 1.25, labels 1.3.
- Tabular numerals on counts, dates, and durations.

### Iconography

Lucide only. 16px inline, 20px toolbar, 24px empty states. Stroke 1.75. No mixed
icon families, no custom icons unless a concept is missing from Lucide.

### Elevation

Dark surfaces separate with borders. Shadows only for overlays:
`0 12px 32px rgba(0,0,0,0.5)`. Cards have no shadow.

## Components

Build with auto layout, variants, and named properties. No detached instances
inside screens. Full contract and shadcn mapping in `08-design-system.md`.

### Inputs and controls

| Component | Variants / properties |
|---|---|
| Button | variant: primary, secondary, ghost, destructive; size: sm, md; state: default, hover, focus, disabled, loading; icon-left / icon-right |
| IconButton | size sm/md; state set as Button; variant ghost/secondary |
| Input | state: default, hover, focus, error, disabled; leading icon; trailing slot |
| Textarea | state set as Input; auto-grow note |
| Select | state set as Input; open list variant |
| DatePicker | closed, open calendar |
| SearchInput | default, focused, with query, clear visible |
| SegmentedControl | Board / List selected variants |
| Checkbox | default, checked, indeterminate, disabled |
| Switch | checked, unchecked, disabled (boolean filters) |

### Data display

| Component | Variants / properties |
|---|---|
| StatusLabel | status 6 values; derived true/false |
| StatusFilterChip | status 6 values; removable |
| DeadlineText | none, future, today, overdue, done |
| ProgressBar | 0, partial, 100, empty |
| MetricStrip | 4 cells; 2x2 mobile |
| Breadcrumb | levels 1-4, truncated |
| ModuleRow | default, hover, overdue, drag handle |
| TaskCard | default, overdue, blocked, dragging; with/without counts |
| TaskListRow | default, hover, overdue |
| AttachmentRow | image, generic file, uploading, error |
| TimelineEntry | type obstacle/challenge/knowledge/notes; actions visible |
| CalendarCell | current month, outside month, today, 1-3 entries, overflow |
| CalendarEntry | level module/sub module/task; status 6 values |
| SearchResultRow | container, task, log |
| TemplateCard | default, selected |
| EmptyState | sm/md; with/without secondary action |
| Skeleton | row, card, stat, calendar cell |
| Toast | info, success, danger |

### Structure

| Component | Notes |
|---|---|
| AppSidebar | expanded 256, collapsed rail 64; tab row, active, expanded, hover, rail monogram + dot |
| TopBar | desktop breadcrumb + search + New; mobile back + title + overflow (Settings icon on Today) |
| BottomTabBar | 4 items (Today, List, Calendar, Search); active with 2px top indicator; safe area |
| SettingsNav | desktop sub-nav; mobile select |
| KanbanColumn | header count + add; empty; drag-over; collapsed 44px rail (Backlog/Done) |
| KanbanBoard | desktop full-width 6 columns (`220–260px`); tablet 3 visible with horizontal scroll |
| TaskList | desktop table, mobile card list |
| LogFilter | All + 4 types, selected state |
| LogComposer | type select, idle, focused, submitting, error |
| UploadDropzone | idle, drag-over, uploading, error |
| Dialog | sizes sm/md/lg; header, body, footer |
| ConfirmDialog | default, destructive with cascade summary, confirm-typing |
| Sheet | mobile full height |
| DropdownMenu | item, destructive item, separator, with icon |
| Tabs | underline and pill |
| Tooltip | 4 placements |

### Component acceptance

- Hover, focus, disabled defined on every interactive component.
- Focus ring visible on every dark surface, `#8B93FF`.
- Status label complete: 6 statuses x derived true/false, dot plus text only.
- Deadline text complete: none, future, today, overdue, done.
- Buttons include loading with fixed spinner position.
- Row components include hover and focus-visible.
- All text uses text styles and variables.

## Screens

Use the demo dataset in `08-design-system.md` verbatim. No lorem ipsum, no
invented tasks.

### Desktop, 1440 x 900, dark

1. `01 Login`
2. `02 Today` - inline status menus on task rows
3. `02b List` - tabs overview list, table scrolls horizontally
4. `03 Tab detail` - module list rows, Bug Fixes blocked, one overdue
5. `04 Module detail` - Feature Development, 3 sub modules, mixed statuses
6. `05 Sub Module - Board` - Implementation, full-width 6 columns (`220–260px`), one card dragging
7. `06 Sub Module - List` - Implementation as table
8. `07 Task detail` - "Fix OTP deep link on Android 14", Blocked, description -> 2 attachment rows -> timeline of 4 entries
9. `08 Calendar` - January 2026, 8 deadlines, 1 overflow day
10. `09 Search` - query "crash", mixed results
11. `10 Settings` - Account section

### Tablet, 768 x 1024, dark

1. `02 Today` - 64px rail
2. `05 Sub Module - Board` - 3 columns visible, horizontal scroll
3. `07 Task detail` - content plus 240px metadata rail

### Mobile, 390 x 844, dark

Every mobile frame includes the bottom tab bar: Today, List, Calendar, Search.
(`Today` top bar shows a Settings icon button on the right.)

1. `01 Login`
2. `02 Today`
3. `02b List` - tabs overview list
4. `03 Tab detail`
5. `04 Module detail`
6. `06 Sub Module - List` - list only, no board, no view switch
7. `07 Task detail` - stacked (description, attachments, logs), metadata summary collapsed and expanded
8. `08 Calendar` - agenda list
9. `09 Search` - query "crash" + Filters sheet
10. `10 Settings`

Board is not designed for mobile. Below 768px the sub module screen is
list-only. No drawer and no floating action button exist.

### Dialogs and states

- `New Tab` with template option
- `New Module` with date fields
- `New Task`
- `Delete Module` with cascade summary
- `Delete Task`
- `Apply template` preview
- `Import JSON` with replace confirmation
- `Change password`
- `Empty today` (new account)
- `Empty sub module` (no tasks)
- `Loading` today and board
- `Error` data load
- `Toast` success and failure
- `Attachment upload` progress and error
- `Attachment preview`
- `Log composer` with type select

No light-mode frames. Do not duplicate screens for Light.

## Content rules

- English, sentence case. No all caps except small section eyebrows.
- Dates on screen: `31 Jan 2026`. ISO only in exported files.
- Status labels exactly: Backlog, Todo, In Progress, Review, Blocked, Done.
- Deadline labels: Started, Deadline, Finished.
- Status is a dot plus a text label. No status chip in tables, headers, or task
  views. Chips exist only as removable filter chips.
- Derived status: one info icon next to the status in the page header, tooltip
  "Computed from child items". Do not repeat the marker on every row.
- Destructive dialogs name the object and the cascade counts.
- Empty states have real copy, never "No data".
- Times use 24-hour format, for example `29 Jan 2026, 14:20`.
- Logs are one chronological timeline with a type filter, never four tabs.

## Handoff requirements

- Variables for color, space, radius, and control heights.
- Text styles for all typography.
- No detached instances.
- `07 Handoff` page: component inventory, spacing rules, breakpoints, plus every
  decision made during design not covered by the briefs.
- Annotations:
  - Task detail: attachment placement above logs + `Cmd/Ctrl+V` paste, timeline filter types, auto completion timestamp, attachment limit 10 MB and allowed types, preview behavior.
  - Board: full-width container, collapsible Backlog/Done rails, drag behavior, auto `completed_at` on Done, status menu and move up/down alternative.
  - Calendar: filter behavior, level letters M/S/T, status bar on entry.
  - Mobile: bottom tab bar destinations (Today, List, Calendar, Search) + Settings in Today top bar, back behavior, board hidden below 768.
  - Lists: row hover reveals secondary actions; primary action always visible.
- Export one screenshot per frame to `docs/design/screenshots/` after approval.
- Produce `docs/design/tokens.json` in the flat format defined in
  `08-design-system.md`.

## Figma session workflow

1. Create or open the file, then create a session for it before any write.
2. Search the design system and libraries first. Reuse where a match exists.
3. Build `01 Foundations`, then `02 Components`, then screens.
4. Order: desktop, tablet, mobile, dialogs and states.
5. Verify every screen against `03-ui-screens.md`. Anything missing must be
   listed on `07 Handoff` as deferred with a reason.
6. Export screenshots and tokens. Update `08-design-system.md` if a value
   changed during the session.

## Design phase gate

- All frames exist, dark, named by convention.
- No frame at 834 or any light-mode screen.
- Component sets complete for the variants listed.
- No drawer and no floating action button anywhere.
- Status shown as dot plus label, chips only in filters.
- Logs shown as one timeline with a filter, not tabs.
- Board absent from mobile, present at 768 and 1440.
- Overdue, blocked, empty, loading, error visible.
- Contrast checked: body text and status labels >= 4.5:1, focus ring visible.
- `tokens.json` resolves for dark and includes provisional light values.
- Handoff page complete.
