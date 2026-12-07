# MobTrack — UI Slicing Execution Plan

Phase B execution guide. Breaks the UI slicing into one reviewable feature
per commit, so revisions stay scoped and never pile up at the end.

## Scope

- **In scope:** Phase B only. Build the UI from the approved Figma frames with
  a fixture data layer. No backend wiring.
- **Out of scope:** Phase C (Supabase migrations, RLS, storage, auth wiring).
  That gets its own plan.

## Ground rules

- Visual source of truth is `docs/design/tokens.json` plus the Figma frames,
  never a screenshot guess.
- Phase B reads data through `src/lib/queries/*` with fixtures controlled by
  `NEXT_PUBLIC_USE_FIXTURES=true`. No component imports the Supabase client
  directly.
- Every commit must pass `pnpm typecheck` and `pnpm lint` and visually match
  its Figma frame before it is reviewed.
- Review gate: commit → review → approve → next commit. A revision is scoped
  to one feature.

## Commit convention

```
<type>(slicing): <feature>
```

Types: `chore` for scaffold/baseline, `feat` for feature work.

## Branch strategy

One feature per branch, so work stays isolated and merges stay small.

- Base: `main`.
- Branch naming: `slicing/<NN>-<slug>` (e.g. `slicing/01-scaffold`).
- Each step is committed on its branch, reviewed, then merged back to `main`.
- The next branch starts from `main` after the previous merge.

## Execution order

### Step 0 — Commit design baseline

```
chore(design): commit Figma design specs and route reference
```

The design is complete but not committed. Commit it so slicing starts from a
clean baseline.

Files: the 7 modified and 2 untracked files under `docs/design/`.

### Step 1 — Foundation

```
chore(scaffold): init Next.js 15 app, tokens, theme, fonts
```

- `next@15`, Tailwind CSS v4, shadcn/ui init, Geist and Geist Mono fonts,
  TipTap (`@tiptap/react`, `@tiptap/starter-kit`).
- `globals.css` `@theme` block populated from `tokens.json`.
  `<html lang="en" class="dark">`.
- A `.light` block populated from `lightOverrides` for future use, not shipped.
- DoD: `pnpm dev` runs, a blank page renders the tokens, no hardcoded hex.

### Step 2 — Shared primitives

```
feat(slicing): add shared components and form primitives
```

- `StatusLabel`, `StatusFilterChip`, `DeadlineText`, `ProgressBar`,
  `MetricStrip`, `EmptyState`, `ConfirmDialog`.
- Dialog and form primitives: label, input, textarea, date popover.
- `lib/constants.ts`, `lib/utils/date.ts`, `lib/utils/status.ts`,
  `lib/utils/cn.ts`.
- DoD: each component matches Figma, rendered on a scratch route for review.

### Step 3 — App shell + login

```
feat(slicing): add app shell and login route
```

- App `layout.tsx`, sidebar (256px collapsing to 64px rail), top bar, mobile
  bottom tab bar, breadcrumbs.
- `middleware.ts` auth guard redirecting to `/login?next=`.
- `/login` page.
- DoD: navigation works at all three breakpoints, guard is active, login
  matches its frame including the invalid-credentials error state.

### Step 4 — Today dashboard

```
feat(slicing): add Today dashboard with fixtures
```

- Metric strip, Needs attention (grouped), In progress, right column (By tab,
  Recently finished, Latest knowledge).
- Empty account onboarding panel.
- DoD: matches the `02 Today` frame (populated and empty), skeleton and error
  states present.

### Step 5 — Tabs list

```
feat(slicing): add Tabs overview list
```

- Seven-column table, reorder, template entry point, empty state.

### Step 6 — Tab detail

```
feat(slicing): add Tab detail screen
```

- Module rows, inline rename, dialogs, overflow menu.

### Step 7 — Module detail

```
feat(slicing): add Module detail screen
```

- Sub module rows, status line, "Latest child due ..." deadline hint.

### Step 8 — Sub Module list view

```
feat(slicing): add Sub Module list view
```

- Table plus mobile card rows, footer add row, sort state in the URL.

### Step 9 — Sub Module kanban board

```
feat(slicing): add Sub Module kanban board
```

- Six columns, dnd-kit, Backlog/Done collapse rail, keyboard move menu,
  `useOptimistic`.
- DoD: drag across columns works, dropping into Done sets `completed_at`,
  failure rolls back and shows a toast.

### Step 10 — Task detail

```
feat(slicing): add Task detail screen
```

- Description edit (TipTap), metadata rail, Before/After section (revision
  type, screenshot or text), logs timeline with type filter and composer,
  attachments list with upload dropzone and preview.
- Largest commit. If it feels too big during execution, split it:
  `feat(slicing): add task logs timeline` then
  `feat(slicing): add task attachments`.

### Step 11 — Calendar

```
feat(slicing): add Calendar view
```

- Month grid, mobile agenda, filters popover, `+N more` day popover.

### Step 12 — Search

```
feat(slicing): add Search screen
```

- 250ms debounce, URL params, section groups, escaped highlight.

### Step 13 — Settings

```
feat(slicing): add Settings screens
```

- Account, Templates, Data (export/import/danger zone). Sub-nav plus mobile
  select switcher.

### Step 14 — Responsive + states pass

```
feat(slicing): add loading, empty, error states and responsive pass
```

- 390 / 768 / 1440 pass. Loading skeleton, empty, and error states on every
  route.
- Focus rings, reduced-motion, dark token contrast.
- DoD: every item in the `03-ui-screens.md` pre-delivery checklist passes.

## Definition of done (Phase B)

From `05-slicing.md`:

- Every frame in the Figma file has a matching route or dialog.
- No hardcoded colors, spacing outside the scale, or ad hoc text sizes.
- `pnpm typecheck` and `pnpm lint` pass.
- No `any` in new code. No `console.log` left behind.
- All interactive elements reachable by keyboard.
- Fixtures type-check against the same return types as the real queries.

## Result

One feature per branch (`slicing/<NN>-<slug>`), one commit per branch, merged
to `main` after review. The Phase B definition of done is the final gate.
