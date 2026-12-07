# Audit Entry 0022 — decisions/ folder

> **Date:** 2026-12-07 | **Executor:** OpenCode (DeepSeek V4 Pro) | **AI tool used:** Yes

## Responsible developer

- **Developer:** TBA (project owner)
- **Attribution source:** OpenCode conversation — "lanjut ke decisions dan ai".

## Purpose

Create the decisions folder: README plus ADRs for the approved architecture
decisions.

## Changes

**Add:**
- `docs/decisions/README.md`
- `docs/decisions/ADR-0001-stack.md`
- `docs/decisions/ADR-0002-single-admin-rls.md`
- `docs/decisions/ADR-0003-derived-status.md`
- `docs/decisions/ADR-0004-data-boundary.md`
- `docs/decisions/ADR-0005-tiptap-rich-text.md`
- `docs/decisions/ADR-0006-before-after.md`

**Modify:** none. **Delete:** none.

## Verification

- Each ADR references a PRD source. Build/lint/typecheck — **not run**: no
  `package.json`.

## Risks

- None. All six ADRs reflect decisions already approved in the PRD or by the
  owner.

## Related entries

- Next: `0023-ai.md`.
