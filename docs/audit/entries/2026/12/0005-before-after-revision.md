# Audit Entry 0005 — Before/After shape revision

> **Date:** 2026-12-07 | **Executor:** OpenCode (DeepSeek V4 Pro) | **AI tool used:** Yes

## Responsible developer

- **Developer:** TBA (project owner)
- **Attribution source:** OpenCode conversation — owner decisions: (1) one
  record per task, optional; (2) before/after screenshots separate from the
  attachment list; (3) rich text editor designed by code, not Figma,
  2026-12-07.

## Purpose

Resolve the open before/after decisions and revise the schema so before/after
screenshots are stored separately from the general attachment list.

## Changes

**Modify:**

- `docs/prd/02-data-model.md` — `task_changes` now stores screenshot paths
  (`before_storage_path` / `after_storage_path` + file metadata) instead of
  `task_attachments` foreign keys; Storage and Export rules updated for the
  `changes/` path.
- `docs/prd/03-ui-screens.md` — Before/After screenshots stored separately from
  the attachment list.
- `docs/prd/06-backend.md` — Delete-with-files collects before/after paths;
  Storage details note the `changes/` path.
- `docs/features/before-after.md` — Proposed behavior moved to Confirmed;
  open questions resolved.

**Add:** none. **Delete:** none.

## Verification

- Schema: `task_changes` no longer references `task_attachments`; confirmed by
  grep that `before_attachment_id` / `after_attachment_id` no longer appear.
- Build/lint/typecheck — **not run**: no `package.json`.

## Risks

- The `changes/` storage path and `registerChangeImage` flow are design-by-code
  and will be finalized in Phase B/C; no Figma pass is planned.

## Follow-up

- Finalize `registerChangeImage` action shape in Phase C.

## Related entries

- Prior: `0004-before-after.md` (this entry supersedes its schema).
- Next: `0006-authentication.md`.
