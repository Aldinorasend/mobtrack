# ADR-0003: Derived status via rollup

> **Status:** Accepted | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` G4, Principles
- `docs/prd/02-data-model.md` Rollup

## Context

Parent status must stay trustworthy without manual bookkeeping.

## Decision

Parent status is computed, never typed. `rollup_status` precedence: `blocked`
> `review` > `done` > `in_progress` > `todo` > `backlog`; no children →
`backlog`. Summary views expose status, counts, and progress.

## Alternatives considered

| Option | Trade-off |
|---|---|
| Manual parent status | Drifts from reality (anti-goal) |
| Client-side rollup | Duplicated, fragile logic |

## Consequences

Status is read-only for parents with an info tooltip. Progress counts tasks
only.

## Status

Accepted.
