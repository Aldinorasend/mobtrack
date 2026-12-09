# Audit Entry 0026 — Implement Figma desktop design (1440)

> **Date:** 2026-12-07 | **Executor:** OpenCode (MiMo-V2.6-Flash) | **AI tool used:** Yes

## Responsible developer

- **Developer:** TBA (project owner)
- **Attribution source:** OpenCode conversation — implement the approved Figma
  desktop design over the Phase B placeholder pages.

## Purpose

Replace the Phase B placeholder pages with the 11 approved desktop (1440)
Figma screens, reusing shared components instead of duplicating them. Tablet,
Mobile, and Light Mode are out of scope for this pass.

## Sources

- **Confirmed:** Figma file `BgZRR0Lhhc43Az1VNUKjlF`, canvas node `18:2`
  ("FUll"); screen nodes inspected with `get_metadata` / `get_design_context`
  / `get_screenshot`.
- **Confirmed:** `docs/prd/02-data-model.md` (schema, `rollup_status`
  precedence), `docs/prd/03-ui-screens.md`, `docs/prd/08-design-system.md`
  (demo dataset), `docs/design/tokens.json`,
  `docs/design/figma-prototype-spec.md`.

## Changes

**Add:**

- `src/lib/fixtures/mobtrack.ts` — verbatim PRD 08 demo dataset (1 tab,
  5 modules, 15 sub modules, 18 tasks, 4 logs, 2 attachments) plus derived
  helpers: `rollupStatus`, `subModuleStatus`/`moduleStatus`/`tabStatus`,
  progress helpers, `isOverdue`, `overdueCount`, `deadlineEntries`,
  `METRICS`, `TASK_DESCRIPTION`.
- `src/components/ui/status.tsx` — `STATUS_LABEL`, `STATUS_DOT`, `STATUS_TEXT`,
  `StatusDot`, `StatusLabel`, `StatusButton`.
- `src/components/ui/progress.tsx` — `ProgressBar`, `ProgressMeta`.
- `src/components/ui/page-header.tsx` — `Breadcrumb`, `Crumb`, `PageHeader`,
  `MetaSeparator`.
- `src/components/layout/sidebar.tsx` — 256px nav (Today, Tabs, Calendar,
  Search, pinned Settings) with Tabs section.
- `src/components/layout/topbar.tsx` — sticky 48px bar: breadcrumb, 240px
  centered search form, primary CTA.
- `src/components/layout/app-shell.tsx` — skip link + sidebar + topbar +
  `max-w-[1200px]` (or `fullWidth`) content.
- `src/app/(app)/page.tsx` — Today screen (metric strip, Needs attention,
  In progress, right rail).
- `src/app/(app)/tabs/page.tsx` — Tabs table.
- `src/app/(app)/tabs/[tabId]/page.tsx` — Tab detail + module table.
- `src/app/(app)/tabs/[tabId]/modules/[moduleId]/page.tsx` — Module detail +
  sub module table.
- `src/app/(app)/tabs/[tabId]/modules/[moduleId]/sub-modules/[subModuleId]/page.tsx`
  — Board (`?view=board`) and List (`?view=list`) views.
- `src/app/(app)/tasks/[taskId]/page.tsx` — task detail: description,
  attachments, logs (filter + composer + timeline), 280px meta rail.
- `src/app/(app)/calendar/page.tsx` — January 2026 month grid (week starts
  Monday, 3px status bars, level letters, `+N more`).
- `src/app/(app)/search/page.tsx` — autofocused query, Level/Tab/Status
  filters, Overdue-only toggle, grouped results.
- `src/app/(app)/settings/page.tsx` — 200px section nav (Account, Templates,
  Data) + 608px panel.
- `docs/audit/entries/2026/12/0026-desktop-figma-implementation.md`

**Modify:**

- `src/app/login/page.tsx` — rebuilt to the Figma centered 400px card.
- `src/middleware.ts` — already bypassed in 0025; unchanged this pass.
- `src/app/globals.css` — Tailwind v4 tokens, font fallbacks (earlier in this
  same uncommitted batch as 0025).

**Delete (Phase B artifacts no longer in the route map):**

- `src/app/(app)/kanban/`, `src/app/(app)/modules/`, `src/app/(app)/logs/`,
  `src/app/(app)/tasks/page.tsx`, `src/AppLayout.tsx`.
- `src/components/kanban/`, `src/components/logs/`,
  `src/components/modules/`, `src/components/shared/`,
  `src/components/sub-modules/`, `src/components/tabs/`,
  `src/components/tasks/`.
- `src/components/layout/app-sidebar.tsx`, `top-bar.tsx`, `breadcrumbs.tsx`,
  `mobile-tab-bar.tsx`.

## Verification

Observed, all commands executed:

- `npx tsc --noEmit` — exit 0, no output.
- `npx next build` — `✓ Compiled successfully`, 9 static pages generated.
  Routes: `/`, `/_not-found`, `/calendar`, `/login`, `/search`, `/settings`,
  `/tabs`, `/tabs/[tabId]`, `/tabs/[tabId]/modules/[moduleId]`,
  `/tabs/[tabId]/modules/[moduleId]/sub-modules/[subModuleId]`,
  `/tasks/[taskId]`, plus middleware. Lint: one warning
  (`src/middleware.ts` unused `request`); no errors.
- `npx next dev` on port 3000, `Invoke-WebRequest` smoke test — all 200:
  `/`, `/login`, `/tabs`, `/tabs/mobile-app`,
  `/tabs/mobile-app/modules/feature-dev`,
  `/tabs/mobile-app/modules/feature-dev/sub-modules/implementation?view=board`,
  `...?view=list`, `/tasks/fix-otp-deep-link`, `/calendar`, `/search`,
  `/settings`.
- Headless Chrome screenshots at 1440x1024 for all 11 screens written to
  `%TEMP%\shots\` and compared against Figma references; second pass written
  to `%TEMP%\shots2\`.
- `npm run lint` — **not run** as a standalone command. Lint ran inside
  `next build`; only warning listed above.

## Conflicts recorded

1. **"Module Bug Fixes Blocked" status (Observed conflict).** PRD demo
   dataset names the module "Bug Fixes Blocked", but rolling up its tasks
   (Review, In Progress, Backlog) with the `rollup_status` precedence in
   `docs/prd/02-data-model.md` yields `review`, not `blocked`. This pass
   follows the SQL rollup. Naming conflict between PRD text and PRD schema;
   no resolution chosen — needs product owner decision.
2. **"Needs attention" count (Observed conflict).** Figma Today screen shows
   5 items; the fixture-derived count is 4. The page renders the computed
   value (4). Difference traced to Figma using illustrative demo rows.

## Risks

- Auth bypass (`mobtrack-bypass=1`) is a local demo stub. It must be reverted
  before real auth integration. Marked `Proposed`, not approved behavior.
- Screens render fixtures, not Supabase. Phase C backend still pending.
- Table column widths are inline `gridTemplateColumns` values taken from
  Figma metadata; any Figma reflow requires re-reading metadata.
- Dev-server 500s seen during the pass were caused by a stale `.next` cache
  (`Cannot find module './vendor-chunks/clsx@2.1.1.js'`). Fixed by removing
  `.next` and restarting dev; not a code defect. Do not run `next build`
  while `next dev` holds `.next`.

## Follow-up

- Revert the auth bypass before real auth integration (0025 follow-up, still
  open).
- Resolve the two conflicts above with the product owner.
- Tablet / Mobile / Light Mode variants not implemented.
- Interactive behavior (drag between board columns, log composer submit,
  filter state, settings save) is static markup only; wiring to handlers is
  Phase C.
- Commit blocked: `origin/main` push fails (141.51 MB SWC binary exceeds
  GitHub 100 MB limit). Work stays local until history is rewritten.

## Related entries

- Prior: `0025-runtime-fix.md`.
