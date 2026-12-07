# ADR-0006: Before/After task change record

> **Status:** Accepted | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/02-data-model.md` `task_changes`, `revision_type`
- `docs/prd/03-ui-screens.md` Task detail Before / After

## Context

The owner wants to capture what changed on a task, usually a UI change, with
before/after screenshots or text.

## Decision

An optional `task_changes` record (0..1 per task) with a `revision_type`
(`ui` | `functional`). Before and After are each a rich text note or a
screenshot. Screenshots are stored separately from the general attachment list
under `<task_id>/changes/`. Included in JSON and Markdown export.

## Alternatives considered

| Option | Trade-off |
|---|---|
| Reuse general attachments | Pollutes the attachment list (owner said separate) |
| Many records over time | More complexity; owner chose one optional record |

## Consequences

New enum + table. A `registerChangeImage` upload step is finalized in Phase C.
Screenshots removed with the task.

## Status

Accepted.
