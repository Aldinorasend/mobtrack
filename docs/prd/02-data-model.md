# 02 - Data Model

Source of truth for schema. Nothing outside this file may be added to the
database.

## Entity relationship

```
tabs
 └─ modules              (tab_id, cascade delete)
     └─ sub_modules      (module_id, cascade delete)
         └─ tasks        (sub_module_id, cascade delete)
             ├─ task_logs          (task_id, cascade delete)
             ├─ task_attachments   (task_id, cascade delete)
             └─ task_changes       (task_id, cascade delete, 0..1 per task)

app_admins   (email allowlist, single row)
```

Task exists only under a sub module. No task under a tab or module.

## Enums

```sql
create type public.node_status as enum
  ('backlog', 'todo', 'in_progress', 'review', 'blocked', 'done');

create type public.log_type as enum
  ('obstacle', 'challenge', 'knowledge', 'notes');

create type public.revision_type as enum
  ('ui', 'functional');
```

Order matters for the rollup precedence documented below.

## Tables

```sql
create table public.tabs (
  id          uuid primary key default gen_random_uuid(),
  title       text not null check (length(trim(title)) between 1 and 120),
  description text,
  position    integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table public.modules (
  id          uuid primary key default gen_random_uuid(),
  tab_id      uuid not null references public.tabs(id) on delete cascade,
  title       text not null check (length(trim(title)) between 1 and 120),
  description text,
  start_date  date,
  due_date    date,
  position    integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint modules_date_order check (
    start_date is null or due_date is null or due_date >= start_date
  )
);

create table public.sub_modules (
  id          uuid primary key default gen_random_uuid(),
  module_id   uuid not null references public.modules(id) on delete cascade,
  title       text not null check (length(trim(title)) between 1 and 120),
  description text,
  start_date  date,
  due_date    date,
  position    integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint sub_modules_date_order check (
    start_date is null or due_date is null or due_date >= start_date
  )
);

create table public.tasks (
  id            uuid primary key default gen_random_uuid(),
  sub_module_id uuid not null references public.sub_modules(id) on delete cascade,
  title         text not null check (length(trim(title)) between 1 and 160),
  description   text,
  status        public.node_status not null default 'backlog',
  start_date    date,
  due_date      date,
  completed_at  timestamptz,
  position      integer not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint tasks_date_order check (
    start_date is null or due_date is null or due_date >= start_date
  ),
  constraint tasks_completed_only_when_done check (
    completed_at is null or status = 'done'
  )
);

create table public.task_logs (
  id         uuid primary key default gen_random_uuid(),
  task_id    uuid not null references public.tasks(id) on delete cascade,
  type       public.log_type not null,
  body       text not null check (length(trim(body)) > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.task_attachments (
  id           uuid primary key default gen_random_uuid(),
  task_id      uuid not null references public.tasks(id) on delete cascade,
  storage_path text not null unique,
  file_name    text not null,
  mime_type    text not null,
  size_bytes   bigint not null check (size_bytes > 0),
  created_at   timestamptz not null default now()
);

create table public.task_changes (
  id                   uuid primary key default gen_random_uuid(),
  task_id              uuid not null unique references public.tasks(id) on delete cascade,
  revision_type        public.revision_type not null default 'ui',
  before_text          text,
  before_storage_path  text,
  before_file_name     text,
  before_mime_type     text,
  before_size_bytes    bigint,
  after_text           text,
  after_storage_path   text,
  after_file_name      text,
  after_mime_type      text,
  after_size_bytes     bigint,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  constraint task_changes_has_side check (
    before_text is not null or before_storage_path is not null
    or after_text is not null or after_storage_path is not null
  ),
  constraint task_changes_no_conflict check (
    (before_text is null or before_storage_path is null)
    and (after_text is null or after_storage_path is null)
  )
);

create table public.app_admins (
  email      text primary key,
  created_at timestamptz not null default now()
);
```

Rules:

- A Tab has no dates and no status column. Its status is derived.
- `position` is scoped to the parent: tabs compete globally, modules within a
  tab, sub modules within a module, tasks within a sub module.
- Reordering writes sequential positions 0..n-1 in a single transaction.
- `completed_at` is set automatically on transition to `done` and cleared when
  the task leaves `done`, unless the user set it explicitly in the same update.
- Deleting a parent removes children rows by cascade. Stored files are removed
  by the server action before the row delete, see `06-backend.md`.

## Indexes

```sql
create index tabs_position_idx on public.tabs (position);
create index modules_tab_idx on public.modules (tab_id, position);
create index sub_modules_module_idx on public.sub_modules (module_id, position);
create index tasks_sub_module_idx on public.tasks (sub_module_id, status, position);
create index tasks_due_idx on public.tasks (due_date);
create index modules_due_idx on public.modules (due_date);
create index sub_modules_due_idx on public.sub_modules (due_date);
create index task_logs_task_idx on public.task_logs (task_id, created_at desc);
create index task_logs_type_idx on public.task_logs (type);
create index task_attachments_task_idx on public.task_attachments (task_id);
```

Full text search index:

```sql
alter table public.tasks
  add column search_vector tsvector
  generated always as (
    to_tsvector('english', coalesce(title, '') || ' ' || coalesce(description, ''))
  ) stored;
create index tasks_search_idx on public.tasks using gin (search_vector);
```

Tabs, modules, and sub modules use `ilike` search on title and description. Log
body search uses `ilike` with a length guard.

## Triggers

```sql
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

-- attach to tabs, modules, sub_modules, tasks, task_logs
```

```sql
create or replace function public.sync_task_completion()
returns trigger language plpgsql as $$
begin
  if new.status = 'done' and (old.status is distinct from 'done') then
    if new.completed_at is null then
      new.completed_at := now();
    end if;
  elsif new.status <> 'done' then
    new.completed_at := null;
  end if;
  return new;
end $$;
```

Applied as `before update of status on public.tasks`.

## Rollup

### Precedence

Given the direct children statuses:

1. Any `blocked` -> `blocked`
2. Else any `review` -> `review`
3. Else all `done` (and at least one child) -> `done`
4. Else any `in_progress` or any `done` -> `in_progress`
5. Else any `todo` -> `todo`
6. Else (all `backlog`) -> `backlog`
7. No children -> `backlog`

`blocked` beats `review` because a blocked branch needs attention first.

### Function

```sql
create or replace function public.rollup_status(children public.node_status[])
returns public.node_status
language sql immutable as $$
  select case
    when children is null or array_length(children, 1) is null then 'backlog'::public.node_status
    when 'blocked'     = any(children) then 'blocked'::public.node_status
    when 'review'      = any(children) then 'review'::public.node_status
    when 'done'        = all(children) then 'done'::public.node_status
    when 'in_progress' = any(children) or 'done' = any(children)
                                        then 'in_progress'::public.node_status
    when 'todo'        = any(children) then 'todo'::public.node_status
    else 'backlog'::public.node_status
  end;
$$;
```

Tab -> Module -> Sub Module -> Task uses the same function at each hop. Because
parents aggregate already-derived child status, the function is associative for
the precedence above.

### Summaries view

All task counts are per sub module or aggregated upward. Progress counts tasks
only, because tasks are the unit of completion.

```sql
create or replace view public.v_sub_module_summary as
select
  s.id                as sub_module_id,
  s.module_id,
  s.title,
  s.start_date,
  s.due_date,
  public.rollup_status(array_agg(t.status))                        as status,
  count(t.id)                                                        as total_tasks,
  count(t.id) filter (where t.status = 'done')                       as done_tasks,
  count(t.id) filter (where t.status = 'blocked')                    as blocked_tasks,
  count(t.id) filter (where t.due_date < current_date
                        and t.status <> 'done')                      as overdue_tasks,
  min(t.due_date) filter (where t.status <> 'done')                  as next_due,
  case when count(t.id) = 0 then 0
       else round(100.0 * count(t.id) filter (where t.status = 'done')
                  / count(t.id))::int
  end                                                                as progress_pct
from public.sub_modules s
left join public.tasks t on t.sub_module_id = s.id
group by s.id;
```

`v_module_summary` aggregates `v_sub_module_summary` rows by `module_id`. Its
status is `rollup_status(array_agg(status))` over its sub module statuses.
`v_tab_summary` does the same over module summaries. Both expose
`total_tasks`, `done_tasks`, `overdue_tasks`, `progress_pct`.

`v_task_effective_status` adds `is_overdue boolean` =
`due_date < current_date and status <> 'done'`.

### Parent deadline hint

Parent dates are manual, never overwritten by children. Each summary view also
returns `child_latest_due = max(due_date)` of direct children so the UI can show
a hint like "Latest child due: 2026-01-14" when it exceeds the parent date. This
is a display hint only. No validation, no write.

## Auth and RLS

```sql
alter table public.tabs             enable row level security;
alter table public.modules          enable row level security;
alter table public.sub_modules      enable row level security;
alter table public.tasks            enable row level security;
alter table public.task_logs        enable row level security;
alter table public.task_attachments enable row level security;
alter table public.task_changes     enable row level security;
alter table public.app_admins       enable row level security;
```

Admin check. `security definer` so the policy does not need read access to
`app_admins`:

```sql
create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.app_admins
    where email = coalesce(auth.jwt() ->> 'email', '')
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;
```

One policy per table for all commands:

```sql
create policy admin_all on public.tabs
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());
```

Repeat for `modules`, `sub_modules`, `tasks`, `task_logs`, `task_attachments`,
`task_changes`.
`app_admins` has RLS enabled and no policy, so only the secret key can read it.

Function `rollup_status` is immutable and needs no table access. Views run with
the invoker's rights, so RLS on base tables still applies.

Auth settings in Supabase:

- Email provider enabled.
- Confirm email disabled (single known account).
- Signups disabled after the admin account is created.
- Password minimum 12 characters.
- JWT expiry default.

## Storage

Bucket `task-attachments`, private.

- Path format: `<task_id>/<uuid>-<sanitized_file_name>`.
- Before/after screenshots use `<task_id>/changes/<uuid>-<sanitized_file_name>`
  and are separate from the general attachment list.
- Max file size: 10 MB.
- Allowed MIME types: `image/png`, `image/jpeg`, `image/webp`, `image/gif`,
  `application/pdf`, `text/plain`, `application/json`.
- Download via short-lived signed URL, 10 minutes.
- Upload goes through a server action that validates size and MIME before
  calling Storage. Direct browser upload is allowed only with a signed upload
  URL issued by that action.

Policies on `storage.objects` for bucket `task-attachments`:

```sql
create policy admin_read   on storage.objects for select to authenticated
  using (bucket_id = 'task-attachments' and public.is_admin());
create policy admin_write  on storage.objects for insert to authenticated
  with check (bucket_id = 'task-attachments' and public.is_admin());
create policy admin_delete on storage.objects for delete to authenticated
  using (bucket_id = 'task-attachments' and public.is_admin());
```

## Export JSON

One file, `mobtrack-export-YYYY-MM-DD.json`.

```json
{
  "format": "mobtrack.export",
  "version": 1,
  "exported_at": "2026-01-31T10:00:00.000Z",
  "data": {
    "tabs": [{ "id": "...", "title": "...", "description": null, "position": 0, "created_at": "...", "updated_at": "..." }],
    "modules": [],
    "sub_modules": [],
    "tasks": [],
    "task_logs": [],
    "task_attachments": [],
    "task_changes": []
  }
}
```

Rules:

- `task_attachments` exports metadata only. `storage_path` is included so a
  restore on the same project resolves files; a cross-project restore reports
  missing files instead of failing.
- `task_changes` exports before/after text and screenshot storage paths as
  metadata only, with the same restore semantics.
- Import validates `format` and `version`. Unknown version: reject with a clear
  message.
- Import mode `replace`: wipe all rows in dependency order, then insert in
  parent-first order. Import mode `merge`: insert only rows whose `id` does not
  exist; skip conflicts and report counts.
- Import runs in a single transaction. Validation failure rolls everything back.
- Import is available only from Settings and requires typing `IMPORT` to
  confirm when mode is `replace`.

## Export Markdown

One file per tab, folder `mobtrack-markdown-YYYY-MM-DD/`. File name is the tab
title slugified, for example `mobile-app.md`.

Template:

```markdown
# <Tab title>

<description>

- Status: <derived status>
- Progress: <done>/<total> tasks (<pct>%)

## <Module title>

- Status: <derived>
- Started: <yyyy-mm-dd | ->
- Deadline: <yyyy-mm-dd | -> (<overdue | on track | no deadline>)

<description>

### <Sub Module title>

- Status: <derived>
- Started: ...
- Deadline: ...

#### <Task title>

- Status: <status>
- Started: ...
- Deadline: ...
- Finished: <iso timestamp | ->

<description>

**Obstacle**

- 2026-01-12: <body>

**Challenge**

- ...

**Knowledge**

- ...

**Notes**

- ...

Attachments:
- <file_name> (<size>)
```

Empty sections are omitted. Order follows `position`. Markdown export is
read-only output; there is no Markdown import in v1.

## Validation rules

Zod schemas in `src/lib/validators/`:

- `title`: trimmed, 1..120 for containers, 1..160 for tasks.
- `description`: max 5000 chars, nullable.
- `dates`: ISO `yyyy-MM-dd` or null. `due_date >= start_date` when both set.
- `status`: enum, only accepted for tasks.
- `log body`: trimmed, 1..10000 chars (rich text, TipTap).
- Before/after: `revision_type` in `ui` | `functional`; each side is text or a
  task attachment reference, never both; at least one side present. Text uses
  TipTap rich text.
- File: size <= 10 MB, MIME in allowlist.
- Attempting to set `completed_at` on a non-done task is rejected by the DB
  constraint; the UI never sends it.

## Migration order

1. `0001_extensions.sql` - `pgcrypto`, `pg_trgm`.
2. `0002_enums.sql`
3. `0003_tables.sql`
4. `0004_indexes.sql`
5. `0005_functions_triggers.sql`
6. `0006_views.sql`
7. `0007_rls.sql`
8. `0008_storage.sql`
9. `0009_seed_admins.sql` - inserts `ADMIN_EMAIL`, idempotent.
10. `0010_seed_structure.sql` - idempotent default tabs/modules, only when the
    database has zero tabs.

Seed migrations are safe to re-run. They must never create example tasks with
fake data.
