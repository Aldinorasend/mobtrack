# Slicing Guideline

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

Deterministic guide for slicing the MobTrack UI. Written so a cheap AI model can
follow it without hallucinating: every step names the exact branch, files, and
component names. Do not read the whole PRD — read only the file each step
points to.

## Read order

1. `branching.md` — git rules (branch, commit, merge).
2. `feature-guide.md` — per-feature slicing steps and vocabulary.
3. The feature spec each step points to (`docs/features/<slug>.md`).

## Hard rules

- Never invent a route, component, token, status, or dependency.
- Never hardcode a hex color. Use the tokens in `src/app/globals.css`.
- One feature per branch. Do not touch files outside the feature's scope.
- Every feature must pass `pnpm typecheck` and `pnpm lint` before review.

## Sources of truth

| What | Where |
|---|---|
| Colors, radius, fonts, type scale | `src/app/globals.css` (source: `docs/design/tokens.json`) |
| Component → file mapping | `docs/prd/05-slicing.md` "Component mapping" |
| Component variants & states | `docs/prd/08-design-system.md` "Component contract" |
| Screen layout & states | `docs/prd/03-ui-screens.md` (the screen's section) |
| Feature requirements | `docs/features/<slug>.md` |
| Data shapes | `docs/prd/06-backend.md` "Queries" (Phase B uses fixtures) |
