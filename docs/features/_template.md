# Feature: <Name>

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** TBA

## Sources

- PRD: `docs/prd/<file>.md` §<section>
- Design: `docs/design/<file>.md` (where relevant)
- Acceptance: `docs/prd/07-acceptance.md` §<section>

## 1. Goal, scope, actors

- **Goal:** <one line>
- **Scope:** <in scope / out of scope>
- **Actors:** <who uses this; single admin for all v1 features>

## 2. Confirmed requirements

Trace each to a PRD section. Only approved rules go here.

## 3. Observed implementation

Exact file references, or "none yet". Include current behavior if code exists.

## 4. Proposed behavior

Labeled **Proposed**. Anything the PRD leaves open that an implementer would
need to decide, marked with owner.

## 5. User journeys and business rules

Step-by-step journeys and the rules that drive them.

## 6. Access scope and data handling

Who may act, which tables/objects are touched, and any special data handling
(RLS, storage, PII).

## 7. Backend/API dependencies and missing contracts

Query/action/RPC dependencies. Missing contracts use
`TBA [API CONTRACT REQUIRED]` with role + gate.

## 8. States

Loading, empty, error, disabled, retry, success — per the relevant screen.

## 9. Acceptance criteria

Traceable to `07-acceptance.md`. Each needs verification evidence.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| <question> | <role> | <phase> |

## 11. Definition of done and status

- [ ] Requirements traced to PRD.
- [ ] States specified.
- [ ] Acceptance criteria linked.
- [ ] No invented rules; TBAs named.

**Feature status:** Not implemented (Documented only).
