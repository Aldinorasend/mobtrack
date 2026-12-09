# Audit Entry 0025 — Fix Phase B runtime failures

> **Date:** 2026-12-07 | **Executor:** OpenCode (DeepSeek V4.1 Flash) | **AI tool used:** Yes

## Responsible developer

- **Developer:** TBA (project owner)
- **Attribution source:** OpenCode conversation — "coba anda yg test kok masih error".

## Purpose

Make the Phase B app actually run: every route must respond, Tailwind must
apply, and the auth bypass must not crash server rendering.

## Changes

**Add:**
- `src/app/(app)/page.tsx` — Today dashboard.
- `src/app/(app)/tasks/page.tsx` — task list with create dialog.
- `src/app/(app)/kanban/page.tsx` — kanban board.
- `src/app/(app)/modules/page.tsx` — module list with create dialog.
- `src/app/(app)/logs/page.tsx` — log filter, composer, timeline.
- `docs/audit/entries/2026/12/0025-runtime-fix.md`

**Modify:**
- `src/app/layout.tsx` — import `./globals.css` (Tailwind was never loaded).
- `src/app/login/page.tsx` — client component; cookie-based bypass; no
  server-side `localStorage` access.
- `src/app/(app)/tasks/[taskId]/page.tsx` — default export, async `params`,
  fixture data, 404 for unknown id.
- `src/app/(app)/layout.tsx` — sidebar shell instead of `max-w-md` wrapper.
- `src/components/layout/app-sidebar.tsx` — real navigation links.
- `src/app/globals.css` — font fallbacks, `text-text-xs` / `text-text-sm`
  aliases.
- `src/components/tasks/task-meta-panel.tsx` — `bg-surface-sunset` typo fixed.
- `src/components/shared/progress-bar.tsx` — inline width style.
- `src/middleware.ts` — auth bypass for demo.

**Delete:** none.

## Verification

Observed, all commands executed:

- `npx tsc --noEmit` — exit 0, no output.
- `npx next build` — success. Routes generated: `/`, `/login`, `/tasks`,
  `/tasks/[taskId]`, `/kanban`, `/modules`, `/logs`. Warnings only (unused
  vars in existing components).
- `npx next dev` on port 3000, requests with `Invoke-WebRequest`:
  - `/` 200, `/login` 200, `/tasks` 200, `/tasks/2` 200, `/kanban` 200,
    `/modules` 200, `/logs` 200.
- CSS `/_next/static/css/app/layout.css` size 28475 bytes; contains
  `.bg-surface-base`, `.text-text-primary`, `.rounded-pill`,
  `.text-text-sm`, `.bg-accent-default`.

Root causes fixed (observed):

1. `ReferenceError: localStorage is not defined` on `/login` — server render
   read `localStorage`.
2. `The default export is not a React Component in "/tasks/[taskId]/page"` —
   page exported `TaskDetail` only.
3. `GET / 404` — no root page.
4. Tailwind utilities absent — `globals.css` never imported.

## Risks

- Auth bypass is for local demo only. It must be reverted before any auth
  integration. Marked `Proposed`, not approved behavior.
- Feature pages use fixtures, not Supabase. Phase C still pending.

## Related entries

- Prior: `0024-delivery.md`.
