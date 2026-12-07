# ADR-0005: TipTap rich text editor

> **Status:** Accepted | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` Principles (revised 2026-12-07)
- `docs/prd/03-ui-screens.md` Task detail, Logs

## Context

Long text was originally plain text. The owner revised it so long text is
structured and readable.

## Decision

Long text (task description, log body, before/after text) uses the TipTap rich
text editor. TipTap is the sole exception to the shadcn-only UI rule (it is an
editor engine, not a UI library). Designed by code in Phase B, not via a Figma
pass.

## Alternatives considered

| Option | Trade-off |
|---|---|
| Plain textarea | Not structured/readable (rejected by owner) |
| Other editor (Lexical, Slate) | TipTap chosen for ecosystem fit |

## Consequences

New dependencies (`@tiptap/react`, `@tiptap/starter-kit`). Export must
serialize rich text. No `MT/RichTextEditor` component exists in the Figma
design yet.

## Status

Accepted.
