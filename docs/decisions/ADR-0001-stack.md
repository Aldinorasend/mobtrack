# ADR-0001: Stack — Next.js + Tailwind/shadcn + Supabase

> **Status:** Accepted | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/00-index.md` Stack

## Context

Greenfield web app for one developer. Needs fast iteration, a Postgres data
layer, auth, and file storage with minimal infrastructure.

## Decision

Next.js 15 (App Router, TypeScript) with Tailwind CSS v4 and shadcn/ui;
Supabase for Postgres, Auth, and Storage; Zod for validation; dnd-kit for
drag and drop; date-fns for dates; deployed on Vercel + Supabase Cloud.

## Alternatives considered

| Option | Trade-off |
|---|---|
| Separate API server + SPA | More moving parts; no server components |
| Raw CSS / other UI kit | Slower; shadcn is required by the PRD |

## Consequences

Server components and server actions are the default rendering/mutation path.
One cloud vendor covers data, auth, and storage. `SUPABASE_SECRET_KEY` is
server-only.

## Status

Accepted.
