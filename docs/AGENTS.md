# MobTrack — Documentation Agents

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

Rules for anyone maintaining this documentation system.

## Sources

- `docs/prd/` — authoritative product and backend rules.
- `docs/documentation-plan.md` — how to build and review this system.

## Rules

1. Every maintained document starts with a title, Status, Owner, Last reviewed
   date, and Sources.
2. Statuses: `Draft`, `In review`, `Active`, `Deprecated`, `Template`. Creating
   a document does not make its requirements approved.
3. Classify every claim: **Observed** / **Confirmed** / **Proposed** / **TBA**.
   Never blur them.
4. TBA must name the responsible role and the gate it blocks. Use
   `TBA [UNCONFIRMED]` for missing decisions and `TBA [API CONTRACT REQUIRED]`
   for missing backend contracts.
5. Link to authoritative material. Do not duplicate rules across files.
6. The PRD is the single source of truth for schema, enums, status, and scope.
   Do not invent beyond it.
7. Record conflicts between sources; do not silently pick one.
8. Every content change gets an audit entry. Entries are append-only; correct
   history through a new entry that references the old one.
9. Do not claim a check passed unless it ran. Mark unrun checks explicitly.
