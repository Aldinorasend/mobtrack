# OpenCode Execution Guide — MobTrack Figma & Prototype

Strict, step-by-step instructions for OpenCode to build the MobTrack design system, separated device pages (`Desktop Website`, `Tablet`, `Mobile`), and interactive prototypes in Figma **without hallucinating**.

- **Target Figma File:** `https://www.figma.com/design/BgZRR0Lhhc43Az1VNUKjlF/Project-Management?node-id=18-2`
- **Source Files to Read First:**
  1. [tokens.json](file:///C:/project/project-management/docs/design/tokens.json) — exact Dark & Light colors, radii, shadows, typography scale.
  2. [routes-reference.md](file:///C:/project/project-management/docs/design/routes-reference.md) — complete route, sub-view, dialog, and state reference across all breakpoints.
  3. [03-ui-screens.md](file:///C:/project/project-management/docs/prd/03-ui-screens.md) — exact screen structures, layout constraints, interactions.
  4. [04-figma-brief.md](file:///C:/project/project-management/docs/prd/04-figma-brief.md) — page list, frame naming, component variants.
  5. [08-design-system.md](file:///C:/project/project-management/docs/prd/08-design-system.md) — component contract & verbatim Demo Dataset.

---

## 1. Anti-Hallucination Rules (Mandatory)

OpenCode **must** obey every rule below. If a Figma MCP tool cannot perform a step, report the exact blocker instead of faking or skipping it.

1. **Inspect before writing:** Always read the existing pages and nodes around `node-id=18-2` first so existing frames/pages are reused or organized cleanly without creating duplicates.
2. **Work one step / one page at a time:** Finish and verify each step (`Foundations` → `Components` → `Desktop Website` → `Tablet` → `Mobile` → `Dialogs & States` → `Prototype Wiring`) before moving to the next. Never generate all pages in a single rushed pass.
3. **Never mix device viewports on one page:**
   - `03 Desktop Website` contains **only** `1440 × 900` frames.
   - `04 Tablet` contains **only** `768 × 1024` frames.
   - `05 Mobile` contains **only** `390 × 844` frames.
4. **Never invent colors, radii, fonts, or shadows:** Use only values from `docs/design/tokens.json`. Bind every fill, stroke, and text color to Figma Variables (`color` collection with `Dark` and `Light` modes) rather than raw hex codes.
5. **Dual-mode variables (`Dark` + `Light`):**
   - `Dark` is the default mode on all screen pages. Both Dark and Light tokens in `tokens.json` are canonical and WCAG AA verified (never mark Light as provisional in Handoff).
   - Create `Light` verification frames on `03 Desktop Website` for the 4 core screens (`01 Login`, `02 Today`, `05 Sub Module - Board`, `07 Task detail`) with the `Light` variable mode explicitly applied.
   - Calendar level prefixes are strictly defined as: `M` = Module, `S` = Sub Module, `T` = Task.
6. **Zero AI-slop:**
   - NO gradients, NO glassmorphism/blur, NO neon glow, NO 3D/decorative illustrations, NO emojis (use Lucide-style 1.75px stroke icons only).
   - NO cards nested inside cards (max 2 surface levels).
   - NO 4 separate metric stat cards on Today (use 1 unified horizontal strip divided by 1px vertical rules).
7. **Status formatting rule:** Status is **always** an `8px` colored dot + `13px` plain text label (`Backlog`, `Todo`, `In Progress`, `Review`, `Blocked`, `Done`). **Never** render status as pill badges in headers, tables, or task cards (pills are allowed only as removable filter chips).
8. **Mobile (`390 × 844`) strict constraints:**
   - Bottom tab bar (`56px`) has **4 items only**: `Today`, `List`, `Calendar`, `Search`.
   - `Today` top bar (`56px`) has `"MobTrack"` on left and `Settings` gear icon on right (no back button on root `Today`).
   - Nested mobile screens have `Back` chevron + title + `...` overflow on top bar.
   - **NO** hamburger drawer, **NO** floating action button (FAB), **NO** Kanban board (Sub Module is **List-only** on mobile).
9. **Task detail (`07 Task detail`) strict order & format:**
   - Section order: `Description` → `Attachments` (compact rows + `Cmd/Ctrl+V` hint) → `Logs`.
   - `Logs` is **one chronological timeline** (newest first) with a segmented type filter (`All | Obstacles | Challenges | Knowledge | Notes`). **Never** build 4 separate log tabs.
10. **No Lorem Ipsum:** Use the exact demo data from `08-design-system.md` (e.g., `"Mobile App"`, `"Feature Development"`, `"Fix OTP deep link on Android 14"`, `"Investigate cold start crash"`, `"Sat, 31 Jan 2026"`).

---

## 2. Step-by-Step Execution Workflow

### Step 1 — Inspect File & Align Pages
Create/verify these 8 pages in exact order:
1. `00 Cover`
2. `01 Foundations`
3. `02 Components`
4. `03 Desktop Website`
5. `04 Tablet`
6. `05 Mobile`
7. `06 Dialogs & States`
8. `07 Handoff`

### Step 2 — Build `01 Foundations` (Variables & Styles)
- Variable Collection **`color`** with 2 modes: **`Dark`** (default) and **`Light`**, populated 1:1 from `docs/design/tokens.json` (`theme` -> `Dark`, `lightOverrides` -> `Light`).
- Variable Collection **`space`**: `1=4, 2=8, 3=12, 4=16, 5=20, 6=24, 8=32, 10=40, 12=48`.
- Variable Collection **`radius`**: `input=6, card=10, dialog=12, pill=999`.
- Text Styles: `Geist` (fallback `Inter` only if Geist unavailable in Figma) & `Geist Mono` (fallback `Roboto Mono`): `display/32` (Login/Cover only), `h1/24`, `h2/20`, `h3/16`, `body/14`, `body-sm/13`, `label/12`, `mono/12`.

### Step 3 — Build `02 Components`
Build reusable Auto Layout component sets with `MT/` prefix matching `04-figma-brief.md` and `08-design-system.md`:
- Controls: `MT/Button` (primary, secondary, ghost, destructive), `MT/IconButton`, `MT/Input`, `MT/Textarea`, `MT/Select`, `MT/SearchInput`, `MT/SegmentedControl`, `MT/Checkbox`, `MT/Switch`.
- Data display: `MT/StatusLabel` (6 statuses × derived bool), `MT/StatusFilterChip`, `MT/DeadlineText`, `MT/ProgressBar`, `MT/MetricStrip` (4-col desktop / 2×2 mobile), `MT/Breadcrumb`, `MT/TaskCard`, `MT/TaskListRow`, `MT/AttachmentRow`, `MT/TimelineEntry`, `MT/CalendarCell`, `MT/CalendarEntry`.
- Navigation & Shell: `MT/AppSidebar` (256px expanded + 64px rail), `MT/TopBar` (desktop & mobile variants), `MT/BottomTabBar` (Today, List, Calendar, Search), `MT/KanbanColumn` (normal, empty, collapsible `44px` rail for Backlog/Done).

### Step 4 — Build `03 Desktop Website` (`1440 × 900`)
Arrange frames in a neat grid (e.g., 1600px horizontal spacing, 1000px vertical row spacing).
All frames except `01 Login` use the `256px` left sidebar + `48px` top bar (`Breadcrumb | 240px Search | Primary CTA`):

**Row 1 — Core & Hierarchy (Dark):**
1. `Screen / 01 Login / desktop` — centered `400px` card, `"MobTrack"` (32px), Email + Password + full-width `"Sign in"` button.
2. `Screen / 02 Today / desktop` — `"Today"` + `"Sat, 31 Jan 2026"`, 4-cell `MetricStrip` (`Active: 15 | Overdue: 2 | Due this week: 4 | Done this week: 3`), Left (`Needs attention (5)` with Overdue + Due this week rows having inline status menus; `In progress`), Right (`By tab`, `Recently finished`, `Latest knowledge`).
3. `Screen / 02b List / desktop` — List table (`Mobile App`, Blocked, `3/18`, 5 modules, 2 overdue). Table columns are fixed width so the table is wider than the content area and scrolls horizontally; the `Actions` column sits past the right edge until scrolled.
4. `Screen / 03 Tab detail / desktop` — `Mobile App` header + 7-column module list (`Feature Development`, `Bug Fixes`, `Refactoring`, `Release`, `Learning`).
5. `Screen / 04 Module detail / desktop` — `Feature Development` header + task status summary line + sub-module list (`Discovery`, `Implementation`, `QA`).

**Row 2 — Work & Views (Dark):**
6. `Screen / 05 Sub Module - Board / desktop` — `Implementation`, `[Board | List]` switch, `Sort: Manual (Position)`, full-width 6 columns (`220–260px` wide; `Backlog` and `Done` show collapse icon), `"Fix OTP deep link on Android 14"` in `Blocked` column.
7. `Screen / 06 Sub Module - List / desktop` — `Implementation`, `[Board | List]` switch (`List` active), `Sort: Deadline`, task table + `"+ Add task"` footer row.
8. `Screen / 07 Task detail / desktop` — `"Fix OTP deep link on Android 14"`, `720px` content (`Description` -> `Attachments (2)` -> `Logs (4)` timeline) + `280px` right metadata rail.
9. `Screen / 08 Calendar / desktop` — January 2026 Mon–Sun grid, `M/S/T` entries, `31 Jan` cell with 3 items + `"+1 more"`.
10. `Screen / 09 Search / desktop` — Query `"crash"`, `Level/Tab/Status` selects + `"Overdue only"` `Switch`, grouped results (`Tasks (2)`, `Logs (1)`).
11. `Screen / 10a Settings - Account / desktop` — Left `200px` sub-nav (`Account` active, `Templates`, `Data`) + right `640px` panel (`Email`, `Appearance: Dark | Light`, `Change password`, `Sign out`).
12. `Screen / 10b Settings - Templates / desktop` — `Templates` active, `Mobile App` starter card with 5×3 read-only tree preview + `"Apply to new tab"`.
13. `Screen / 10c Settings - Data / desktop` — `Data` active, 3 ruled blocks: Export (`.zip` / `.json`), Import (`Merge` / `Replace` + `IMPORT` confirm), Danger zone (`Delete all data`).

**Row 3 — Light Mode Verification (apply `Light` variable mode on these 4 frames):**
14. `Screen / 01 Login / desktop (Light)`
15. `Screen / 02 Today / desktop (Light)`
16. `Screen / 05 Sub Module - Board / desktop (Light)`
17. `Screen / 07 Task detail / desktop (Light)`

### Step 5 — Build `04 Tablet` (`768 × 1024`)
Permanent `64px` left icon rail (monogram badges + status dots for the tab list) + `48px` top bar (plus `01 Login` centered without shell):
1. `Screen / 01 Login / tablet`
2. `Screen / 02 Today / tablet`
3. `Screen / 02b List / tablet` (or `02b Tabs / tablet` matching `routes-reference.md`)
4. `Screen / 03 Tab detail / tablet`
5. `Screen / 04 Module detail / tablet`
6. `Screen / 05 Sub Module - Board / tablet` — 3 Kanban columns visible (`Todo`, `In Progress`, `Review` or `Blocked`) with horizontal inner scroll container.
7. `Screen / 06 Sub Module - List / tablet` — 4-column table (hides Finished & Files).
8. `Screen / 07 Task detail / tablet` — content + `240px` right metadata rail; `TimelineEntry` shows persistent `...` action menu.
9. `Screen / 08 Calendar / tablet` — 7-column Mon–Sun grid.
10. `Screen / 09 Search / tablet` — search input + inline filters + grouped results.
11. `Screen / 10 Settings / tablet` — `200px` sub-nav + fluid panel.

### Step 6 — Build `05 Mobile` (`390 × 844`)
`56px` top app bar + `56px` bottom tab bar (`Today`, `List`, `Calendar`, `Search`):
1. `Screen / 01 Login / mobile`
2. `Screen / 02 Today / mobile` — `"MobTrack"` + `"Settings"` gear on top bar, `2×2` MetricStrip, stacked `Needs attention` & `In progress`, then `By tab`, `Recently finished`, `Latest knowledge`.
3. `Screen / 02b List / mobile` — stacked card rows (`Mobile App`), `+ New tab` top-bar icon.
4. `Screen / 03 Tab detail / mobile` — stacked module card rows.
5. `Screen / 04 Module detail / mobile` — stacked sub-module card rows.
6. `Screen / 06 Sub Module - List / mobile` — **List-only** card rows (no Board/List switch, no Kanban).
7. `Screen / 07 Task detail / mobile` — collapsible metadata summary under title, then `Description` → `Attachments` → `Logs` (`...` menu visible on log entries).
8. `Screen / 08 Calendar / mobile` — Agenda list grouped by sticky date headers + `"Filters"` button.
9. `Screen / 09 Search / mobile` — Search input + `"Filters"` button + stacked results.
10. `Screen / 10 Settings / mobile` — Top `Select` section switcher (`Account / Templates / Data`) + Appearance `Dark | Light`.

### Step 7 — Build `06 Dialogs & States`
Include the complete set from `docs/design/routes-reference.md` Section 3:
- `Dialog / New Tab`, `Dialog / New Module`, `Dialog / New Sub Module`, `Dialog / New Task`
- `Dialog / Delete Module` (cascade counts), `Dialog / Delete All Data` (`DELETE` input), `Dialog / Apply Template`, `Dialog / Attachment Preview`
- `Popover / Calendar Filters`, `Popover / Calendar Day Overflow` (`+N more`)
- `Sheet / Mobile Filters` (`390 × 844`, full-height mobile sheet)
- `State / Empty Today`, `State / Empty Sub Module`, `State / Loading Board`, `State / Error`, `Toast / Success & Error`

---

## 3. Prototype Wiring Specification (Per Page)

Each device page has its **own independent Prototype Flow Starting Point**. Transition default: `DISSOLVE`, `150ms`, `EASE_OUT` (except mobile filter sheet: `SLIDE_IN`, `BOTTOM`, `150ms`).

### Flow 1: `03 Desktop Website` (Start: `Screen / 01 Login / desktop`)
- `01 Login` → click `Sign in` → **Navigate** `Screen / 02 Today / desktop`
- Any Desktop Screen → sidebar `Today` → **Navigate** `Screen / 02 Today / desktop`
- Any Desktop Screen → sidebar `List` → **Navigate** `Screen / 02b List / desktop`
- Any Desktop Screen → sidebar `Calendar` → **Navigate** `Screen / 08 Calendar / desktop`
- Any Desktop Screen → sidebar `Search` or TopBar `Search` (on submit) → **Navigate** `Screen / 09 Search / desktop`
- Any Desktop Screen → sidebar `Mobile App` → **Navigate** `Screen / 03 Tab detail / desktop`
- Any Desktop Screen → sidebar `Feature Development` → **Navigate** `Screen / 04 Module detail / desktop`
- Any Desktop Screen → sidebar `Settings` → **Navigate** `Screen / 10 Settings / desktop`
- `02 Today` → sidebar `ThemeToggle` (or Settings `Light` option) → **Navigate** `Screen / 02 Today / desktop (Light)` (and reverse back to Dark)
- `02 Today` → TopBar `+ New tab` → **Open Overlay** `Dialog / New Tab` (`Cancel` → **Close Overlay**)
- `02 Today` → task row `Fix OTP deep link on Android 14` → **Navigate** `Screen / 07 Task detail / desktop`
- `02b List` → row `Mobile App` → **Navigate** `Screen / 03 Tab detail / desktop`
- `03 Tab detail` → row `Feature Development` → **Navigate** `Screen / 04 Module detail / desktop`
- `04 Module detail` → row `Implementation` → **Navigate** `Screen / 05 Sub Module - Board / desktop`
- `05 Board` → TopBar `+ New task` → **Open Overlay** `Dialog / New Task` (`Cancel` → **Close Overlay**)
- `05 Board` → `[List]` toggle → **Navigate** `Screen / 06 Sub Module - List / desktop`
- `06 List` → `[Board]` toggle → **Navigate** `Screen / 05 Sub Module - Board / desktop`
- `05 Board` / `06 List` / `08 Calendar` / `09 Search` → task item → **Navigate** `Screen / 07 Task detail / desktop`
- `07 Task detail` → right rail `Sub Module: Implementation` or breadcrumb → **Navigate** `Screen / 05 Sub Module - Board / desktop`

### Flow 2: `04 Tablet` (Start: `Screen / 02 Today / tablet`)
- Icon Rail `Today` → **Navigate** `Screen / 02 Today / tablet`
- Icon Rail `Mobile App` / `Implementation` → **Navigate** `Screen / 05 Sub Module - Board / tablet`
- `05 Board` → card `Fix OTP deep link on Android 14` → **Navigate** `Screen / 07 Task detail / tablet`

### Flow 3: `05 Mobile` (Start: `Screen / 01 Login / mobile`)
- `01 Login` → `Sign in` → **Navigate** `Screen / 02 Today / mobile`
- `02 Today` → top bar `Settings` gear → **Navigate** `Screen / 10 Settings / mobile`
- Any Mobile Screen (except Login) → Bottom Tab Bar:
  - `Today` → **Navigate** `Screen / 02 Today / mobile`
  - `List` → **Navigate** `Screen / 02b List / mobile`
  - `Calendar` → **Navigate** `Screen / 08 Calendar / mobile`
  - `Search` → **Navigate** `Screen / 09 Search / mobile`
- Nested Mobile Screens → top bar `Back` chevron → **Back**
- Drill-down chain: `02b List` (`Mobile App`) → `03 Tab detail` (`Feature Development`) → `04 Module detail` (`Implementation`) → `06 Sub Module - List` (`Fix OTP deep link on Android 14`) → `07 Task detail`
- `02 Today` / `08 Calendar` / `09 Search` → task row → **Navigate** `Screen / 07 Task detail / mobile`
- `08 Calendar` → `Filters` button → **Open Overlay** `Sheet / Mobile Filters` (`SLIDE_IN BOTTOM`, `Apply` → **Close Overlay**)

---

## 4. Final Verification Checklist (OpenCode Must Confirm Before Finishing)

- [ ] Desktop Website (`1440`), Tablet (`768`), and Mobile (`390`) are on **3 separate pages**.
- [ ] Every color uses bound variables (`Dark` + `Light` modes from `tokens.json`).
- [ ] All 4 Light verification frames render cleanly in `Light` mode.
- [ ] Mobile has NO Kanban board, NO drawer, NO FAB, and uses the 4-tab bottom bar (`Today`, `List`, `Calendar`, `Search`).
- [ ] Each of `03 Desktop Website`, `04 Tablet`, and `05 Mobile` has an active Prototype Flow Starting Point with working click links and zero dead-end screens.

---

## 5. Copy-Paste Prompt for OpenCode

```text
Follow docs/design/figma-prototype-spec.md as your strict execution plan.
First read:
1. docs/design/tokens.json
2. docs/design/routes-reference.md
3. docs/design/figma-prototype-spec.md
4. docs/prd/03-ui-screens.md
5. docs/prd/08-design-system.md (Demo dataset)

Target Figma file: https://www.figma.com/design/BgZRR0Lhhc43Az1VNUKjlF/Project-Management?node-id=18-2

Rules:
- First inspect the existing file structure at node-id=18-2 before creating pages or frames.
- Work strictly step-by-step in the order of Section 2 (Foundations -> Components -> 03 Desktop Website -> 04 Tablet -> 05 Mobile -> 06 Dialogs & States -> Prototype Wiring). Verify each page before starting the next.
- Separate Desktop Website (1440x900), Tablet (768x1024), and Mobile (390x844) into different Figma pages as listed in Section 1.
- Create both Dark and Light variable modes from docs/design/tokens.json and bind all fills, strokes, and text to variables (no raw hex fills). Include the 4 Light verification frames on 03 Desktop Website.
- Wire every prototype Starting Point and interaction listed in Section 3.
- Strictly obey every Anti-Hallucination Rule in Section 1 (no emojis, no gradients, no status pills outside filter chips, no Kanban/drawer/FAB on mobile, verbatim Demo dataset only).
```
