# Product Context

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` — authoritative for everything here.

## Problem

A solo mobile developer plans work mentally and across scattered notes.
Deadlines slip because no single place shows what is running, what is blocked,
and what is due. Lessons from a hard task are lost, so the same problem gets
solved twice. (`01-product.md` Problem)

## Vision

One private workspace where the whole mobile development effort is broken into
tabs, modules, sub modules, and tasks. Each task carries its deadline, state,
blockers, lessons, and screenshots. Opening the app answers three questions in
seconds: what is next, what is late, what did I learn. (`01-product.md` Vision)

## User

Exactly one user: the owner, acting as super admin. No sign-up, no invite, no
roles, no sharing, no commenting. The email in `ADMIN_EMAIL` is the only account
that can sign in. (`01-product.md` User)

## Goals

- G1. Record every work item in one hierarchy matching how the work is organized.
- G2. Show deadlines at Module, Sub Module, and Task level, plus actual finish.
- G3. Keep a dated history of obstacles, challenges, knowledge, and notes per task.
- G4. Make status trustworthy: parent status always computed from children.
- G5. Make data portable: full export to Markdown per tab and JSON dump.
- G6. Keep screenshots and error captures attached to their task.

(`01-product.md` Goals)

## Non-goals (v1)

Collaboration, sharing, roles, teams, notifications, time tracking, offline/PWA,
recurring tasks, native mobile app, files outside tasks, multi-language UI,
light theme, public sharing, third-party integrations. (`01-product.md`
Non-goals)

## Anti-goals

The product fails if status becomes manual again, if the hierarchy forces more
clicks than a flat checklist, if the task screen becomes an unfilled 20-field
form, or if data lives only in the cloud with no export path. (`01-product.md`
Anti-goals)

## Principles

1. Status is computed, never typed.
2. Depth is optional — empty branches are valid.
3. Any node is created from its parent screen, in place, no reload.
4. Deadline is a day, not a time. `completed_at` is a timestamp.
5. Long text uses the TipTap rich text editor.
6. Destructive actions require confirmation, described in full.

(`01-product.md` Product principles)

## Scope summary

Hierarchy CRUD (tabs → modules → sub modules → tasks), kanban board and list per
sub module, derived status and progress, dated task logs, task attachments,
Today dashboard, calendar, search, starter templates, export and import. Full
list in `01-product.md` Scope of v1.

## Success signals

Owner stops keeping a parallel list; no overdue task discovered late; at least
one knowledge entry per completed non-trivial task; a full export can be
restored with no data loss. (`01-product.md` Success signals)
