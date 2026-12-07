# MobTrack — Complete Route & UI State Reference

Exhaustive visual and structural reference for **all routes, sub-views, breakpoints, dialogs, and states**. Built for **Stitch generation**, **Figma / OpenCode execution**, and **Next.js App Router slicing**.

Sources of truth:
- Tokens (Dark default + Light canonical): [tokens.json](file:///C:/project/project-management/docs/design/tokens.json)
- Semantic Design System: [DESIGN.md](file:///C:/project/project-management/docs/design/DESIGN.md)
- Screen Behavior & Rules: [03-ui-screens.md](file:///C:/project/project-management/docs/prd/03-ui-screens.md)
- Demo Content: [08-design-system.md](file:///C:/project/project-management/docs/prd/08-design-system.md)

---

## 1. Master Route & View Inventory

| # | Route | Screen ID | Sub-Views / Variants | Desktop (`1440×900`) | Tablet (`768×1024`) | Mobile (`390×844`) |
|---|---|---|---|---|---|---|
| 1 | `/login` | `01 Login` | Default, Invalid error alert, Loading | Centered `400px` panel | Centered `400px` panel | Full-width (`16px` margin) |
| 2 | `/` | `02 Today` | Populated, Empty account onboarding | `256px` sidebar + 2-col content | `64px` rail + 2-col | `56px` topbar (Settings gear) + `2×2` strip + stacked |
| 3 | `/tabs` | `02b Tabs` | Populated, Empty tabs | Table rows (7 cols) | Table rows (fewer cols) | Card rows + bottom bar |
| 4 | `/tabs/[tabId]` | `03 Tab detail` | Populated, Empty tab, Not found | Module table rows (7 cols) | Module table rows | Card rows + back button |
| 5 | `/tabs/[tabId]/modules/[moduleId]` | `04 Module detail` | Populated (+ deadline hint), Empty module, Not found | Sub-module rows + status line | Sub-module rows | Card rows + status line |
| 6A | `/tabs/.../sub-modules/[subModuleId]?view=board` | `05 Sub Module - Board` | 6 cols (`Backlog/Done` collapsible), Dragging, Empty col | Full-width 6 cols (`220–260px`) | 3 cols visible + inner scroll | **Not available** (redirects to List) |
| 6B | `/tabs/.../sub-modules/[subModuleId]?view=list` | `06 Sub Module - List` | Table / Card rows, Empty sub module | 6-col table + footer add row | 4-col table (hides Finished & Files) | Card rows, no View switch |
| 7 | `/tasks/[taskId]` | `07 Task detail` | Read, Edit Desc, Attachment Upload/Preview, Log Filters, Not found | `720px` main + `280px` right rail | Fluid main + `240px` right rail | Single col + collapsible meta + sticky composer bar |
| 8 | `/calendar` | `08 Calendar` | Month grid / Agenda, `+N more` popover, Filters, Empty month | 7-col Mon–Sun grid + popovers | 7-col Mon–Sun grid + popovers | Sticky-date Agenda list + Filters sheet |
| 9 | `/search` | `09 Search` | Hint (`< 2` chars), Results (`"crash"`), Filter-only (`?overdue=true`), Empty match | Grouped sections + inline filters | Grouped sections + inline filters | Filters button opening sheet + stacked rows |
| 10A | `/settings?section=account` | `10a Settings - Account` | Email, Appearance (`Dark \| Light`), Change password, Sign out | `200px` sub-nav + `640px` panel | `200px` sub-nav + fluid panel | Top `Select` switcher + single column |
| 10B | `/settings?section=templates` | `10b Settings - Templates` | Starter template cards + tree preview | `200px` sub-nav + template cards | `200px` sub-nav + template cards | Top `Select` switcher + stacked cards |
| 10C | `/settings?section=data` | `10c Settings - Data` | Export (`.zip` / `.json`), Import (`Replace` / `Merge`), Danger Zone | `200px` sub-nav + 3 ruled blocks | `200px` sub-nav + 3 ruled blocks | Top `Select` switcher + 3 ruled blocks |

### Calendar Prefix & Level Legend
- `M` (mono muted) = **Module** deadline
- `S` (mono muted) = **Sub Module** deadline
- `T` (mono muted) = **Task** deadline

---

## 2. Detailed Route Specifications

### Route 1: `/login` (`01 Login`)
- **Shell:** None (no sidebar, no top bar, no bottom tab bar). Centered on `surface/base`.
- **Panel:** `400px` max width (`surface/raised`, `1px` `border/subtle`, `12px` radius, `24px` padding). Mobile: full width minus `16px` horizontal margins.
- **Elements (top to bottom):**
  1. `"MobTrack"` (`display/32`, `text/primary`)
  2. `"Personal workspace for solo mobile development."` (`body-sm/13`, `text/muted`)
  3. Inline error banner (`role="alert"`, `destructive/subtle` bg, `destructive/text`, visible only on invalid credentials: `"Invalid email or password."`)
  4. `Email` label (`label/12`) + input (`height: 36px` desktop / `44px` mobile)
  5. `Password` label (`label/12`) + input with show/hide eye icon button
  6. Primary button `"Sign in"` (`accent/default` fill, `#FFFFFF` text, full width)
- **Forbidden:** No "Sign up", no "Forgot password", no OAuth/social buttons, no decorative illustration.

---

### Route 2: `/` (`02 Today`)
- **Top Bar:** Breadcrumb `"Today"` (Desktop/Tablet); Mobile shows `"MobTrack"` left + `Settings` gear icon button right (links to `/settings`). Primary CTA right on Desktop/Tablet: `"+ New tab"`.
- **Page Header:** `"Today"` (`h1/24`) left; `"Sat, 31 Jan 2026"` (`mono/12`, `text/muted`) right.
- **Section 1 — Metric Strip:** Single bordered container (`surface/raised`, `1px` `border/subtle`, `6px` radius) split into 4 equal cells (`2×2` on Mobile) by `1px` rules. Each cell is a clickable link to `/search` with matching filters:
  - `Active` → `15` → links to `/search?status=todo,in_progress,review,blocked`
  - `Overdue` → `2` → links to `/search?overdue=true`
  - `Due this week` → `4` → links to `/search?from=2026-01-26&to=2026-02-01`
  - `Done this week` → `3` → links to `/search?status=done&from=2026-01-26&to=2026-02-01`
- **Desktop 2-Column Body (`65% / 35%`, `24px` gap; stacked on Tablet/Mobile):**
  - **Left Column:**
    1. **Needs attention (5):** Grouped by `Overdue` (2px `destructive/text` left border), `Blocked`, `Due this week` (empty groups omitted, max 5 rows per group + `"View all N"`). Each row has: **inline clickable status menu button (`StatusLabel`)**, `14px` task title link, `12px` muted path (`Tab / Module / Sub Module`), and right-aligned deadline text.
    2. **In progress (3):** Tasks in `In Progress` or `Review`, max 5 rows, same row layout with inline status menu.
  - **Right Column (unboxed sections separated by `1px` rules):**
    1. **By tab:** `"Mobile App"` row with derived `StatusLabel` (`Blocked`), `ProgressBar`, `"3/18"` (`17%`).
    2. **Recently finished:** Last 5 done tasks (`"Define sync retry strategy · 21 Jan 2026, 14:20"` in `mono/12`).
    3. **Latest knowledge:** Last 3 `knowledge` log entries (2-line clamped body + task title & date meta).
- **Empty Account State:** Replaces metric strip and columns with 1 clean centered/aligned panel: `h2/20` `"Start with a tab. Modules and tasks live inside it."` + Primary `"Create tab"` + Secondary `"Use Mobile App template"`.

---

### Route 3: `/tabs` (`02b Tabs overview`)
- **Purpose:** Top-level list of all Tabs (primary entry point on Mobile via bottom tab bar `Tabs`; also accessible from Desktop sidebar `"Tabs"` header).
- **Page Header:** Breadcrumb `"Today / Tabs"`, Title `"Tabs"` (`h1/24`), Meta `"1 tab · 18 tasks"`, Primary `"+ New tab"`.
- **Content (Desktop/Tablet Table; Mobile Card Rows):**
  - Columns: `Name` (drag handle + `14px` title + `1-line` muted description), `Status` (derived dot + label), `Progress` (bar + `3/18`), `Items` (`5 modules`), `Overdue` (`2 overdue` in `destructive/text`), `Updated` (hidden `< 1280px`), `Actions` (`...` menu: Rename, Move up/down, Export this tab, Delete tab).
- **Empty State:** `"No tabs yet."` + Primary `"Create tab"` + Secondary `"Use Mobile App template"`.

---

### Route 4: `/tabs/[tabId]` (`03 Tab detail`)
- **Page Header:** Breadcrumb `"Today / Mobile App"`, inline-editable Title `"Mobile App"`, Meta `"Blocked (info icon) · 3/18 tasks (17%) · 5 modules"`, Primary `"+ New module"`, Overflow `"Export this tab"`, `"Delete tab"`.
- **Content:** Module list rows (same 7-column structure as `/tabs`; `Items` shows `3 sub modules`).
  - Demo rows: `Feature Development` (Blocked, `2/6`, `6 Feb 2026`, overdue highlight), `Bug Fixes` (Blocked, `0/3`, `2 Feb 2026`, overdue highlight), `Refactoring` (Todo, `0/3`, `13 Feb 2026`), `Release` (Todo, `0/3`, `16 Feb 2026`), `Learning` (In Progress, `1/3`, `16 Feb 2026`).
- **Empty State:** `"No modules in this tab yet."` + Primary `"New module"` + Secondary `"Apply Mobile App template"`.

---

### Route 5: `/tabs/[tabId]/modules/[moduleId]` (`04 Module detail`)
- **Page Header:**
  - Breadcrumb `"Today / Mobile App / Feature Development"`
  - Inline-editable Title `"Feature Development"`
  - Meta `"Blocked (info icon) · 2/6 tasks (33%) · Started 19 Jan 2026 · Deadline 6 Feb 2026 · 6 tasks"`
  - Optional warning line (only when a child deadline exceeds module deadline): `"Latest child due 10 Feb 2026, after this module deadline."` (muted warning text, not a banner)
  - Status summary line: `"2 todo · 1 in progress · 1 blocked · 2 done"` (plain text, not clickable, no pills)
  - Primary `"+ New sub module"`, Overflow `"Edit details"`, `"Move to another tab"`, `"Delete"`.
- **Content:** Sub Module list rows (`Discovery`, `Implementation`, `QA`). Row overflow: `Edit`, `Move to another module`, `Move up/down`, `Delete`.
- **Empty State:** `"No sub modules yet."` + Primary `"New sub module"`.

---

### Route 6A: `/tabs/[tabId]/modules/[moduleId]/sub-modules/[subModuleId]?view=board` (`05 Sub Module - Board`)
- **Availability:** Desktop (`>= 1280px`) and Tablet (`768–1279px`) only. Mobile (`< 768px`) forces List view.
- **Page Header:** Breadcrumb (4 levels), inline-editable Title `"Implementation"`, Meta `"Blocked (info icon) · 0/3 tasks (0%) · Started 26 Jan 2026 · Deadline 4 Feb 2026 · 1 overdue"`, Primary `"+ New task"`, Overflow `"Edit details"`, `"Delete"`.
- **Toolbar (`40px`):** Left: `SegmentedControl` (`[Board] | List`); Right: `Select` (`Sort: Manual (Position) | Deadline | Status | Updated`).
- **Board Layout:**
  - **Desktop:** Full available workspace width (breaks out of `1200px` cap), `12px` gaps, 6 columns (`220–260px` wide). `Backlog` and `Done` columns have a collapse button to shrink to a `44px` vertical rail (label + count).
  - **Tablet:** 3 columns visible with horizontal scroll inside the board container.
  - **Column Header:** Status dot + label + tabular count + optional collapse button + `"+"` icon button (`"Add task in <status>"`).
  - **Task Card (`MT/TaskCard`):** `surface/raised`, `10px` radius, `1px` `border/subtle`, no shadow. Shows title (`14px` medium), deadline (`12px`, `destructive/text` + 2px left border if overdue), log count + attachment count with icons, `"..."` menu (`Open`, `Edit`, `Move to status`, `Move up`, `Move down`, `Delete`). **No description snippet.**
  - **Empty Column:** Dashed `1px` `border/subtle` dropzone with `"No tasks"` + `"+"` button.

---

### Route 6B: `/tabs/[tabId]/modules/[moduleId]/sub-modules/[subModuleId]?view=list` (`06 Sub Module - List`)
- **Availability:** All breakpoints (default on Mobile; Mobile hides `[Board | List]` segmented control).
- **Desktop Table (`36px` `surface/sunken` header, `44px` rows):** Columns `Task`, `Status` (inline dropdown button), `Deadline`, `Finished` (`mono/12` + muted `auto`), `Logs` (icon + count), `Files` (icon + count), plus `Actions` menu. Footer row: `"+ Add task"`.
- **Tablet Table:** Hides `Finished` and `Files` columns.
- **Mobile (`< 768px`):** Stacked card rows (`surface/raised`, `1px` `border/subtle`, `6px` radius, `44px+` touch targets) showing title, inline `StatusLabel`, deadline, log & file counts, and `"..."` menu.
- **Empty State:** `"No tasks yet."` + Primary `"New task"`.

---

### Route 7: `/tasks/[taskId]` (`07 Task detail`)
- **Layout:**
  - **Desktop:** `720px` left content + `280px` right metadata rail (`32px` gap).
  - **Tablet:** Fluid left content + `240px` right metadata rail (`24px` gap).
  - **Mobile:** Single column; collapsible metadata summary row under title (`Status · Deadline · Chevron`); sticky bottom `"Add entry"` bar visible only when LogComposer is focused.
- **Header:** Breadcrumb to Sub Module, editable `h1/24` title `"Fix OTP deep link on Android 14"`, right `StatusLabel` dropdown (`Blocked`) + `"..."` overflow (`Delete task`), mono timestamp subtitle (`Created 26 Jan 2026, 09:00 · Updated 30 Jan 2026, 09:25`).
- **Content Column Order (strict):**
  1. **Description:** Read mode + `"Edit"` button (or `"Add a description"` when empty); Edit mode shows `Textarea` + `"Save"` / `"Cancel"`.
  2. **Attachments:** Heading `"Attachments (2)"` + helper `"PNG, JPG, WebP, GIF, PDF, TXT, JSON · Max 10 MB · Paste image with Cmd/Ctrl+V"` + `"Add files"` button + inline drag-over dropzone. File rows (`40px` image thumbnail or file icon, file name, `PNG · 1.2 MB` mono meta, download + delete actions; upload progress bar / error retry row state). Clicking image opens `Attachment preview` modal.
  3. **Logs:** Segmented filter (`All (4) | Obstacles (1) | Challenges (1) | Knowledge (1) | Notes (1)`), top `LogComposer` (Type `Select` + `Textarea` + `"Add entry"`, `Cmd/Ctrl+Enter` submits), chronological unboxed timeline with `1px` vertical left rule. Desktop reveals Edit/Delete on hover/focus; Tablet & Mobile show an always-visible `"..."` menu button. Empty filter: `"No entries of this type yet."`
- **Right Metadata Rail (definition list with `1px` horizontal rules, NO cards):** Status (menu), Started (`26 Jan 2026`), Deadline (`28 Jan 2026 · 3 days overdue`), Finished (`—` + `auto on Done`), Parent links (`Tab: Mobile App`, `Module: Feature Development`, `Sub Module: Implementation`).
- **Not Found State:** `"Task not found"` + button back to Sub Module / Today.

---

### Route 8: `/calendar` (`08 Calendar`)
- **Desktop & Tablet:**
  - `48px` Toolbar: `<`, `>`, `"January 2026"`, `"Today"` button on left; `"Filters"` popover button on right (`Tab`, `Level`, `Status` with Done hidden by default, `"Overdue only"` `Switch`). Applied filters render as removable `StatusFilterChip` pills below toolbar.
  - 7-column Mon–Sun month grid (`1px` gap borders). Today cell (`31 Jan 2026`) has `1px` `accent/default` outline. Out-of-month dates muted.
  - Up to 3 entries per cell: `3px` status left bar, mono prefix `M` / `S` / `T`, single-line truncated title. `4+` items show `"+N more"` link opening day overflow popover.
  - Empty month: grid remains with centered `"Nothing due this month."`
- **Mobile (`390px`):** Month navigation + `"Filters"` button (opens full-height `Sheet / Mobile Filters`), followed by **Agenda List** grouped by `28px` sticky date headers (`28 Jan 2026`, `29 Jan 2026`, etc.), each `64px` card showing level badge (`Module` / `Sub Module` / `Task`), title, status dot + label, and path.

---

### Route 9: `/search` (`09 Search`)
- **Header & Controls:** Autofocused `SearchInput` (`q` param, `250ms` debounce, clear button). Below on Desktop/Tablet: `Select` controls (`Level`, `Tab`, `Status`), `"Overdue only"` `Switch`, and `"Clear filters"` (shown only when active). Mobile collapses filters into a `"Filters"` button opening a sheet.
- **States:**
  1. **Initial (`q < 2` chars AND no filters active):** Hint `"Type at least 2 characters or select a filter."`, zero results, zero network calls.
  2. **Query results (e.g. `q=crash`) or Filter-only results (e.g. `?overdue=true` from Today MetricStrip):** Grouped plain-row sections (`Tabs`, `Modules`, `Sub Modules`, `Tasks`, `Logs`) with count in section header, `<mark>` emphasis on matched text, path in `12px` muted, status dot + label, deadline. Log results show log type label, date, and 2-line snippet.
  3. **100-result cap:** Footer note `"Showing first 100 results."`
  4. **Empty match:** `"No matches for <query>."` + `"Clear filters"` button if filters are active.

---

### Route 10A/10B/10C: `/settings` (`10 Settings`)
Desktop & Tablet use a `200px` left sub-nav (`Account`, `Templates`, `Data`) + `640px` right panel; Mobile uses a top `Select` dropdown to switch between the 3 sections. All sections are separated by `1px` rules (no cards).

1. **10a Account (`/settings?section=account`):**
   - **Account email:** Read-only email input (`solo.dev@example.com`).
   - **Appearance:** Segmented control `[Dark | Light]` (`Dark` default, persists across reloads).
   - **Change password:** `Current password`, `New password` (min 12 chars), `Confirm password`, `"Update password"` button.
   - **Session:** Secondary `"Sign out"` button.
2. **10b Templates (`/settings?section=templates`):**
   - Heading `"Starter templates"` + description.
   - `TemplateCard` for `"Mobile App"`: title, 1-line description, read-only nested preview of 5 Modules (`Feature Development`, `Bug Fixes`, `Refactoring`, `Release`, `Learning`) and 15 Sub Modules, plus `"Apply to new tab"` button.
3. **10c Data (`/settings?section=data`):**
   - **Export block:** `"Download Markdown (.zip)"` (1 zip containing 1 `.md` per tab) and `"Download JSON"` (full dataset backup), with 1-line description each.
   - **Import block:** JSON file picker (`max 25 MB`), mode radio (`Merge` vs `Replace all data`), warning text, `Confirm` text input requiring `"IMPORT"` when `Replace` is selected, `"Import dataset"` button, plus summary result panel (`inserted` / `skipped` counts and missing attachment paths).
   - **Danger zone block:** `"Delete all data"` destructive button (`destructive/default`), requiring confirmation modal with `"DELETE"` typed.

---

## 3. Complete Dialogs, Popovers & System States (`06 Dialogs & States`)

| # | Overlay / State | Trigger | Key Elements |
|---|---|---|---|
| 1 | `Dialog / New Tab` | `+ New tab` button | `Title`, `Description`, Checkbox `"Start from template"` + Template select |
| 2 | `Dialog / New Module` | `+ New module` button | `Title`, `Description`, `Started` + `Deadline` date pickers |
| 3 | `Dialog / New Sub Module` | `+ New sub module` button | `Title`, `Description`, `Started` + `Deadline` date pickers |
| 4 | `Dialog / New Task` | `+ New task` / column `+` | `Title`, `Status` select, `Started` + `Deadline` date pickers, `Description` |
| 5 | `Dialog / Delete Cascade` | `Delete tab/module/sub/task` | Cascade summary counts (`"Deleting Module X also deletes 3 sub modules, 12 tasks, 8 log entries, and 2 attachments."`), Cancel (focused), destructive `"Delete ..."` |
| 6 | `Dialog / Delete All Data` | Settings Danger Zone | Cascade summary + required text input `"DELETE"` + destructive confirm |
| 7 | `Dialog / Apply Template` | Template `"Apply to new tab"` | Custom Tab Title input + read-only 5×3 tree preview + `"Create tab"` |
| 8 | `Dialog / Attachment Preview` | Click image attachment row | Full image preview, filename + size in mono, `"Download"`, `"Close"` |
| 9 | `Popover / Calendar Filters` | Calendar `"Filters"` (Desktop/Tablet) | Tab select, Level checkboxes (`M/S/T`), Status checkboxes (`Done` off), `"Overdue only"` Switch |
| 10 | `Popover / Calendar Day Overflow` | `"+N more"` on Calendar cell | Date heading + scrollable list of all entries for that day |
| 11 | `Sheet / Mobile Filters` | `"Filters"` on Mobile Calendar / Search | Full-height mobile sheet (`390×844`) with sticky `"Apply filters"` footer |
| 12 | `State / Empty Today` | 0 tabs in DB | Single onboarding panel (`Create tab` + `Use Mobile App template`) |
| 13 | `State / Empty Sub Module` | 0 tasks in Sub Module | `"No tasks yet."` + `"New task"` |
| 14 | `State / Loading Skeletons` | Route loading | Static-pulse skeletons matching Today strip+rows and 6-col Board |
| 15 | `State / Error Retry` | Fetch failure | Inline error panel describing what failed + `"Retry"` button |
| 16 | `Toast / Success & Error` | Mutations | Bottom-right desktop / Top mobile, `4s`, dismissible |
