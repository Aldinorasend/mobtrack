# MobTrack — Complete Stitch Prompt Library

Attach [DESIGN.md](file:///C:/project/project-management/docs/design/DESIGN.md) and [routes-reference.md](file:///C:/project/project-management/docs/design/routes-reference.md) to your Stitch project before running these prompts. Run Batch 0 first, then generate screen-by-screen or batch-by-batch so every route and sub-view comes out cleanly.

---

## Batch 0 — Global Stitch Project Guardrail

```text
Design MobTrack, a dark-first personal project management web app for a solo mobile developer (supporting Dark Mode default and Light Mode).
Follow DESIGN.md and routes-reference.md strictly:
- Dark surfaces: #0B0C0F canvas, #12141A raised panels/sidebar/cards, #08090C sunken table headers, 1px #262B36 borders, #424A5C input strokes.
- Typography: Geist UI + Geist Mono for timestamps, IDs, counts, and tabular numerals. Max heading inside app shell is 24px (32px only on Login).
- Accent & Semantic: #5A5DE8 primary buttons (#FFFFFF text), #818CF8 links, #DC2626 destructive buttons, #F87171 overdue text + 2px left border.
- Status: ALWAYS an 8px colored dot + 13px plain text label (Backlog, Todo, In Progress, Review, Blocked, Done). NEVER render status pills in tables, headers, or cards (pills are only for removable filter chips).
- Anti-slop rules: NO gradients, NO glassmorphism, NO neon glow, NO decorative illustrations, NO emojis (Lucide 1.75px stroke icons only), NO cards nested inside cards.
```

---

## Batch 1 — Desktop Website Core (`1440 × 900`, Dark)

### 1. `/login` (`01 Login`)
```text
Desktop (1440x900) dark screen: "01 Login" for MobTrack.
Centered 400px panel (#12141A, 1px #262B36 border, 12px radius, 24px padding) on #0B0C0F background.
Top: "MobTrack" (32px SemiBold) and subtitle "Personal workspace for solo mobile development." (#7E8796).
Form: "Email" label above input, "Password" label above input with eye show/hide icon, full-width primary button "Sign in" (#5A5DE8, #FFFFFF text).
No sign up, no forgot password, no social buttons, no illustration.
```

### 2. `/` (`02 Today`)
```text
Desktop (1440x900) dark screen: "02 Today" for MobTrack.
App Shell: 256px left sidebar (#12141A) with "MobTrack" + collapse icon, nav links (Today active with #1B1F3A fill + 2px #5A5DE8 left bar, Tabs, Calendar, Search), "Tabs" section with expanded "Mobile App" (Blocked dot, 18 tasks) and 5 module sub-links, bottom Settings link + Light/Dark theme icon button. 48px top bar: breadcrumb "Today", 240px "Search... /" input, primary "+ New tab" button.
Content (max 1200px):
- Header: "Today" (24px) left, "Sat, 31 Jan 2026" (12px mono muted) right.
- Metric strip: single bordered container divided into 4 equal cells by 1px vertical rules (no separate cards, no icons): Active 15 | Overdue 2 | Due this week 4 | Done this week 3.
- 2 columns below (65% / 35%):
  Left: "Needs attention (5)" with Overdue group (2px #F87171 left border rows with inline StatusLabel dropdown, title, muted path, overdue text: "Fix OTP deep link on Android 14" 3 days overdue, "Investigate cold start crash" 2 days overdue) and Due this week group ("Fix crash when a notification opens the app" Due today, "Regression on Android 13 and 14" Due in 5 days); then "In progress (3)" ("Migrate auth to refresh token rotation", "Spike WorkManager for background sync").
  Right: "By tab" (Mobile App Blocked + progress bar 3/18 17%), "Recently finished" (3 tasks with mono timestamps), "Latest knowledge" (2 entries clamped to 2 lines with task title & date).
```

### 3. `/tabs` (`02b Tabs`)
```text
Desktop (1440x900) dark screen: "02b Tabs" overview for MobTrack using the same 256px sidebar ("Tabs" active) and 48px top bar (+ New tab).
Header: breadcrumb "Today / Tabs", H1 "Tabs", meta "1 tab · 18 tasks".
7-column flat data table (36px #08090C header, 56px rows, 1px #262B36 borders):
Columns: Name, Status, Progress, Items, Overdue, Updated, Actions.
Row 1: drag handle + "Mobile App" (desc: "Core Android and iOS production client") | Blocked dot + "Blocked" | bar + "3/18 (17%)" | "5 modules" | "2 overdue" (#F87171) | "Today" | "..." menu.
```

### 4. `/tabs/[tabId]` (`03 Tab detail`)
```text
Desktop (1440x900) dark screen: "03 Tab detail" for MobTrack using the same sidebar ("Mobile App" active) and top bar (+ New module).
Header: breadcrumb "Today / Mobile App", H1 "Mobile App", meta "Blocked (info icon) · 3/18 tasks (17%) · 5 modules", overflow "..." ("Export this tab", "Delete tab").
7-column flat table of 5 modules:
1. Feature Development | Blocked | 2/6 (33%) | 6 Feb 2026 (overdue #F87171) | 3 sub modules | Today
2. Bug Fixes | Blocked | 0/3 (0%) | 2 Feb 2026 (overdue #F87171) | 3 sub modules | Today
3. Refactoring | Todo | 0/3 (0%) | 13 Feb 2026 | 3 sub modules | 2d ago
4. Release | Todo | 0/3 (0%) | 16 Feb 2026 | 3 sub modules | 2d ago
5. Learning | In Progress | 1/3 (33%) | 16 Feb 2026 | 3 sub modules | 1d ago
```

### 5. `/tabs/[tabId]/modules/[moduleId]` (`04 Module detail`)
```text
Desktop (1440x900) dark screen: "04 Module detail" for MobTrack using the same sidebar ("Feature Development" active) and top bar (+ New sub module).
Header: breadcrumb "Today / Mobile App / Feature Development", H1 "Feature Development", meta "Blocked (info icon) · 2/6 tasks (33%) · Started 19 Jan 2026 · Deadline 6 Feb 2026 · 6 tasks", second muted text line "2 todo · 1 in progress · 1 blocked · 2 done" (plain text, NO pills), overflow "..." ("Edit details", "Move to another tab", "Delete").
Flat list rows for 3 sub modules:
1. Discovery | Done | 2/2 (100%) | 23 Jan 2026 | 2 tasks
2. Implementation | Blocked | 0/3 (0%) | 4 Feb 2026 (overdue #F87171) | 3 tasks
3. QA | Todo | 0/1 (0%) | 6 Feb 2026 | 1 task
```

---

## Batch 2 — Desktop Work Views, Calendar, Search & Settings (`1440 × 900`, Dark)

### 6A. `/tabs/.../sub-modules/[subModuleId]?view=board` (`05 Sub Module - Board`)
```text
Desktop (1440x900) dark screen: "05 Sub Module - Board" for MobTrack.
Header: breadcrumb "Today / Mobile App / Feature Development / Implementation", H1 "Implementation", meta "Blocked (info icon) · 0/3 tasks (0%) · Started 26 Jan 2026 · Deadline 4 Feb 2026 · 1 overdue", button "+ New task" and "..." overflow.
40px toolbar: left SegmentedControl [Board (active) | List]; right dropdown "Sort: Manual (Position)".
Full workspace-width Kanban board (12px gaps, 6 columns 220-260px wide):
- Backlog (0, collapsible icon in header, dashed empty dropzone "No tasks")
- Todo (1): card "Add offline queue for workout logs" | "Due in 4 days" | 0 logs, 0 files
- In Progress (1): card "Migrate auth to refresh token rotation" | "30 Jan 2026" | 1 log, 0 files
- Review (0): empty dropzone
- Blocked (1): card with 2px #F87171 left border "Fix OTP deep link on Android 14" | "3 days overdue" (#F87171) | 4 logs, 2 files
- Done (0, collapsible icon in header)
Task cards (#12141A, 10px radius, 1px #262B36 border, no shadow, no description snippet).
```

### 6B. `/tabs/.../sub-modules/[subModuleId]?view=list` (`06 Sub Module - List`)
```text
Desktop (1440x900) dark screen: "06 Sub Module - List" for MobTrack.
Same header and 40px toolbar as Board, with SegmentedControl [List] active and "Sort: Deadline".
Data table (36px #08090C sticky header, 44px rows, 1px borders):
Columns: Task | Status (inline dot+label dropdown) | Deadline | Finished (mono) | Logs | Files | Actions.
Rows:
1. [2px #F87171 left border] "Fix OTP deep link on Android 14" | Blocked | "3 days overdue" (#F87171) | — | 4 | 2
2. "Migrate auth to refresh token rotation" | In Progress | "30 Jan 2026" | — | 1 | 0
3. "Add offline queue for workout logs" | Todo | "Due in 4 days" | — | 0 | 0
Footer row: "+ Add task".
```

### 7. `/tasks/[taskId]` (`07 Task detail`)
```text
Desktop (1440x900) dark screen: "07 Task detail" for MobTrack.
Two-column master-detail (720px left content + 280px right metadata rail, 32px gap).
Header above columns: breadcrumb "Today / Mobile App / Feature Development / Implementation", editable H1 "Fix OTP deep link on Android 14", right Status button (Blocked dot + "Blocked") + "..." menu, mono subtitle "Created 26 Jan 2026, 09:00 · Updated 30 Jan 2026, 09:25".
Left content order:
1. Description: heading + "Edit" button, plain paragraph "Verify Android App Links behavior on Samsung One UI 6.1 and Pixel Android 14 devices when receiving OTP magic links from email clients."
2. Attachments (2): heading + muted helper "PNG, JPG, WebP, GIF, PDF, TXT, JSON · Max 10 MB · Paste image with Cmd/Ctrl+V" + "Add files" button; 2 compact rows (40x40 thumbnail "samsung-intent-trace.png" PNG · 1.2 MB; file icon "logcat-otp.txt" TXT · 84 KB) with download & delete icons.
3. Logs: segmented filter "All (4) | Obstacles (1) | Challenges (1) | Knowledge (1) | Notes (1)", inline LogComposer at top (Type Select "Notes", textarea, "Add entry" button), unboxed chronological timeline below with 1px vertical left rule showing the 4 entries (Notes, Knowledge, Challenge, Obstacle) with mono timestamps and hover edit/delete icons.
Right Metadata Rail (definition list with 1px horizontal rules, no cards): Status (Blocked), Started (26 Jan 2026), Deadline (28 Jan 2026 · 3 days overdue #F87171), Finished (— auto on Done), Parents (Mobile App, Feature Development, Implementation with status dots).
```

### 8. `/calendar` (`08 Calendar`)
```text
Desktop (1440x900) dark screen: "08 Calendar" for MobTrack ("Calendar" active in sidebar).
48px toolbar: "<", ">", "January 2026", "Today" button left; "Filters" button right. Removable filter chip below toolbar: "Hide Done x".
7-column Mon-Sun month grid (1px #262B36 grid borders). 31 Jan 2026 cell has 1px #5A5DE8 accent border.
Entries inside cells have 3px left status bar, mono level prefix (M = Module, S = Sub Module, T = Task), single-line truncated title (no pills):
- 21 Jan: "T Define sync retry strategy" (Done)
- 23 Jan: "S Discovery" (Done)
- 28 Jan: "T Fix OTP deep link..." (Blocked)
- 29 Jan: "T Investigate cold start..." (Review)
- 30 Jan: "T Migrate auth..." (In Progress)
- 31 Jan: 3 entries + "+1 more" link.
```

### 9. `/search` (`09 Search`)
```text
Desktop (1440x900) dark screen: "09 Search" for MobTrack ("Search" active in sidebar).
Autofocused SearchInput with query "crash" and clear "x" button.
Filter row: Select dropdowns for Level, Tab, Status, plus an "Overdue only" Switch toggle and "Clear filters" link.
Grouped unboxed result sections:
- "Tasks (2)":
  * "Investigate cold start <mark>crash</mark>" | "Mobile App / Bug Fixes / Triage" | Review dot + "Review" | "2 days overdue" (#F87171)
  * "Fix <mark>crash</mark> when a notification opens the app" | "Mobile App / Bug Fixes / Fix" | In Progress dot + "In Progress" | "Due today"
- "Logs (1)":
  * "Challenge · 29 Jan 2026" | 2-line snippet containing "<mark>crash</mark>" | "Mobile App / Bug Fixes / Triage / Investigate cold start crash"
```

### 10A / 10B / 10C. `/settings` (All 3 Sub-Views: Account, Templates, Data)
```text
Create 3 Desktop (1440x900) dark screens for MobTrack Settings (/settings), each using the 256px sidebar, 200px left Settings sub-nav (Account, Templates, Data), and 640px right panel separated by 1px horizontal rules (NO cards):

1. "10a Settings - Account":
- Read-only Email field ("solo.dev@example.com").
- Appearance section: Dark / Light segmented control ([Dark] active | Light) with note "Dark is default; preference persists."
- Change password form: Current password, New password, Confirm password, "Update password" primary button.
- Secondary "Sign out" button.

2. "10b Settings - Templates":
- Heading "Starter templates" with 1-line subtitle.
- TemplateCard (#12141A, 1px #262B36 border, 10px radius): "Mobile App" + "5 modules, 15 sub modules, zero tasks", read-only indented tree preview (Feature Development -> Discovery, Implementation, QA; Bug Fixes -> Triage, Fix, Regression; Refactoring; Release; Learning), and primary "Apply to new tab" button.

3. "10c Settings - Data":
- Export block: "Download Markdown (.zip)" and "Download JSON" secondary buttons with 1-line description under each.
- Import block: JSON file picker ("Max 25 MB"), Radio group (Merge / Replace all data), warning note, "Type IMPORT to confirm" input, and "Import dataset" button.
- Danger zone block: "Delete all data" destructive button (#DC2626) with clear warning text mentioning tasks, logs, and attachment files.
```

---

## Batch 3 — Full Tablet Coverage (`768 × 1024`, Dark)

```text
Create the full set of Tablet (768x1024) dark screens for MobTrack.
All logged-in screens share a permanent 64px collapsed left Icon Rail (#12141A, showing icons for Today, Tabs, Calendar, Search, tab monogram badges like "MA" with Blocked dot, and bottom Settings + Theme icon) and a 48px top bar:
1. "01 Login / tablet": centered 400px login card.
2. "02 Today / tablet": 4-cell MetricStrip + stacked Needs attention, In progress, By tab, Recently finished, Latest knowledge.
3. "02b Tabs / tablet": compact table (hides Updated column).
4. "03 Tab detail / tablet": module table (5 modules).
5. "04 Module detail / tablet": sub module table + status count text line.
6. "05 Sub Module - Board / tablet": 3 Kanban columns visible with horizontal inner scroll.
7. "06 Sub Module - List / tablet": 4-column table (hides Finished and Files).
8. "07 Task detail / tablet": fluid left content (Description -> Attachments -> Logs with persistent "..." menu on log entries) + 240px right metadata rail.
9. "08 Calendar / tablet": 7-column Mon-Sun month grid.
10. "09 Search / tablet": search input + inline filters + grouped results.
11. "10 Settings / tablet": 200px sub-nav + fluid right panel (Account / Templates / Data).
```

---

## Batch 4 — Full Mobile Coverage (`390 × 844`, Dark)

```text
Create the complete set of Mobile (390x844) dark screens for MobTrack.
Strict Mobile rules: NO hamburger drawer, NO floating action button (FAB), NO Kanban board.
Every logged-in screen has a 56px top app bar (on Today: "MobTrack" left + Settings gear icon right; on nested screens: Back chevron + title + "..." menu) and a fixed 56px bottom tab bar with 4 items: Today, Tabs, Calendar, Search (active item uses #818CF8 and a 2px top bar):
1. "01 Login / mobile": full-width card with 16px side margins, 44px inputs & Sign in button.
2. "02 Today / mobile": 2x2 MetricStrip in one bordered box, stacked Needs attention (with inline status menu), In progress, By tab, Recently finished, Latest knowledge.
3. "02b Tabs / mobile": stacked card rows ("Mobile App") + "+ New tab" top bar action.
4. "03 Tab detail / mobile": stacked module card rows (Feature Development, Bug Fixes, etc.).
5. "04 Module detail / mobile": stacked sub module card rows + status text summary.
6. "06 Sub Module - List / mobile": LIST-ONLY task card rows (no Board/List switch), title, inline StatusLabel, deadline, log & file counts.
7. "07 Task detail / mobile": collapsible metadata summary row under title, then Description -> Attachments -> Logs (each log entry has an always-visible "..." action menu), plus sticky bottom "Add entry" bar when composer is active.
8. "08 Calendar / mobile": month selector + "Filters" button + Agenda List grouped by 28px sticky date headers ("28 Jan 2026", "29 Jan 2026", "31 Jan 2026").
9. "09 Search / mobile": search input + "Filters" sheet trigger button + stacked results.
10. "10 Settings / mobile": top Select dropdown switching Account / Templates / Data + single-column content (Appearance Dark|Light, Change password, Templates, Data Export/Import/Danger zone).
```

---

## Batch 5 — Dialogs, States & Light Mode Variants

### 5A. Dialogs & System States
```text
Create key Dialogs and System States for MobTrack in dark mode (#12141A, 12px radius, 1px #262B36 border, shadow 0 12px 32px rgba(0,0,0,0.5)):
1. "Dialog / New Tab" (480px): Title, Description, Checkbox "Start from template" + Template select.
2. "Dialog / New Task" (480px): Title, Status Select, Started & Deadline side-by-side DatePickers, Description textarea.
3. "Dialog / Delete Module" (480px): Cascade warning "Deleting Feature Development also deletes 3 sub modules, 6 tasks, 5 log entries, and 2 attachments." + focused secondary "Cancel" + destructive "Delete module" (#DC2626).
4. "Sheet / Mobile Filters" (390x844 full-height sheet): Tab, Level, Status checkboxes, "Overdue only" Switch, sticky "Apply filters" footer.
5. "State / Empty Today" (Desktop 1440x900): clean onboarding panel "Start with a tab. Modules and tasks live inside it." + "Create tab" & "Use Mobile App template".
6. "State / Loading Board" (Desktop 1440x900): static-pulse skeletons matching 6 Kanban columns with 3 card skeletons each.
```

### 5B. Light Mode Variants (Any Screen)
```text
Generate the Light Mode variant of this MobTrack screen using Mode B (Light Mode) from DESIGN.md:
- Surfaces: #FFFFFF base canvas, #F7F8FA raised panels/sidebar/cards, #EEF0F4 sunken table headers.
- Borders: 1px #E2E5EA dividers, #A5ACB8 input borders.
- Text: #12141A primary, #4B5261 secondary, #5E6673 muted.
- Accent & Destructive: #4F46E5 solid primary buttons (#FFFFFF text) and links, #EEF0FF active nav fill, #DC2626 destructive buttons, #B91C1C overdue text + 2px left border.
- Status: Light Mode semantic colors (dot + 13px plain text, no pills). Keep exact layout and density identical to Dark Mode.
```
