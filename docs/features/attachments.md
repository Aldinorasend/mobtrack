# Feature: Attachments

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` Scope of v1
- `docs/prd/02-data-model.md` Tables, Storage, Validation
- `docs/prd/03-ui-screens.md` §6 Attachments
- `docs/prd/05-slicing.md` Upload flow
- `docs/prd/06-backend.md` Storage details
- `docs/prd/07-acceptance.md` §6

## 1. Goal, scope, actors

- **Goal:** Attach images, screenshots, and error captures to the task they
  belong to, and download or remove them.
- **Scope:** upload, list, download, preview, delete. Files attach only to
  tasks. Before/after screenshots are separate (`before-after.md`).
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- Private bucket `task-attachments`; path `<task_id>/<uuid>-<sanitized_file_name>`;
  10 MB limit. (`02` Storage)
- Allowed MIME: `image/png`, `image/jpeg`, `image/webp`, `image/gif`,
  `application/pdf`, `text/plain`, `application/json`. (`02` Storage)
- Download via short-lived signed URL (10 minutes); upload via a server action
  that validates size and MIME before issuing a signed upload URL. (`02`
  Storage)
- File list row: 40px thumbnail or file-type icon, file name, `PNG · 1.2 MB`
  meta, download and delete; image rows open a preview dialog with download.
  (`03` §6)
- Upload entry points: "Add files" button, inline drop target, `Cmd/Ctrl + V`
  paste; per-file progress bar. (`03` §6)
- Upload flow: validate client-side → `createUploadUrl` → upload with token →
  `registerAttachment`; on failure remove the uploaded object. (`05` Upload
  flow)
- RLS on `task_attachments` and `storage.objects` policies for the bucket.
  (`02` Auth and RLS, Storage)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD.

## 5. User journeys and business rules

1. Open a task, click "Add files" (or drop / paste). Progress shows per file.
2. A finished row appears; image rows can be previewed.
3. Download uses a fresh signed URL per click.
4. Delete removes the row and the storage object after confirmation.

## 6. Access scope and data handling

- Single admin; `is_admin()` gate; RLS on `task_attachments` and storage
  objects. (`02` Auth and RLS)
- Deleting a task removes its attachments and files. (`06` Delete with files)

## 7. Backend/API dependencies and missing contracts

- Actions: `createUploadUrl`, `registerAttachment`, `deleteAttachment`.
  (`05` Actions)
- Missing: exact shapes are `TBA [API CONTRACT REQUIRED]` — owner: backend
  engineer, gate: Phase C.

## 8. States

- **Empty:** no rows; the section shows the allowed types and 10 MB limit.
- **Uploading:** per-file 2px progress bar, replaceable by an error row.
- **Error:** upload failure shows an error row; orphan metadata is not kept.
- **Preview:** dialog with download; Escape closes.

## 9. Acceptance criteria

Traceable to `07-acceptance.md` §6: AC-6.1–AC-6.11. Evidence: screenshot or
recorded result per check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact action shapes | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
