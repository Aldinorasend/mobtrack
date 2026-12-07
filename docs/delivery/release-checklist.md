# Release Checklist

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/00-index.md` — commands and environment variables.
- `docs/prd/06-backend.md` — RLS verification, migrations.
- `docs/prd/07-acceptance.md` — definition of done and sign-off.

## Pre-release

- [ ] `pnpm typecheck` passes.
- [ ] `pnpm lint` passes with no unused-code warnings.
- [ ] `pnpm build` passes.
- [ ] No `console.log`, no `any`, no hardcoded secrets. (`07` Global DoD)
- [ ] Migrations applied via `npx supabase db push`; no applied migration
      edited.
- [ ] `npx supabase gen types typescript --linked` run.
- [ ] RLS verification checklist passed with the anon key. (`06` RLS checklist)

## Release

- [ ] Environment variables set on Vercel; `SUPABASE_SECRET_KEY` not
      `NEXT_PUBLIC_`.
- [ ] App deployed to Vercel.
- [ ] Dark tokens render with no missing color variables. (`07` Global DoD)

## Post-release

- [ ] `07-acceptance.md` all 15 sections passed with evidence.
- [ ] Sign-off record filled (`Date`, `Commit`, `Deployment URL`, `Sections
      passed`, `Known deviations`, `Notes`). (`07` Sign-off record)
- [ ] Weekly JSON export scheduled/run. (`06` Operations)

## TBA [UNCONFIRMED]

- [ ] CI runs these checks automatically (none configured).
- [ ] Deploy URL recorded (TBA).
