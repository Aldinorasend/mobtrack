# MobTrack - PRD Index

Personal project management web app for a solo mobile developer.
Single user (super admin). Hierarchy: Tab -> Module -> Sub Module -> Task.
Every level supports full CRUD. Tasks carry kanban status, deadlines, dated
reflection logs, and attachments.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Database | Supabase Postgres |
| Auth | Supabase Auth (email + password, signup disabled) |
| Storage | Supabase Storage (private bucket) |
| Validation | Zod |
| Drag and drop | dnd-kit |
| Dates | date-fns |
| Deploy | Vercel + Supabase Cloud |

## Document map

Read in this order. Do not skip.

| # | File | Purpose |
|---|---|---|
| 00 | `00-index.md` | This file. Reading order and agent rules. |
| 01 | `01-product.md` | Vision, goals, non-goals, scope, glossary. |
| 02 | `02-data-model.md` | Tables, enums, rollup rules, RLS, export format. |
| 03 | `03-ui-screens.md` | Screen inventory, navigation, states, responsive rules. |
| 04 | `04-figma-brief.md` | Ready-to-run brief for the Figma MCP session. |
| 05 | `05-slicing.md` | Next.js structure, components, data flow, server actions. |
| 06 | `06-backend.md` | Supabase migrations, RLS, storage, seed, query contracts. |
| 07 | `07-acceptance.md` | Definition of done and per-feature checklists. |
| 08 | `08-design-system.md` | Tokens, component contract, shadcn mapping, demo data. |

Supporting artifacts:

- `docs/design/DESIGN.md` - Stitch-ready semantic design system synthesized
  from tokens and screen specs.
- `docs/design/routes-reference.md` - exhaustive route, sub-view, dialog, and
  state reference across Desktop, Tablet, and Mobile.
- `docs/design/stitch-prompts.md` - complete Stitch prompt library for every
  route, sub-view, breakpoint, dialog, and Light Mode variant.
- `docs/design/figma-prototype-spec.md` - OpenCode Figma execution guide and
  prototype wiring specification.
- `docs/design/tokens.json` - flat Tailwind v4 token map with canonical dark
  and light values.
- `docs/design/screenshots/` - one export per approved frame.

## Execution order

1. Phase A - Design. Run `04-figma-brief.md` in a Figma MCP session. Produce
   frames and components. Do not write product code yet.
2. Phase B - Slicing. Run `05-slicing.md` against the approved Figma output.
   Build UI with mock data or a typed data layer stub.
3. Phase C - Backend. Run `06-backend.md`. Apply migrations, RLS, storage,
   auth, seed. Wire UI to real data.
4. Phase D - Verification. Run `07-acceptance.md`. Every checklist item must
   pass before the build is called done.

Each phase is a gate. A phase starts only when the previous phase output is
approved.

## Agent rules

- `02-data-model.md` is the single source of truth for schema. Do not invent
  fields, tables, or enums beyond it.
- `01-product.md` scope wins. Anything under non-goals must not be built even
  if it looks cheap.
- Derived status is read-only in the UI. Never expose a manual status control
  for Tab, Module, or Sub Module.
- All UI copy and all documents are in English.
- Design is dark-first and v1 ships dark only. Light tokens are provisional; do
  not add a theme switch.
- Visual values come from `docs/design/tokens.json`, not from screenshots. Do
  not add a color, radius, or font outside that file.
- All user data operations must go through Supabase with RLS enforced. No
  service-role key in the browser.
- Never delete a task row to "hide" it; use cascade explicitly and confirm in
  the UI before destructive actions.
- Dates are stored as `date` for start and due dates, `timestamptz` for
  timestamps. Never store a date as text.
- Timestamps are stored in UTC. Render in the user's local timezone.

## Environment variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=              # server only, used by seed and import
ADMIN_EMAIL=                      # only email allowed to sign in
```

`SUPABASE_SECRET_KEY` is server-only. It must never be referenced from a
client component or bundled into the browser build.

## Local commands

```
pnpm install
pnpm dev
pnpm build
pnpm lint
pnpm typecheck
npx supabase start                 # optional local Supabase
npx supabase db push               # apply migrations to linked project
npx supabase gen types typescript --linked > src/types/database.ts
```

## Naming

- Product name: MobTrack. Rename free later; it appears in one place
  (`src/lib/constants.ts`).
- Code, routes, schema, and docs use English.
- Log type values follow the user's vocabulary: `obstacle`, `challenge`,
  `knowledge`, `notes`.
