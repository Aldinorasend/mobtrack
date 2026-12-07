# Feature: Tabs

> **Status:** Draft | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` Scope of v1, Glossary
- `docs/prd/02-data-model.md` Tables, Rules, RLS, Validation
- `docs/prd/03-ui-screens.md` §2b List overview, §3 Tab detail
- `docs/prd/06-backend.md` RPC, Server actions
- `docs/prd/07-acceptance.md` §2, §3, §4

## 1. Goal, scope, actors

- **Goal:** Organize work under top-level Tabs and open one to reach its
  modules.
- **Scope:** create, rename, describe, reorder, delete, and export a Tab.
- **Actors:** the single owner (super admin).

## 2. Confirmed requirements

- A Tab is the top-level container with no deadline and no status column; its
  status is derived. (`01-product.md` Glossary, `02` Rules)
- Full CRUD: create, rename, describe, reorder, delete. (`01-product.md` Scope)
- `title` trimmed 1..120; `description` max 5000, nullable. (`02` Validation)
- `position` is global across tabs; reorder writes 0..n-1 in one transaction.
  (`02` Rules)
- RLS `admin_all` gated by `is_admin()`. (`02` Auth and RLS)
- Delete cascades all descendants and files; confirm dialog names the object
  and cascade counts. (`03` Destructive actions, `06` Delete with files)
- `/tabs` overview table and `/tabs/[tabId]` detail. (`03` §2b, §3)
- Derived status shows an info icon with tooltip "Computed from child items".
  (`03` §3, `01` Terminology)
- "Export this tab" in the overflow menu (Markdown). (`03` §2b, §3)

## 3. Observed implementation

None. No application code exists.

## 4. Proposed behavior

None beyond the PRD. Template entry points ("New tab" checkbox, empty-state
template action) are detailed in `templates.md`.

## 5. User journeys and business rules

1. Open `/tabs`; see the tab table. Empty → "No tabs yet." with "Create tab"
   and "Use Mobile App template".
2. Create a tab via the dialog (optionally from a template). It appears at the
   end without reload.
3. Reorder with the drag handle or the Move up/down menu; order persists.
4. Open a tab → `/tabs/[tabId]`: module list, inline rename on title, "New
   module", overflow with "Export this tab" and "Delete tab".
5. Delete a tab → confirm dialog lists the full cascade; cancel leaves it.

## 6. Access scope and data handling

- Single admin; `is_admin()` gate; RLS on `tabs`. (`02` Auth and RLS)
- Delete removes descendant rows by cascade and storage files first. (`06`
  Delete with files)

## 7. Backend/API dependencies and missing contracts

- Actions: `createTab`, `updateTab`, `deleteTab`, `reorderTabs`. (`05` Actions)
- RPC: `reorder_tabs(p_ids uuid[])`. (`06` RPC)
- Queries: `getTabs()`, `getTabDetail(tabId)`. (`05` Query functions)
- Missing: exact action/RPC/query shapes are `TBA [API CONTRACT REQUIRED]` —
  owner: backend engineer, gate: Phase C.

## 8. States

- **Loading:** table skeleton matching the final layout.
- **Empty:** "No tabs yet." with one primary action.
- **Error:** inline panel with Retry.
- **Create/rename:** dialog, optimistic, toast on failure.
- **Delete:** destructive confirm with cascade counts; cancel leaves unchanged.
- **Reorder:** optimistic; failure reverts with a toast.

## 9. Acceptance criteria

Traceable to `07-acceptance.md`: AC-2.1, AC-2.2, AC-2.7, AC-2.12, AC-2.13,
AC-2.14, AC-2.16, AC-2.17 (CRUD/reorder/delete/validation); AC-3.x (derived
status); AC-4.1 (no dates on tab). Evidence: screenshot or recorded result per
check.

## 10. Open questions, decision owner, affected gate

| Question | Owner | Gate |
|---|---|---|
| Exact action/RPC/query shapes | Backend engineer | Phase C |

## 11. Definition of done and status

- [x] Requirements traced to PRD.
- [x] States specified.
- [x] Acceptance criteria linked.
- [x] TBAs named.

**Feature status:** Documented only; not implemented.
