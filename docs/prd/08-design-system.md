# 08 - Design System

Contract for the Figma phase and the slicing phase. Design values, component
mapping to shadcn/ui, demo content, and token export format.

## Principles

1. One semantic token layer. No primitive color ramps in the design file.
2. Dark is the only mode designed. Light values exist as provisional tokens.
3. Every Figma component maps to one shadcn/Radix primitive or one code
   component. No orphan components.
4. Values live in Figma variables and in `docs/design/tokens.json`. Code reads
   `tokens.json`, not screenshots.
5. Density is comfortable: rows 36-40px, body 14px.
6. Lists and tables for comparable data. Cards are not a container default.
7. Status is a dot plus a text label. Chips exist only as interactive filters.
8. No gradient, glass, glow, emoji, or nested card. Two surface levels maximum.

## Token architecture

```
Figma variable        CSS custom property        Tailwind usage
surface/base     ->   --color-surface-base   ->  bg-surface-base
text/primary     ->   --color-text-primary   ->  text-text-primary
status/blocked/bg->   --color-status-blocked-bg -> bg-status-blocked-bg
space/4          ->   --spacing (4px unit)   ->  p-4 = 16px
radius/card      ->   --radius-card          ->  rounded-card
```

Rules:

- Figma variable names use `/` group separators.
- CSS names replace `/` with `-` and prefix `--color-` for colors.
- Spacing follows a 4px base, so Figma `space/4` equals Tailwind `p-4`.
- No component uses a raw hex. No CSS file uses a value absent from
  `tokens.json`.
- Changing a token updates Figma and `tokens.json` in the same commit.

## Color - dark (canonical)

| Token | Value | Use |
|---|---|---|
| `surface/base` | `#0B0C0F` | page background |
| `surface/raised` | `#12141A` | cards, sidebar, panels |
| `surface/sunken` | `#08090C` | table header, inset areas |
| `border/subtle` | `#262B36` | dividers, card edges |
| `border/strong` | `#424A5C` | input border, selected row |
| `text/primary` | `#E6E8EC` | headings, body |
| `text/secondary` | `#A0A7B4` | metadata, labels |
| `text/muted` | `#7E8796` | timestamps, hints (>= 5.0:1 AA) |
| `text/inverse` | `#FFFFFF` | white text on solid accent and destructive fills |
| `accent/default` | `#5A5DE8` | primary button fill, active nav bar (5.04:1 with white) |
| `accent/hover` | `#4F46E5` | primary button hover fill (6.29:1 with white) |
| `accent/text` | `#818CF8` | inline links, active nav text, link hover on dark surfaces (6.17:1) |
| `accent/subtle` | `#1B1F3A` | selected row, active pill |
| `destructive/default` | `#DC2626` | destructive button fill (4.83:1 with white) |
| `destructive/text` | `#F87171` | error text, overdue label on dark surfaces (6.66:1) |
| `destructive/subtle` | `#2A1418` | destructive row background |
| `focus/ring` | `#8B93FF` | focus outline |

## Color - status

| Status | Dark bg | Dark fg | Light bg | Light fg | Meaning |
|---|---|---|---|---|---|
| backlog | `#1A1D24` | `#9AA3B2` | `#F1F3F6` | `#5B6472` | not scheduled |
| todo | `#16202E` | `#7FB2E5` | `#EAF2FB` | `#2563A8` | ready to start |
| in_progress | `#1B1F3A` | `#A5B4FC` | `#EEF0FF` | `#4338CA` | active |
| review | `#241B33` | `#C4A7F5` | `#F4EDFF` | `#7C3AED` | waiting on judgment |
| blocked | `#2E161A` | `#FF9AA8` | `#FDECEE` | `#B42332` | urgent, stuck |
| done | `#14251C` | `#7FD1A3` | `#EAF6EF` | `#1F7A4D` | finished |

Rules:

- Status color always paired with the text label. Never color alone.
- `in_progress` is accent-adjacent but distinct from `accent/default`; both are
  indigo family by intent.
- `done` is low saturation so finished work recedes.
- Overdue uses `destructive/text` for the text/badge and `destructive/subtle` for
  row tint, plus text "N days overdue". Destructive solid buttons use
  `destructive/default` with `text/inverse` (`#FFFFFF`).
- Never use `accent/default` (`#5A5DE8`) as text on dark surfaces; use
  `accent/text` (`#818CF8`) for links and inline accent text so AA contrast holds.

## Color - light (provisional)

Not designed. Values exist so tokens are complete if light mode is enabled later.
Mark as unverified in handoff.

| Token | Value |
|---|---|
| `surface/base` | `#FFFFFF` |
| `surface/raised` | `#F7F8FA` |
| `surface/sunken` | `#EEF0F4` |
| `border/subtle` | `#E2E5EA` |
| `border/strong` | `#C8CDD6` |
| `text/primary` | `#12141A` |
| `text/secondary` | `#4B5261` |
| `text/muted` | `#78808F` |
| `text/inverse` | `#FFFFFF` |
| `accent/default` | `#4F46E5` |
| `accent/hover` | `#4338CA` |
| `accent/text` | `#4F46E5` |
| `accent/subtle` | `#EEF0FF` |
| `destructive/default` | `#DC2626` |
| `destructive/text` | `#DC2626` |
| `destructive/subtle` | `#FEF2F2` |
| `focus/ring` | `#6366F1` |

## Typography

| Style | Size / line | Weight | Use |
|---|---|---|---|
| `display/32` | 32 / 40 | 600 | login product name and cover only |
| `h1/24` | 24 / 30 | 600 | page title |
| `h2/20` | 20 / 26 | 600 | section heading, empty-state titles |
| `h3/16` | 16 / 22 | 600 | card title, dialog title |
| `body/14` | 14 / 21 | 400 | default body |
| `body-sm/13` | 13 / 19 | 400 | table cells, metadata |
| `label/12` | 12 / 16 | 500 | chips, field labels, eyebrows |
| `mono/12` | 12 / 16 | 400 | timestamps, file size, ids |

- Families: Geist, Geist Mono. Fallback in code: `ui-sans-serif, system-ui` and
  `ui-monospace`.
- Tabular numerals on counts, dates, progress.
- Max line length 72 characters in descriptions.
- No italic. No underline except links on hover.

## Spacing

| Token | px | Typical use |
|---|---|---|
| `space/1` | 4 | icon-text gap |
| `space/2` | 8 | chip padding vertical |
| `space/3` | 12 | control padding vertical |
| `space/4` | 16 | card padding mobile, stack gap |
| `space/5` | 20 | card padding desktop |
| `space/6` | 24 | section gap, page padding |
| `space/8` | 32 | major section separation |
| `space/10` | 40 | page top padding |
| `space/12` | 48 | empty-state vertical rhythm |

## Radius and elevation

| Token | Value | Use |
|---|---|---|
| `radius/input` | 6 | inputs, chips, small buttons |
| `radius/card` | 10 | cards, panels, task cards |
| `radius/dialog` | 12 | dialogs, popovers, sheets |
| `radius/pill` | 999 | status pills, avatars |
| `shadow/overlay` | `0 12px 32px rgba(0,0,0,0.5)` | dialog, dropdown, sheet |

Cards use a 1px `border/subtle` and no shadow.

## Layout and breakpoints

Three breakpoints only. Design frames are 390, 768, and 1440; in code the ranges
are mobile `< 768`, tablet `768-1279`, desktop `>= 1280`.

| Breakpoint | Width | Shell |
|---|---|---|
| mobile | 390 | topbar 56, bottom tab bar 56 + safe area, padding 16 |
| tablet | 768 | rail 64, topbar 48, padding 20 |
| desktop | 1440 | sidebar 256, topbar 48, padding 24, content max 1200 |

- Desktop content is centered when viewport exceeds 1200 + shell, except
  Sub Module Board view which spans full available workspace width.
- Grid: 12 columns, 24px gutter on desktop, 16px on tablet, 12px on mobile.
- Minimum control height 32 desktop, 44 mobile.
- Board: 6 columns at 1440 (`220–260px` width, `Backlog` and `Done` collapsible
  to a `44px` vertical rail), 3 visible at 768 with horizontal scroll, hidden at
  390.
- Mobile navigation is a bottom tab bar with four destinations (`Today`,
  `List`, `Calendar`, `Search`). Settings is accessed from the `Today` top bar.
  No drawer, no floating action button.

## Component contract

| Figma component | Code base | Key variants | Behavior notes |
|---|---|---|---|
| `MT/Button` | shadcn Button (cva) | variant, size, state, icon slots | loading disables and keeps width |
| `MT/IconButton` | shadcn Button ghost | size, state | tooltip required when icon-only |
| `MT/Input` | shadcn Input | state, leading icon | error text below, not inside |
| `MT/Textarea` | shadcn Textarea | state | auto-grow up to 12 rows |
| `MT/Select` | shadcn Select | state, open | keyboard search not in v1 |
| `MT/DatePicker` | Popover + Calendar | closed, open | displays `31 Jan 2026`, stores ISO |
| `MT/SearchInput` | Input + IconButton | default, focused, query | clear button appears with text |
| `MT/SegmentedControl` | shadcn Tabs | two selected states | hidden below 768 |
| `MT/Checkbox` | shadcn Checkbox | default, checked, indeterminate | no checkbox in v1 screens except filters |
| `MT/Switch` | shadcn Switch | checked, unchecked, disabled | boolean filter toggles ("Overdue only") |
| `MT/StatusLabel` | custom | status 6, derived bool | dot 8px plus text, no chip |
| `MT/StatusFilterChip` | Badge | status 6, removable | only in filters |
| `MT/DeadlineText` | custom | none, future, today, overdue, done | words state the condition |
| `MT/ProgressBar` | shadcn Progress | 0, partial, 100, empty | label `done/total` beside it |
| `MT/MetricStrip` | custom | desktop 4 cells, mobile 2x2 | one border, no card styling |
| `MT/Breadcrumb` | shadcn Breadcrumb | depth 1-4, truncated | last item not a link |
| `MT/ModuleRow` | Table row | default, hover, overdue | drag handle plus overflow |
| `MT/TaskCard` | Card | default, overdue, blocked, dragging | whole card draggable desktop |
| `MT/TaskListRow` | Table row | default, hover, overdue | status cell opens a menu |
| `MT/AttachmentRow` | custom | image, file, uploading, error | actions on hover and focus |
| `MT/TimelineEntry` | custom | 4 types | timestamp in mono, 1px rail |
| `MT/CalendarCell` | custom grid | today, outside, overflow | max 3 entries |
| `MT/CalendarEntry` | custom | level x status | 3px status bar, prefix M/S/T |
| `MT/SearchResultRow` | custom | container, task, log | matched term `<mark>` style |
| `MT/TemplateCard` | Card | default, selected | preview tree read only |
| `MT/EmptyState` | custom | sm/md, action bool | icon 24 |
| `MT/Skeleton` | shadcn Skeleton | row, card, stat, calendar | no shimmer, static pulse |
| `MT/Toast` | Sonner | info, success, danger | bottom right desktop, top mobile |
| `MT/AppSidebar` | custom | expanded, collapsed | module expansion one level; rail shows tab initial + status dot |
| `MT/TopBar` | custom | desktop, mobile | Enter or icon click opens `/search` |
| `MT/BottomTabBar` | custom | 4 items, active | Today, List, Calendar, Search; safe area, `aria-current` |
| `MT/SettingsNav` | custom | desktop sub-nav, mobile select | 3 sections |
| `MT/KanbanColumn` | custom dnd-kit | empty, drag-over, scrolled, collapsed | add button in header; Backlog/Done collapsible to 44px rail |
| `MT/KanbanBoard` | custom dnd-kit | desktop, tablet | no mobile variant |
| `MT/TaskList` | Table | desktop, mobile card list | deadline sort default |
| `MT/LogComposer` | custom | idle, focused, submitting, error | Cmd/Ctrl+Enter submits |
| `MT/UploadDropzone` | custom | idle, drag-over, uploading, error | 10 MB, allowlist |
| `MT/Dialog` | shadcn Dialog | sm/md/lg | full-height sheet on mobile |
| `MT/ConfirmDialog` | AlertDialog | default, destructive, typing | confirms with cascade counts |
| `MT/Sheet` | shadcn Sheet | right, bottom, full | mobile navigation and filters |
| `MT/DropdownMenu` | shadcn DropdownMenu | item, destructive, separator | Radix focus rules |
| `MT/Tabs` | shadcn Tabs | underline, pill | view switch and filters only |
| `MT/Tooltip` | shadcn Tooltip | 4 sides | delay 300ms |

Interaction state matrix applied to every interactive component: default, hover,
focus-visible, active, disabled. Inputs add error. Buttons add loading.

## Component API rules

- Props in code mirror Figma properties with the same names (`variant`, `size`,
  `state` becomes CSS/HTML state, not a prop).
- Boolean properties: `derived`, `iconLeft`, `iconRight`, `showCount`.
- Slot properties: `trailing`, `footer`.
- No component accepts arbitrary color. Tone or variant only.
- Component files use kebab-case names matching `05-slicing.md`.

## Content rules

- Dates on screen: `31 Jan 2026`. In mono contexts and files: `2026-01-31`.
- Times: `29 Jan 2026, 14:20`, 24-hour.
- Numbers: no thousands separator below 1000.
- Counts: `3 tasks`, `1 task`, `0 tasks`.
- Empty states: one sentence plus one action.
- Error copy: what failed, then what to do. No blame, no exclamation marks.
- Status label set is fixed: Backlog, Todo, In Progress, Review, Blocked, Done.
- Log type labels: Obstacles, Challenges, Knowledge, Notes.

## Demo dataset

Used across every frame. Today in the design is 31 Jan 2026.

Tab: **Mobile App**

### Module: Feature Development (19 Jan - 6 Feb)

| Sub module | Dates | Task | Status | Deadline | Finished |
|---|---|---|---|---|---|
| Discovery | 19-23 Jan | Define sync retry strategy | Done | 21 Jan | 21 Jan 2026, 14:20 |
| Discovery | 19-23 Jan | Audit biometric login requirements | Done | 23 Jan | 23 Jan 2026, 10:05 |
| Implementation | 26 Jan - 4 Feb | Migrate auth to refresh token rotation | In Progress | 30 Jan | - |
| Implementation | 26 Jan - 4 Feb | Fix OTP deep link on Android 14 | Blocked | 28 Jan | - |
| Implementation | 26 Jan - 4 Feb | Add offline queue for workout logs | Todo | 4 Feb | - |
| QA | 2-6 Feb | Regression on Android 13 and 14 | Todo | 5 Feb | - |

### Module: Bug Fixes (26 Jan - 2 Feb)

| Sub module | Dates | Task | Status | Deadline | Finished |
|---|---|---|---|---|---|
| Triage | 26-27 Jan | Investigate cold start crash | Review | 29 Jan | - |
| Fix | 28-31 Jan | Fix crash when a notification opens the app | In Progress | 31 Jan | - |
| Regression | 1-2 Feb | Re-test push notification flows | Backlog | 2 Feb | - |

### Module: Refactoring (2-13 Feb)

| Sub module | Dates | Task | Status | Deadline | Finished |
|---|---|---|---|---|---|
| Plan | 2-4 Feb | Map auth module dependencies | Todo | 4 Feb | - |
| Execute | 5-9 Feb | Extract network layer | Backlog | 9 Feb | - |
| Verify | 10-12 Feb | Run smoke tests after refactor | Backlog | 12 Feb | - |

### Module: Release (9-16 Feb)

| Sub module | Dates | Task | Status | Deadline | Finished |
|---|---|---|---|---|---|
| Prep | 9-10 Feb | Prepare Play Store 3.2.0 release notes | Todo | 10 Feb | - |
| Build | 11-12 Feb | Cut release build 3.2.0 | Backlog | 12 Feb | - |
| Store Submission | 13-14 Feb | Submit to Play Store review | Backlog | 14 Feb | - |

### Module: Learning (19 Jan - 16 Feb)

| Sub module | Dates | Task | Status | Deadline | Finished |
|---|---|---|---|---|---|
| Research | 19-20 Jan | Read Android 14 foreground service changes | Done | 22 Jan | 22 Jan 2026, 09:40 |
| Spike | 3-6 Feb | Spike WorkManager for background sync | In Progress | 6 Feb | - |
| Notes | 7-8 Feb | Write notes on token rotation | Todo | 8 Feb | - |

Derived states: Implementation Blocked, Feature Development Blocked, Module Bug
Fixes Blocked, Tab Blocked (blocked dominates). Two tasks overdue: OTP deep link
(28 Jan) and cold start crash (29 Jan).

### Task detail content

Task: Fix OTP deep link on Android 14 (Blocked).

- Obstacle: "Samsung Internet drops the intent when the app is cold started.
  Reproduced on One UI 6.1." 29 Jan 2026, 11:12
- Challenge: "OTP arrives as a universal link, but the custom scheme handler wins
  on Android 14." 29 Jan 2026, 15:40
- Knowledge: "Android 14 requires verified App Links to skip the disambiguation
  dialog. `autoVerify` was missing from the manifest." 30 Jan 2026, 09:20
- Notes: "Test on a clean install before marking Done. Check both Chrome and
  Samsung Internet." 30 Jan 2026, 09:25
- Attachments: `samsung-intent-trace.png` (1.2 MB), `logcat-otp.txt` (84 KB).

### Calendar content (January 2026)

Deadlines on 21, 22, 23, 28, 29, 30, 31 Jan, plus 2 Feb shown in the trailing
week. 31 Jan has three entries and one overflow entry.

## Token export

File: `docs/design/tokens.json`. Shape:

```json
{
  "meta": { "source": "Figma - MobTrack - Product Design", "defaultMode": "dark", "version": 1 },
  "theme": { "--color-surface-base": "#0B0C0F", "...": "..." },
  "lightOverrides": { "--color-surface-base": "#FFFFFF", "...": "..." }
}
```

Rules:

- `theme` is a flat map of CSS custom property to value. Dark values.
- `lightOverrides` contains only keys whose light value differs. Provisional.
- Includes color, radius, shadow, and font tokens. Spacing stays numeric
  because Tailwind's 4px base already matches.
- Consumed by `src/app/globals.css` inside `@theme`.

## Change control

A token change requires: update Figma variable, update `tokens.json`, note the
change on the handoff page. A component change requires: update Figma component,
update the contract row in this file. A new component not in the contract is
rejected until this file lists it.
