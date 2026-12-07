# Roles and Permissions

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` User — single user, no roles.
- `docs/prd/02-data-model.md` Auth and RLS — access model.
- `docs/prd/06-backend.md` Auth flows.

## Model

**Confirmed.** One role: the owner, acting as super admin. There is no sign-up,
no invite, no roles, no sharing, and no commenting.

## Authentication

- Email + password via Supabase Auth. (`00-index.md` Stack)
- Only the email in `ADMIN_EMAIL` may sign in. (`01-product.md` User)
- Signups disabled after the admin account exists. (`02` Auth settings)
- Password minimum 12 characters. (`02` Auth settings)
- Password change happens in Settings → Account; the UI re-authenticates with
  the current password before updating. (`06` Auth flows)

## Authorization

- A single allowlist table `app_admins` holds the admin email. (`02` Tables)
- `is_admin()` returns true when the JWT email matches the allowlist. (`02`
  Auth and RLS)
- RLS is enabled on all data tables with one `admin_all` policy gated by
  `is_admin()`. (`02` Auth and RLS)
- `app_admins` has RLS enabled and no policy, so only the secret key can read
  it. (`02` Auth and RLS)
- Server actions verify the session before writing; unauthenticated calls return
  `{ ok: false }` with no write. (`06` Server actions)

## What this means

- There are no per-object or per-level permissions. The admin can do everything;
  everyone else can do nothing.
- The `SUPABASE_SECRET_KEY` is server-only and is never in the browser. (`00`
  Environment variables)

## Open decisions

None within the access model. Deploy and environment values are tracked in
`docs/project-status.md`.
