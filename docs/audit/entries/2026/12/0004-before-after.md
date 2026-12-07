# Audit Entry 0004 — Before/After feature + log body rich text

> **Date:** 2026-12-07 | **Executor:** OpenCode (DeepSeek V4 Pro) | **AI tool used:** Yes

## Responsible developer

- **Developer:** TBA (project owner)
- **Attribution source:** OpenCode conversation — owner directives: before/after
  "opsional, biasanya untuk tampilan dulu ... klasifikasi revisi ui atau
  fungsional"; log body "ikut TipTap", 2026-12-07.

## Purpose

Add the optional Before / After task feature (UI vs functional revision
classification, screenshot or rich text) and apply TipTap rich text to log
entry bodies, across the PRD and the feature spec.

## Changes

**Modify:**

- `docs/prd/01-product.md` — Added before/after to Scope of v1.
- `docs/prd/02-data-model.md` — Added `revision_type` enum, `task_changes`
  table, RLS enable + policy note, export array, and validation rule.
- `docs/prd/03-ui-screens.md` — Added Before / After section to task detail
  (renumbered Attachments → 3, Logs → 4); log body now TipTap rich text;
  mobile order updated.
- `docs/prd/05-slicing.md` — Added `createTaskChange`/`updateTaskChange`/
  `deleteTaskChange` actions, `BeforeAfter` component mapping and folder entry.
- `docs/prd/06-backend.md` — Added `revision_type` to `0002_enums`; "six" →
  "seven" data tables (import and export).
- `docs/prd/07-acceptance.md` — Added §6b Before / After (AC-6b.1–6b.6), log
  rich text AC-5.15, and AC-11.3 "six" → "seven arrays".

**Add:**

- `docs/features/before-after.md`
- `docs/features/README.md`

**Delete:** none.

## Verification

- `grep` for `six` confirmed and fixed all references ("six data tables",
  "six tables", "six arrays"). No "six" remains in PRD.
- `grep` for `task_attachments` located all insertion points; edits applied
  without overlap.
- Build/lint/typecheck — **not run**: no `package.json`.

## Risks

- The "0..1 per task" shape is a Proposal; the owner did not explicitly choose
  one record vs many. Recorded as an open question in `before-after.md`.
- `MT/RichTextEditor` component is still missing from the Figma design and
  `08-design-system.md`. Design gap, unblocked but pending.
- Schema is now in the PRD but the enum/table SQL has not been applied to any
  database (Phase C not started).

## Follow-up

- Owner to confirm before/after shape (one vs many) and screenshot placement.
- Add `MT/RichTextEditor` to `08-design-system.md` and the Figma design.

## Related entries

- Prior: `0003-tiptap-rich-text.md` (rich text editor decision).
- Next: remaining feature specs (`authentication.md`, etc.).
