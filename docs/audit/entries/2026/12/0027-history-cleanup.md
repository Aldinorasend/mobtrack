# Audit Entry 0027 — Clean local history and commit desktop work to main

> **Date:** 2026-12-09 | **Executor:** OpenCode (MiMo-V2.6-Flash) | **AI tool used:** Yes

## Responsible developer

- **Developer:** TBA (project owner)
- **Attribution source:** OpenCode conversation — "merge ke main semua dengan
  deskripsi lengkap".

## Purpose

Put all desktop implementation work on `main` with a complete commit
description, without build output or installed dependencies, so the branch can
be pushed.

## Observed state before the change

- `main` was 3 commits ahead of `origin/main` and the working tree was clean.
- Commit `9b7c2b9a` ("chore: add all feature implementations and slicing
  guidelines to main") recorded 43,759 files, 43,704 of them under
  `node_modules/`.
- Commit `295b717b` removed `node_modules/` from the index.
- Commit `eebd4173` ("slicing") recorded 124 files under `.next/` build output
  together with the desktop source changes. Its commit message carried no
  description.
- Those three commits were local only; `origin/main` still pointed at
  `632b35f8`.

## Changes

**Modify:**

- `.gitignore` — add `.next/` and `tsconfig.tsbuildinfo`.

**History (local only, unpushed):**

- Squash `9b7c2b9a`, `295b717b`, `eebd4173` into one commit on top of
  `origin/main` (`632b35f8`).
- Exclude `node_modules/`, `.next/`, and `tsconfig.tsbuildinfo` from the
  commit. `tsconfig.tsbuildinfo` is untracked as generated output.
- Commit message carries the full description of the desktop implementation.

**Add:**

- `docs/audit/entries/2026/12/0027-history-cleanup.md`

**No source file content changed by this entry.** The staged tree equals the
previous working tree minus generated artifacts.

## Verification

Observed, all commands executed:

- `git diff --cached --name-only` filtered for `^(node_modules|\.next)/` and
  `tsconfig.tsbuildinfo` — 0 matches.
- `git diff --cached --stat` — 40 files, 8,988 insertions; no binary or
  generated artifacts.
- `npx tsc --noEmit` — exit 0.
- `npx next build` — compiled successfully, 11 routes plus middleware; one
  lint warning (`src/middleware.ts` unused `request`).
- Dev server smoke test — all 11 routes returned HTTP 200.

## Risks

- Local history rewrite discards the three old commit objects. They were never
  pushed, so `origin/main` is unaffected. Reflog still holds them locally.
- `tsconfig.tsbuildinfo` is no longer tracked. Any tooling that expected it in
  the repository must regenerate it.
- The commit still contains the Phase B runtime baselines in
  `src/lib/actions/types.ts`, `src/lib/queries/tasks.ts`,
  `src/lib/utils/date.ts`, and `src/lib/utils/status.ts`; these are kept even
  though the rewritten pages use `src/lib/fixtures/mobtrack.ts`.

## Follow-up

- Push the rewritten `main` to `origin/main`.
- The two conflicts recorded in `0026` remain open: "Bug Fixes Blocked" rollup
  mismatch and the Needs attention count (4 vs 5).
- Revert the auth bypass before real auth integration.

## Related entries

- Prior: `0026-desktop-figma-implementation.md`.
