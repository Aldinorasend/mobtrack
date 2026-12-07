# Feature: Before / After (task change record)

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- PRD: `docs/prd/01-product.md` Scope of v1
- PRD: `docs/prd/02-data-model.md` Enums, Tables, RLS, Export, Validation
- PRD: `docs/prd/03-ui-screens.md` Task detail
- PRD: `docs/prd/06-backend.md` Server actions
- Acceptance: `docs/prd/07-acceptance.md` §6b

## 1. Goal, scope, actors

- **Goal:** Capture what changed on a task, usually a visual/UI change, as a
  before/after pair with a revision-type classification.
- **Scope:** Optional record per task. In scope: before/after (screenshot or
  rich text), revision type (UI vs functional), export inclusion.
- **Actors:** the single owner (super admin). No other role exists.

## 2. Confirmed requirements

- Optional per task. (`01-product.md` Scope)
- Classified as UI revision or functional revision. (`02-data-model.md` Enums
  `revision_type`)
- Each side (Before, After) is a screenshot or rich text. (`02-data-model.md`
  Tables `task_changes`)
- Screenshots upload through the attachment flow but store separately from the
  general attachment list, under `<task_id>/changes/`. (`03-ui-screens.md`
  Task detail, `02-data-model.md` Storage)
- Included in JSON and Markdown export. (`02-data-model.md` Export JSON)

## 3. Observed implementation

None. No application code exists.

## 4. Behavior decisions (resolved 2026-12-07)

- **Confirmed:** one `task_changes` row per task (`task_id` unique) — a single
  optional record, not a timeline.
- **Confirmed:** before/after screenshots are stored separately from the
  general attachment list, under `<task_id>/changes/`, as `before_storage_path`
  / `after_storage_path` plus file metadata on `task_changes`.
- **Confirmed:** text sides use TipTap rich text.
- **Confirmed:** the rich text editor component is designed by code in Phase B,
  not via a Figma pass.

## 5. User journeys and business rules

1. Open a task, find the Before / After section (omitted until created).
2. Choose "Add before / after".
3. Set revision type: "UI revision" or "Functional revision".
4. For Before and After, add either a screenshot (upload) or a rich text note,
   or leave a side empty.
5. Save. The record shows as two columns with the revision label.
6. Edit or delete; delete confirms.

Rules: at least one side must be present; a side is text or a screenshot, never
both. (`02-data-model.md` `task_changes_has_side`, `task_changes_no_conflict`)

## 6. Access scope and data handling

- Single admin, RLS `admin_all` policy on `task_changes`. (`02-data-model.md`
  Auth and RLS)
- Screenshots are private bucket objects; served via signed URL. No public URL.

## 7. Backend/API dependencies and missing contracts

- Actions: `createTaskChange`, `updateTaskChange`, `deleteTaskChange`.
  (`05-slicing.md` Actions)
- Query: `getTaskDetail` returns the `task_changes` row for the task.
- Screenshot upload reuses `createUploadUrl` but registers to `task_changes`
  (a `registerChangeImage` step) rather than `task_attachments`.
- Missing contract: exact `getTaskDetail` and action input/output shapes are
  `TBA [API CONTRACT REQUIRED]` — owner: backend engineer, gate: Phase C.

## 8. States

- **Empty:** section omitted (no record).
- **Loading:** skeleton for the two-column layout while the task loads.
- **Add:** low-emphasis "Add before / after" action.
- **Error:** upload failure shows per-file error row; save failure shows toast.
- **Success:** record saved, shown with revision label.
- **Delete:** confirmation dialog names the record; cancel leaves it unchanged.

## 9. Acceptance criteria

Traceable to `07-acceptance.md` §6b: AC-6b.1–AC-6b.6. Evidence: screenshot or
recorded result per check, same as other acceptance sections.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact action/query input-output shapes | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
