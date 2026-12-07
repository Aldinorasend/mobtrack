# Change Audit

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Purpose

One Markdown entry per logical task that changes repository content: code,
tests, configuration, scripts, CI, and documentation.

## Entry location

`docs/audit/entries/YYYY/MM/<id>.md`, where `<id>` is a zero-padded sequence
number per month.

## Entry format

Each entry records:

- **Responsible developer** and attribution source (conversation, ticket, PR).
- **Executor** (human or agent) and **AI tool** if used.
- **Purpose** — one line.
- **Changes** — a list of add/modify/delete with repository-relative paths.
- **Verification** — commands run and exact outcomes; unrun checks marked
  explicitly.
- **Risks** — what could go wrong.
- **Follow-up** — outstanding work.
- **Related entries** — links to prior/next entries.

## Rules

1. Append-only. Correct history by writing a new entry that references the old
   one; never rewrite a committed entry.
2. Never claim a check passed unless it ran. Write "not run" with the reason.
3. One entry per logical task, not per file.
4. Preserve unrelated changes: an entry lists only what that task changed.

## Validation

Add audit validation to the repository's existing check/CI workflow when
feasible. Do not claim merge blocking until the remote required status check is
configured and verified.
