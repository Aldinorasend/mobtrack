# Design System: MobTrack

Semantic design specification synthesized from `tokens.json`, `08-design-system.md`, and `03-ui-screens.md` for dark-first visual generation in Stitch and Figma.

## 1. Visual Theme & Atmosphere

MobTrack is a **utilitarian, dense, and calm** personal workspace engineered for a solo mobile developer. Inspired by precision issue trackers (Linear, GitHub Issues), it trades marketing decoration for immediate scannability.

- **Mood:** Focused dark-room precision. No gradients, no glassmorphism, no neon glows, no decorative illustrations, and no emoji icons.
- **Hierarchy & Depth:** Flat architectural layering using at most two surface levels above the canvas, separated by crisp 1px hairline borders rather than drop shadows. Only floating overlays (dialogs, menus, sheets) cast a deep diffused shadow.
- **Information Density:** Comfortable productivity density — 36–40px list and table rows, 14px body copy, tabular monospace numerals for timestamps and counts, and plain-text metadata separated by middots instead of decorative pill badges.

## 2. Color Palette & Roles

Canonical mode is **Dark only**. All text and interactive fill pairings are calibrated for >= 4.5:1 WCAG AA contrast.

### Surfaces & Borders
- **Void Obsidian (`#0B0C0F`):** Primary application canvas (`surface/base`) behind main content.
- **Graphite Slate (`#12141A`):** Elevated structural containers (`surface/raised`) — sidebar, login panel, task cards, dialogs, and hover row highlights.
- **Deep Ink (`#08090C`):** Recessed areas (`surface/sunken`) — sticky table headers, inset zones, and empty board column wells.
- **Hairline Iron (`#262B36`):** Subtle structural dividers (`border/subtle`) — 1px rules between rows, sidebar edge, metric strip separators, and card outlines.
- **Steel Slate (`#424A5C`):** Stronger interactive boundaries (`border/strong`) — input field strokes, active row outlines, and control borders.

### Typography Colors
- **Crisp Alabaster (`#E6E8EC`):** Primary headings, titles, and body copy (`text/primary`).
- **Cool Ash (`#A0A7B4`):** Secondary labels, metadata values, and table sub-copy (`text/secondary`).
- **Muted Pewter (`#7E8796`):** Timestamps, breadcrumbs, section eyebrows, table column headers, and helper hints (`text/muted`).
- **Pure White (`#FFFFFF`):** High-contrast label text inside solid accent and destructive buttons (`text/inverse`).

### Accent & Destructive
- **Electric Indigo (`#5A5DE8`):** Solid primary button fill, active navigation left indicator bar, and active focus markers (`accent/default`).
- **Deep Indigo (`#4F46E5`):** Primary button hover state (`accent/hover`).
- **Periwinkle Glow (`#818CF8`):** Inline text links, active bottom-bar labels, and interactive text hover on dark backgrounds (`accent/text`).
- **Midnight Indigo (`#1B1F3A`):** Active navigation row background fill (`accent/subtle`).
- **Bright Periwinkle (`#8B93FF`):** Visible 2px keyboard focus ring (`focus/ring`).
- **Crimson Red (`#DC2626`):** Solid destructive action buttons such as "Delete module" (`destructive/default`).
- **Coral Rose (`#F87171`):** Overdue deadline text, validation error messages, and 2px overdue row left border (`destructive/text`).
- **Dark Burgundy (`#2A1418`):** Subtle row tint for overdue or destructive alert areas (`destructive/subtle`).

### Semantic Status Colors (Dot + Text Label)
Status is **always** rendered as an 8px colored dot paired with a 13px text label in `body-sm` — never as a colored pill badge in tables, headers, or cards (pills are reserved exclusively for removable filter chips).

- **Backlog:** Cool Neutral Gray (`#9AA3B2`) dot & label; Slate Tint (`#1A1D24`) filter chip background.
- **Todo:** Sky Blue (`#7FB2E5`) dot & label; Deep Navy (`#16202E`) filter chip background.
- **In Progress:** Soft Indigo (`#A5B4FC`) dot & label; Midnight Indigo (`#1B1F3A`) filter chip background.
- **Review:** Lavender Violet (`#C4A7F5`) dot & label; Deep Plum (`#241B33`) filter chip background.
- **Blocked:** Alert Rose (`#FF9AA8`) dot & label; Deep Crimson (`#2E161A`) filter chip background. (The only red-family status, signaling immediate attention.)
- **Done:** Muted Mint (`#7FD1A3`) dot & label; Forest Slate (`#14251C`) filter chip background.

## 3. Typography Rules

- **Primary UI Font:** `Geist` (`ui-sans-serif, system-ui, sans-serif`) for all navigation, headings, body copy, and controls.
- **Technical Monospace Font:** `Geist Mono` (`ui-monospace, SFMono-Regular, monospace`) for timestamps (`29 Jan 2026, 14:20`), file sizes (`1.2 MB`), level prefixes (`M` / `S` / `T`), and system markers (`auto`).
- **Scale & Hierarchy:**
  - **Product Wordmark (`32px / 40px`, SemiBold 600):** Used exclusively for the login screen product name and cover.
  - **Page Title (`24px / 30px`, SemiBold 600):** Main screen heading (`h1`), left-aligned alongside primary action button. Never exceed 24px inside the app shell.
  - **Section Heading (`20px / 26px`, SemiBold 600):** Major section titles (`h2`) and empty-state titles.
  - **Dialog & Card Title (`16px / 22px`, SemiBold 600):** Modal headers and panel titles (`h3`).
  - **Body Copy (`14px / 21px`, Regular 400):** Task titles, descriptions, and log entries (max line width 72 characters).
  - **Compact UI & Table Copy (`13px / 19px`, Regular 400):** Table cells, status labels, breadcrumbs, and metadata lines.
  - **Labels & Eyebrows (`12px / 16px`, Medium 500):** Form field labels above inputs, filter chips, and table column headers.
  - **Tabular Numerals:** Enabled on all counts, dates, progress fractions (`7/12`), and metric strip values (`20px` SemiBold).

## 4. Component Stylings

- **Buttons:** Subtly rounded corners (`6px`). Height `32px` on desktop, `44px` on mobile. Primary uses Electric Indigo (`#5A5DE8`) with Pure White (`#FFFFFF`) text; Secondary uses Graphite Slate (`#12141A`) with Steel Slate (`#424A5C`) 1px border; Ghost is transparent until raised on hover; Destructive uses Crimson Red (`#DC2626`) with Pure White (`#FFFFFF`) text.
- **Inputs, Selects & Switches:** Crisp `6px` rounded corners, Deep Ink (`#08090C`) or Void Obsidian (`#0B0C0F`) fill, 1px Steel Slate (`#424A5C`) border, and Bright Periwinkle (`#8B93FF`) focus outline. Labels always sit 12px Medium above the field (never placeholder-only). Boolean filters use pill-shaped Switch toggles.
- **Metric Strip:** Single unified horizontal bar (4 equal cells on desktop separated by 1px Hairline Iron dividers; 2×2 grid on mobile). Contains only `12px` muted label + `20px` tabular number — no icons, no sparklines, no nested cards.
- **Lists & Data Tables:** Full-width flat rows (`36px` Deep Ink sticky header; `40–44px` task rows; `56–64px` container rows) separated by 1px Hairline Iron bottom borders. Overdue rows carry a 2px Coral Rose left accent stripe.
- **Kanban Board & Task Cards:** Full-width board container on desktop with 6 columns (`220–260px` wide, 12px gaps). `Backlog` and `Done` columns can collapse into compact `44px` vertical rails. Task cards use Graphite Slate (`#12141A`), gently rounded `10px` corners, 1px Hairline Iron border, zero shadow, and display only title, deadline text, log/file icon counts, and overflow menu.
- **Task Detail Layout & Timeline:** Two-column desktop (`720px` content + `280px` right metadata rail separated by 1px horizontal rules, no cards). Content flows: Description → compact Attachments list (40px thumbnails, `10 MB` limit, `Cmd/Ctrl+V` paste) → Logs (type filter segmented control, inline composer at top, unboxed chronological timeline with a 1px vertical left rule).
- **Dialogs & Overlays:** Moderately rounded `12px` corners on desktop (`0 12px 32px rgba(0, 0, 0, 0.5)` shadow, 1px subtle border); transforms into a full-height slide-up sheet on mobile (`390px`).
- **Iconography:** Lucide icons only (`1.75px` stroke): `16px` inline, `20px` toolbars/navigation, `24px` empty states.

## 5. Layout Principles

- **Desktop (`1440 × 900`):** Fixed `256px` left sidebar (collapses to a `64px` icon rail showing tab monogram badges + status dots), `48px` top bar (breadcrumb left, `240px` search input center, primary "New" button right), and `24px` content padding capped at `1200px` centered (except Kanban Board view, which uses full workspace width).
- **Tablet (`768 × 1024`):** Permanently collapsed `64px` left icon rail, `48px` top bar, `20px` content padding. Kanban Board shows 3 visible columns with inner horizontal scrolling.
- **Mobile (`390 × 844`):** `56px` top app bar (back button + title + overflow menu; on `Today`, product name left + Settings gear icon right), single-column `16px` padded content, and a `56px` (+ safe area) bottom tab bar with 4 destinations: **Today, Tabs, Calendar, Search** (active item highlighted with Periwinkle Glow `#818CF8` and a 2px top bar). No hamburger drawer, no floating action button, and no Kanban board on mobile (Sub Module renders as compact card rows).
