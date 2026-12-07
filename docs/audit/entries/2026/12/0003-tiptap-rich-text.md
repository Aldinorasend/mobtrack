# Audit Entry 0003 — TipTap rich text editor (product change)

> **Date:** 2026-12-07 | **Executor:** OpenCode (DeepSeek V4 Pro) | **AI tool used:** Yes

## Responsible developer

- **Developer:** TBA (project owner)
- **Attribution source:** OpenCode conversation — owner directive "Langsung pake
  tip tap rich text", 2026-12-07.

## Purpose

Resolve the product-principle conflict: replace "long text is plain text, no
rich text editor in v1" with the TipTap rich text editor, across the PRD and
the distilled product context.

## Changes

**Modify:**

- `docs/prd/01-product.md` — Principle 5 → TipTap rich text editor.
- `docs/prd/03-ui-screens.md` — Task description edit → TipTap rich text editor.
- `docs/prd/05-slicing.md` — Added `@tiptap/react @tiptap/starter-kit`
  dependency; clarified TipTap is the sole exception to the shadcn-only UI rule.
- `docs/product/product-context.md` — Principle 5 wording aligned to TipTap.

**Add:** none.

**Delete:** none.

## Verification

- `grep` for `plain text|rich text|editor|tip tap` across `docs/**/*.md`
  confirmed the only PRD references needing change were `01-product.md` line 74
  and `03-ui-screens.md` line 452. The remaining "plain text" matches refer to
  status/meta presentation (dot + text, not a pill), which is unchanged.
- Build/lint/typecheck — **not run**: no `package.json`.

## Risks

- The Figma design (`docs/design/`) and `08-design-system.md` component contract
  were authored for plain text and have no rich text editor component. The
  `MT/RichTextEditor` component is not yet designed. **Design gap, TBA.**
- Scope of rich text (task description only vs also log bodies) is not yet
  finalized; see the before/after follow-up.

## Follow-up

- Decide whether log entry bodies also use TipTap.
- Add a `MT/RichTextEditor` component to `08-design-system.md` and the Figma
  design when the design is updated.

## Related entries

- Prior: `0002-product.md` (this change supersedes the product context shipped
  there).
- Next: before/after task feature (pending owner decision on shape).
