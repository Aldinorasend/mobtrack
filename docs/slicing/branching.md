# Branching Rules

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

One feature per branch. The branch name derives from the feature folder
(`docs/features/`).

## Branch naming

```
features/<slug>
```

`<slug>` is the `docs/features/<file>.md` basename, exactly.

Foundation (scaffold, tokens, shared primitives, app shell) is the only
non-feature branch:

```
features/00-scaffold
```

## Branch list

| Branch | Feature spec |
|---|---|
| `features/00-scaffold` | — (foundation) |
| `features/authentication` | `docs/features/authentication.md` |
| `features/tabs` | `docs/features/tabs.md` |
| `features/modules` | `docs/features/modules.md` |
| `features/sub-modules` | `docs/features/sub-modules.md` |
| `features/tasks` | `docs/features/tasks.md` |
| `features/kanban` | `docs/features/kanban.md` |
| `features/task-detail` | `docs/features/task-detail.md` |
| `features/logs` | `docs/features/logs.md` |
| `features/attachments` | `docs/features/attachments.md` |
| `features/before-after` | `docs/features/before-after.md` |
| `features/derived-status` | `docs/features/derived-status.md` |
| `features/today` | `docs/features/today.md` |
| `features/calendar` | `docs/features/calendar.md` |
| `features/search` | `docs/features/search.md` |
| `features/templates` | `docs/features/templates.md` |
| `features/export` | `docs/features/export.md` |
| `features/import` | `docs/features/import.md` |

## Workflow per feature

1. Start from `main`, up to date:
   ```
   git checkout main
   git pull
   git checkout -b features/<slug>
   ```
2. Build the feature (see `feature-guide.md`).
3. Verify:
   ```
   pnpm typecheck
   pnpm lint
   ```
4. Commit:
   ```
   git add .
   git commit -m "feat(<slug>): <summary>"
   ```
   Foundation uses `chore(scaffold): <summary>`.
5. Review, then merge back to `main`.

## Rules

- Never commit directly to `main`.
- Never merge a branch that fails `pnpm typecheck` or `pnpm lint`.
- Never touch files outside the feature's scope in `feature-guide.md`.
- One branch = one feature = one commit.
- The next branch starts from `main` after the previous merge.
