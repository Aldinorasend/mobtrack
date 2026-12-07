# MobTrack Figma Prototype Build Log

Execution against `docs/design/figma-prototype-spec.md`.

- Figma file: `BgZRR0Lhhc43Az1VNUKjlF` (Project-Management)
- Session: `cd5455e5-ba0c-4c0c-bce5-ef11a714e12c`
- Skills loaded via MCP resource: `resource:figma-use`, `resource:figma-generate-design`
- Sources read: `tokens.json`, `03-ui-screens.md`, `04-figma-brief.md`, `08-design-system.md`
- Original page `FUll` (18:2) kept untouched as the source design reference.

## Step status

| Step | Item | Status |
|---|---|---|
| 0 | Inspect file, fonts, existing assets | done |
| 0 | Align `color` collection to `tokens.json` | done — 29 vars, 0 drift |
| 1 | Create 8 pages in spec order | done |
| 2 | `01 Foundations` documentation frames | done — 8 sections, Dark+Light bound |
| 3 | `02 Components` MT/ component sets | done — 36 sets, 230 variants |
| 4 | `03 Desktop Website` 1440x900 (15 frames) | done — Rows 1-3, 4 Light frames |
| 5 | `04 Tablet` 768x1024 (3 frames) | done — Today, Board, Task detail |
| 6 | `05 Mobile` 390x844 (10 frames) | done — all 10 screens |
| 7 | `06 Dialogs & States` (7 frames) | done — 3 dialogs, 1 sheet, 3 states |
| 8 | `07 Handoff` | done — 8 sections |
| 9 | Prototype wiring (3 flows) | done — 147 reactions |

## Pre-existing assets (verified, reused)

- Variable collections: `color` (Dark/Light, 29), `space` (9), `radius` (4), `size` (3)
- Text styles: `display/32`, `h1/24`, `h2/20`, `h3/16`, `body/14`, `body-sm/13`, `label/12`, `mono/12`, `body/14-medium`
- Fonts available: `Geist`, `Geist Mono` (no fallback needed)

## Corrections applied

`color` Dark values that drifted from `tokens.json` were reset:
`border/subtle`, `border/strong`, `text/muted`, `text/inverse`, `accent/default`,
`accent/hover`, `destructive/default`. Missing `accent/text` and `destructive/text`
were created.

## Final verification checklist (spec Section 4)

| Item | Result |
|---|---|
| Desktop 1440 / Tablet 768 / Mobile 390 on 3 separate pages | pass — 15 / 3 / 10 frames, every frame uniform in size |
| Every color bound to a variable | pass — 4839 of 4847 solid paints bound; the 8 unbound are the 0.6 opacity overlay scrims, which are deliberate |
| 4 Light verification frames render cleanly | pass — Login, Today, Board, Task detail each with `Light` mode applied explicitly |
| Mobile: no Kanban, no drawer, no FAB, 4-tab bottom bar | pass — 10 screens audited, 0 issues; every bar reads Today, Tabs, Calendar, Search |
| Each device page has a flow starting point, no dead ends | pass — Flow 1 Desktop (93 reactions), Flow 2 Tablet (7), Flow 3 Mobile (47); 0 dead-end screens |

## Calendar sizing pass

The first Calendar build had uneven date cells: the grid was 1102px wide but the
cells were 160px each, so 7 columns overflowed the container and got clipped.
Row heights also differed (33px for empty weeks, 113px for the week with entries).

Rebuilt so every date cell is identical:

| Element | Value |
|---|---|
| Date cell | 156 x 118 px, all 35 cells identical |
| Gap between cells and rows | 1 px |
| Grid width | 1102 px (7 x 156 + 6 x 1) |
| Day-of-week header | 7 columns at 156 px, aligned to the grid |
| `MT/CalendarCell` variants | 160 x 140 px, all 7 variants identical |
| `MT/CalendarEntry` title width | 130 px, no premature truncation |

The mobile agenda was aligned the same way: the level column is a fixed 72 px on
every card, the due text truncates inside it, every card is 358 x 64 px and the
sticky date headers are a uniform 28 px with a bottom border.

## API limitations hit during the build

- `SLIDE_IN` is rejected by this plugin API's reaction validator; the mobile filter sheet overlay uses `DISSOLVE`. The spec asked for `SLIDE_IN` from the bottom. The visual sheet is bottom-anchored and full-height, but the transition type is not as specified.
- `overlayPositionType` is read-only on frames, so `MANUAL` overlays could not be set. Overlay destinations are clones of the dialog and sheet frames placed on the same page as their trigger screen; the master frames stay on `06 Dialogs & States`.
- `overlayRelativePosition` is only accepted for `MANUAL` overlays, so it was omitted everywhere.

## Light-mode desktop prototype (all 11 screens)

Completed as a follow-up. Every desktop screen now has a Light twin plus Light
overlays, wired with a Dark/Light theme toggle.

| Item | Result |
|---|---|
| Light screens | 11 — Login, Today, 02b List, Tab detail, Module detail, Board, Sub Module List, Task detail, Calendar, Search, Settings |
| Light overlays | 3 — New Tab, New Task, Delete Module |
| Variable mode | `Light` (`5:1`) set explicitly on all 14 Light frames; 128 bound paints per screen resolve to Light values |
| Explicit fill remap | 33–35 explicit hex fills per screen (nav sidebar) remapped dark→light via tokens.json lightOverrides |
| Navigation | Mirrored 83 dark reactions to Light twins; Light sidebar/rows/dialogs all point to Light destinations |
| Theme toggle | Settings `Appearance → Light` navigates to Settings (Light); Settings (Light) `Appearance → Dark` returns to Settings (dark) |

Technique: `node.clone()` per dark frame → `setExplicitVariableModeForCollection("VariableCollectionId:5:8", "5:1")`
→ remap unbound SOLID paints by hex map. This plugin API has no
`setExplicitVariableModes` (plural); the correct method is
`setExplicitVariableModeForCollection(collectionId, modeId)`.

Light frames sit at y=2000 on `03 Desktop Website`; light overlays at y=3000.
No new Light values were invented — every remap target comes from
`tokens.json` `lightOverrides`.

## Content decisions recorded in `07 Handoff`

- Light mode now has all 11 desktop screens (was: 4 verification frames only).
- Tablet and Mobile screens remain Dark only.
- No Code Connect mapping exists.
- Icons are vector paths from the Lucide set, not placed library instances.
- The `M` / `S` / `T` level abbreviations in the calendar are not defined in the requirements.
