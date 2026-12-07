# Feature: Authentication

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` User, Scope of v1
- `docs/prd/02-data-model.md` Auth and RLS, Auth settings
- `docs/prd/03-ui-screens.md` Sign in
- `docs/prd/06-backend.md` Auth flows, Supabase setup
- `docs/prd/07-acceptance.md` §1

## 1. Goal, scope, actors

- **Goal:** Let the single owner sign in and out securely and change password.
- **Scope:** email + password sign in, sign out, password change. No sign up,
  no forgot password, no OAuth.
- **Actors:** the owner (super admin). Exactly one account.

## 2. Confirmed requirements

- Email + password via Supabase Auth; signups disabled after the admin exists.
  (`00-index.md` Stack, `02` Auth settings)
- Only `ADMIN_EMAIL` may sign in. (`01-product.md` User)
- Password minimum 12 characters; confirm email disabled. (`02` Auth settings)
- Invalid credentials show one generic error, no field hint, button re-enabled.
  (`03-ui-screens.md` Sign in)
- Success redirects to `next` or `/`. (`03-ui-screens.md` Sign in)
- `middleware.ts` refreshes the session; `(app)/layout.tsx` guards and
  redirects to `/login?next=`. (`05-slicing.md`, `06` Auth flows)
- Password change re-authenticates with the current password first. (`06` Auth
  flows)
- `SUPABASE_SECRET_KEY` is server-only. (`00` Environment variables)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD. All flows are specified.

## 5. User journeys and business rules

1. Open any route signed out → redirect to `/login?next=<path>`.
2. Enter email + password. Wrong password → one generic inline error.
3. Correct credentials → land on `next` or `/`.
4. Sign out from Settings → cookies cleared, redirect to `/login`; back button
   does not restore the session.
5. Change password in Settings → current password re-verified, then updated.

## 6. Access scope and data handling

- `app_admins` allowlist gates `is_admin()`; RLS has no policy on `app_admins`
  (secret-key read only). (`02` Auth and RLS)
- No PII beyond the single admin email.

## 7. Backend/API dependencies and missing contracts

- `signInWithPassword`, `updateUser`, sign out via `@supabase/ssr`.
- Server actions for sign in / sign out / change password. (`06` Auth flows)
- Missing: exact action signatures are `TBA [API CONTRACT REQUIRED]` — owner:
  backend engineer, gate: Phase C.

## 8. States

- **Loading:** sign-in button disabled and keeps width. (`03` Sign in)
- **Error:** one inline `role="alert"` above the button. (`03` Sign in)
- **Success:** redirect to `next` or `/`.
- **Signed out:** redirect to `/login`; session not restorable via back.

## 9. Acceptance criteria

Traceable to `07-acceptance.md` §1: AC-1.1–AC-1.10. Evidence: screenshot or
recorded result per check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact action signatures | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
