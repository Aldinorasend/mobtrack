# Architecture

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/00-index.md` — stack and phase order.
- `docs/prd/05-slicing.md` — folder structure and data boundary.
- `docs/prd/06-backend.md` — Supabase setup, RPC, server actions, queries.
- `docs/prd/02-data-model.md` — schema, RLS, storage.

## System type

**Confirmed.** Web application (Next.js 15 App Router), single user (super
admin). No native app, no collaboration, no multi-tenancy.

## Stack

**Confirmed** (`00-index.md`).

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Database | Supabase Postgres |
| Auth | Supabase Auth (email + password, signup disabled) |
| Storage | Supabase Storage (private bucket `task-attachments`) |
| Validation | Zod |
| Drag and drop | dnd-kit |
| Dates | date-fns |
| Deploy | Vercel + Supabase Cloud |

## Boundaries

**Confirmed** (`05-slicing.md`, `06-backend.md`).

- Frontend reads data only through `src/lib/queries/*`. No component imports the
  Supabase client directly, except `lib/supabase/*`.
- Every mutation goes through `src/lib/actions/*` with `"use server"`.
- During Phase B, queries may return fixtures (`NEXT_PUBLIC_USE_FIXTURES=true`).
  Phase C deletes fixtures and implements real queries; no component changes.
- Server actions validate with Zod, verify `is_admin`, then write through the
  user-scoped client so RLS is enforced. They never throw to the client.
- Multi-row operations (reorder, move, apply template, import) are `security
  definer` RPC functions that check `is_admin()` internally.
- `SUPABASE_SECRET_KEY` is server-only. Never referenced from client code.

## Rendering strategy

**Confirmed** (`05-slicing.md`).

- App shell is a server component; session read via `@supabase/ssr`.
- Pages are server components calling query functions.
- Interactive islands are client components (sidebar, dialogs, forms, board,
  calendar filters, search, log composer, upload).
- Kanban drag uses `useOptimistic`; failure reverts with a toast.

## Data ownership and authorization

**Confirmed** (`02-data-model.md`).

- One admin allowlist row (`app_admins`) gates all access via `is_admin()`.
- RLS enabled on all data tables; one `admin_all` policy per table.
- `app_admins` has RLS enabled and no policy (secret-key read only).

## Unresolved (Proposed / TBA)

| Item | State | Owner |
|---|---|---|
| Supabase project region | `TBA [UNCONFIRMED]` | Product owner |
| Deploy target details | `TBA [UNCONFIRMED]` | Product owner |
| RPC return shapes not yet in `06-backend.md` | `TBA [API CONTRACT REQUIRED]` | Backend engineer |

No implementation-specific choices beyond the PRD are approved at this time.
Anything the PRD leaves open is Proposed or TBA here, never assumed.
