# Prompt: Write a feature specification

Use when creating or updating a feature spec under `docs/features/`.

## Inputs

- Feature name.
- Relevant PRD sections (`01-product`, `02-data-model`, `03-ui-screens`,
  `06-backend`, `07-acceptance`).

## Instructions

Follow `docs/features/_template.md`. For each section:

1. Trace Confirmed requirements to exact PRD sections.
2. Mark anything not in the PRD as Proposed with an owner.
3. Mark missing backend contracts as `TBA [API CONTRACT REQUIRED]` with role
   and gate.
4. List loading, empty, error, disabled, retry, and success states.
5. Link acceptance criteria to `07-acceptance.md` IDs.
6. End with definition of done and feature status.

## Constraints

- Do not invent product rules, fields, statuses, or permissions.
- Link to the PRD; do not duplicate rules.
- Record an audit entry after the change.
