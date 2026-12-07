# Glossary

> **Status:** Active | **Owner:** TBA | **Last reviewed:** 2026-12-07

## Sources

- `docs/prd/01-product.md` Glossary and Terminology rules — canonical definitions.

## Terms

| Term | Meaning |
|---|---|
| Tab | Top level container. No deadline. Represents a broad area of work. |
| Module | Group of related work inside a tab. Has a start and due date. |
| Sub Module | Smaller unit inside a module. Has a start and due date. |
| Task | Concrete unit of work inside a sub module. Has status, dates, completion, logs, attachments. |
| Leaf | A task. The only node that carries logs and files. |
| Derived status | Status computed from children, read-only in the UI. |
| Rollup | Aggregation of child status and progress into a parent. |
| Log entry | One dated note on a task, typed as obstacle, challenge, knowledge, or notes. |
| Overdue | Due date is before today and the effective status is not Done. |
| Strike | A task whose due date passed, or a parent containing one. |

## Terminology rules for the UI

- Use "Sub Module", spelled with a space, in copy and labels.
- Use "Deadline" for due date, "Started" for start date, "Finished" for
  completion timestamp.
- Use "Blocked" only for the task status. Parent status shown as derived must
  carry a tooltip: "Computed from child items".
