# Audit Entry 0028 — Delete stale feature branches

> **Date:** 2026-12-09 | **Executor:** OpenCode (MiMo-V2.6-Flash) | **AI tool used:** Yes

## Responsible developer

- **Developer:** TBA (project owner)
- **Attribution source:** OpenCode conversation — "delete all branches saat ini
  kecuali main".

## Purpose

Leave only `main` in the repository, locally and on `origin`.

## Observed state before the change

- Local branches: `main` plus nine `features/*` branches.
- Remote branches: `origin/main` plus the same nine `features/*` branches.
- After the history rewrite in `0027`, those branches pointed at commits that
  are no longer ancestors of `main`. Their content is already in `main` at
  `ab2b96e6`.

## Changes

**Delete, local and remote:**

- `features/00-scaffold`
- `features/authentication`
- `features/kanban`
- `features/logs`
- `features/modules`
- `features/sub-modules`
- `features/tabs`
- `features/task-detail`
- `features/tasks`

**Add:**

- `docs/audit/entries/2026/12/0028-branch-cleanup.md`

No tracked file content changed by the branch deletion.

## Verification

Observed, all commands executed:

- `git branch --format='%(refname:short)'` — only `main`.
- `git branch -r --format='%(refname:short)'` after `git fetch origin
  --prune` — only `origin` and `origin/main`.
- `git status -sb` — `## main...origin/main`, clean, no ahead/behind.

## Risks

- The nine branch refs are gone from `origin`. Their old commits remain in the
  server object store until GitHub garbage-collects them, and in the local
  reflog for a limited time. Recovery is not guaranteed.
- Any external clone that still tracks a deleted remote branch keeps its stale
  ref until it runs `git fetch --prune`.

## Follow-up

- Create feature branches from `main` for new work, per
  `docs/slicing/branching.md`.

## Related entries

- Prior: `0027-history-cleanup.md`.
