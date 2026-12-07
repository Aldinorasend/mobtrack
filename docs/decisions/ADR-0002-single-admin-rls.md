# ADR-0002: Single-admin access model with RLS

> **Status:** Accepted | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` User
- `docs/prd/02-data-model.md` Auth and RLS

## Context

Exactly one user (the owner) needs access. No sign-up, invite, roles, or
sharing.

## Decision

A single `app_admins` allowlist row gates access. `is_admin()` is a `security
definer` function reading the JWT email. RLS `admin_all` policy per data table;
`app_admins` has RLS enabled with no policy (secret-key read only).

## Alternatives considered

| Option | Trade-off |
|---|---|
| Role-based columns | Unneeded complexity for one user |
| Service-role writes from the browser | Security risk; rejected |

## Consequences

No per-object permissions. `SUPABASE_SECRET_KEY` stays server-only. Anonymous
and non-admin access sees zero rows.

## Status

Accepted.
