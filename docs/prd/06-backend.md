# 06 - Backend

Phase C. Supabase project setup, migrations, security, storage, server actions,
export and import. Schema details live in `02-data-model.md`; this file covers
how it is applied and operated.

## Supabase setup

1. Create project, region closest to the user.
2. Auth: email provider on, confirm email off, signups off after the admin user
   exists, minimum password length 12.
3. Create the admin user once with the secret key:

```ts
await admin.auth.admin.createUser({
  email: process.env.ADMIN_EMAIL!,
  password: '<chosen at setup>',
  email_confirm: true,
});
```

4. Insert the allowlist row: `insert into public.app_admins(email) values ($1)`.
5. Create bucket `task-attachments`, private, 10 MB limit, MIME allowlist.
6. Apply migrations with `npx supabase db push`.
7. Generate types: `npx supabase gen types typescript --linked > src/types/database.ts`.
8. Set Vercel env vars. `SUPABASE_SECRET_KEY` is server-only, never prefixed with
   `NEXT_PUBLIC_`.

## Migrations

Follow the order in `02-data-model.md` section "Migration order". Each file:

- `0001_extensions.sql` - `create extension if not exists pgcrypto; create
  extension if not exists pg_trgm;`
- `0002_enums.sql` - `node_status`, `log_type`, `revision_type`. Use `do $$ ... exception when
  duplicate_object then null; end $$;` so re-runs are safe.
- `0003_tables.sql` - tables exactly as specified, with checks.
- `0004_indexes.sql` - as specified.
- `0005_functions_triggers.sql` - `touch_updated_at`, `sync_task_completion`,
  `rollup_status`, plus the RPCs below.
- `0006_views.sql` - summary views.
- `0007_rls.sql` - `is_admin`, policies, grants.
- `0008_storage.sql` - bucket row and `storage.objects` policies.
- `0009_seed_admins.sql` - insert `ADMIN_EMAIL` from a setting or leave a
  documented manual insert. Do not hardcode a real email in the repo.
- `0010_seed_structure.sql` - default tab and modules only when `select count(*)
  from public.tabs = 0`.

Every migration must be idempotent where practical and must not delete user data.

## RPC functions

Multi-row operations need a transaction, and the JS client cannot send one.
Implement them as `security definer` functions with `search_path = public`,
grant execute to `authenticated` only, and check `public.is_admin()` inside.

### `apply_template(p_template text, p_title text) returns uuid`

Inserts the tab plus modules plus sub modules in one transaction. Template
definitions are stored in a `templates` JSONB constant inside the function or in
a small table seeded by migration. Returns the new tab id. Raises on unknown
template.

Definitions:

```json
{
  "mobile": {
    "label": "Mobile App",
    "modules": [
      { "title": "Feature Development", "sub_modules": ["Discovery", "Implementation", "QA"] },
      { "title": "Bug Fixes", "sub_modules": ["Triage", "Fix", "Regression"] },
      { "title": "Refactoring", "sub_modules": ["Plan", "Execute", "Verify"] },
      { "title": "Release", "sub_modules": ["Prep", "Build", "Store Submission"] },
      { "title": "Learning", "sub_modules": ["Research", "Spike", "Notes"] }
    ]
  }
}
```

No tasks are created.

### `import_dataset(p_payload jsonb, p_mode text) returns jsonb`

- Validates `format = 'mobtrack.export'` and `version = 1`, raises otherwise.
- `p_mode` is `replace` or `merge`.
- `replace`: `truncate` the seven data tables with `restart identity`, then insert
  parent-first.
- `merge`: insert rows whose id does not exist; count skipped.
- Returns `{ inserted: {...}, skipped: {...} }`.
- Runs inside one transaction. Any error aborts everything.

File metadata is inserted, but bytes are not restored. The server action reports
missing storage objects after import by comparing paths with `storage.objects`.

### `reorder_tabs(p_ids uuid[]) returns void`

Sets `position` to array index for the given ids in one statement using
`unnest` with `ordinality`. Same pattern for modules, sub modules, and tasks if
needed.

### `move_task(p_task_id uuid, p_status node_status, p_position int) returns void`

- Locks the sub module's task rows (`for update`).
- Removes the task from its old position, shifts siblings.
- Inserts at `p_position` within the target status column.
- Sets status. Completion timestamp is handled by the trigger.
- Rejects positions outside `0..count`.

## Server actions

Location: `src/lib/actions/*.ts` with `"use server"` at the top.

Required behavior for every action:

1. Get the session via `lib/supabase/server.ts`. If no user, return
   `{ ok: false, error: 'Not authenticated' }` and do not call the database.
2. Parse input with the matching zod schema. On failure return
   `{ ok: false, error: 'Invalid input', fieldErrors }`.
3. Call the database with the user-scoped client so RLS applies.
4. Map Postgres error codes to friendly messages:
   - `23505` unique -> "That already exists."
   - `23503` foreign key -> "The parent item no longer exists."
   - `23514` check -> "Check the dates: the deadline must be after the start."
   - `42501` RLS -> "You do not have access to this item."
   - default -> "Something went wrong. Please retry."
5. Log the raw error server-side with the action name and user id.
6. Revalidate: `revalidatePath` for the affected route and the dashboard.
7. Return `{ ok: true, data }`.

Never return raw Postgres error text to the client.

### Delete with files

`deleteTask`, `deleteSubModule`, `deleteModule`, `deleteTab` and
`deleteAllData`:

1. Collect attachment `storage_path` values under the target, plus any
   `before_storage_path` / `after_storage_path` on `task_changes`.
2. `storage.from('task-attachments').remove(paths)` in batches of 100.
3. Delete the row, letting the cascade remove children.
4. If storage removal fails, log it and continue with the row delete. Report
   "N files could not be removed" in the result.

`deleteAllData` deletes all attachment objects first, then truncates the data
tables, then reports counts.

### Export

- `exportJson`: query all seven tables with the user client, wrap in the export
  envelope, return a signed URL from a temporary object or stream the file.
- `exportMarkdown`: query the full tree, build one Markdown string per tab using
  the template in `02-data-model.md`, zip with `jszip` (add dependency), upload
  to a temporary storage path, return a 10-minute signed URL. Delete the
  temporary object after download time or on the next export.
- Disable both while another export is running for the same user.

### Import

- Accept `File`, max 25 MB, MIME `application/json`.
- Parse and validate with zod, including referential integrity: every child id
  points to an existing parent in the payload.
- Call `import_dataset` RPC.
- After success, report counts and missing attachment files.
- `replace` requires the confirmation token from the UI to equal `IMPORT`.

## Storage details

- Bucket private. No public URL.
- Before/after screenshots use the same bucket under `<task_id>/changes/` and
  are removed with the task.
- Upload signed URL valid 2 minutes, path fixed by the action.
- Download signed URL valid 10 minutes, generated on demand.
- Sanitize file names: strip path separators, collapse whitespace, cap at 80
  chars, keep the extension.
- Reject zero-byte files.
- Orphan sweep query for maintenance:
  `select storage_path from task_attachments` compared with
  `select name from storage.objects where bucket_id = 'task-attachments'`.

## Queries

Implement in `src/lib/queries/*`. Use the summary views instead of computing in
JS.

### `getTodaySummary()`

Returns:

```ts
{
  today: string;
  dueToday: number;
  activeTasks: number;       // status in (todo, in_progress, review, blocked)
  overdueTasks: number;
  dueThisWeek: number;
  completedThisWeek: number;
  overdueList: Array<{ taskId, title, path, dueDate, status }>;   // max 5 on UI (plus View all)
  blockedList: Array<{ taskId, title, path, dueDate, status }>;   // max 5 on UI
  dueThisWeekList: Array<{ taskId, title, path, dueDate, status }>; // max 5 on UI
  inProgressList: Array<{ taskId, title, path, dueDate, status }>; // max 5 on UI
  progressByTab: Array<{ tabId, title, status, done, total, progressPct }>;
  recentlyFinished: Array<{ taskId, title, path, completedAt }>;  // 5
  latestKnowledge: Array<{ logId, taskId, taskTitle, path, body, createdAt }>; // 3
}
```

Overdue and due soon count tasks only.

### `getTabDetail(tabId)`

Tab row plus module summary rows ordered by position, tab-level totals, overdue
count across descendants, and breadcrumb segments.

### `getModuleDetail(moduleId)`

Module row plus sub module summaries plus parent tab, plus `childLatestDue`,
plus status counts across tasks in the module.

### `getSubModuleDetail(subModuleId)`

Sub module row, ancestor breadcrumb, tasks ordered by status then position with
attachment and log counts.

### `getTaskDetail(taskId)`

Task row, breadcrumb, logs grouped by type ordered newest first, attachment
metadata with signed download URLs generated on demand (not all at once; tile
fetches its URL when clicked).

### `getCalendarEntries(from, to, filters)`

Union of module, sub module, and task deadlines in range with level, id, title,
status, path. Respect filters. Exclude done by default unless the filter says
otherwise.

### `searchNodes(query, filters)`

`ilike` on container titles and descriptions, `tsvector` match on tasks,
`ilike` on log bodies with `length(query) >= 3`. Cap 100 total. Return level,
id, title, snippet, path, status where applicable.

## Auth flows

- Sign in: server action using `signInWithPassword`, sets cookies via
  `@supabase/ssr`. Rate limiting comes from Supabase.
- Session refresh: `middleware.ts` calls `getUser()` on each request and passes
  refreshed cookies.
- Guard: `(app)/layout.tsx` calls `getUser()`, redirects to `/login` if absent.
- Change password: `updateUser({ password })`, requires current password
  re-entry? Supabase does not enforce that; the UI asks for the current password
  and re-authenticates with `signInWithPassword` before updating.
- Sign out: server action, clears cookies, redirects to `/login`.

## RLS verification checklist

Run before Phase D sign-off, with the anon key:

1. `select * from tabs` returns zero rows, no error leak.
2. `insert into tabs` fails.
3. Signed in as the admin, all CRUD works.
4. Storage: anonymous download of an attachment path fails.
5. Signed in admin can upload, read, delete.
6. `app_admins` is unreadable with the anon and authenticated keys.

## Performance

- One query per screen where possible, using summary views.
- Avoid N+1 on breadcrumbs: fetch ancestors in a single query per level chain.
- Signed URLs generated per click, not per list render.
- Cap list sizes: dashboard 10, search 100, calendar one month.
- Indexes from `02-data-model.md` cover parent lookups and deadline sorts.
- Keep server component payloads small; no full task bodies on list screens.

## Operations

- Backup: Supabase daily backups; additionally the owner exports JSON weekly.
- Orphan storage sweep: manual query above, monthly.
- Error visibility: server action logs include action name, user id, and code.
- Migration safety: never edit an applied migration; add a new one.
