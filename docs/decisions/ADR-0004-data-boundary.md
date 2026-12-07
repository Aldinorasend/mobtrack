# ADR-0004: Slicing data boundary (queries/actions + fixtures)

> **Status:** Accepted | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/05-slicing.md` Data boundary

## Context

Phase B builds UI before the backend exists; Phase C must swap the data source
without touching components.

## Decision

Components read only through `src/lib/queries/*` and mutate only through
`src/lib/actions/*`. Phase B returns fixtures behind `NEXT_PUBLIC_USE_FIXTURES`;
Phase C implements the real queries and deletes fixtures. No component imports
the Supabase client directly.

## Alternatives considered

| Option | Trade-off |
|---|---|
| Inline Supabase in components | Phase C rewrite required |
| Mock service worker | More tooling, less type-safe |

## Consequences

A clean, typed boundary; fixtures must match query return types exactly.

## Status

Accepted.
