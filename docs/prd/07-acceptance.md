# 07 - Acceptance

Phase D. Every item is a pass/fail check performed against the deployed app
with the real Supabase project. No item is marked done from code reading alone.
Evidence: screenshot or recorded result per section.

## Global definition of done

- `pnpm build`, `pnpm typecheck`, `pnpm lint` pass with no errors and no
  warnings about unused code.
- No `console.log`, no `any`, no hardcoded secrets in the repo.
- All routes require auth except `/login`.
- Dark mode renders with no missing color variables. No light theme is exposed.
- No horizontal page scroll at 390px width.
- All destructive actions show a cascade summary and require confirmation.
- Every empty state exists and has a working primary action.
- Every mutation failure shows a toast and leaves data unchanged.
- No status chip outside filters. Status is dot plus text.
- No gradients, glass, glow, emoji, or card nested inside a card.
- No drawer and no floating action button. Mobile uses the bottom tab bar.
- Logs render as one timeline with a type filter, not tabs.

## 1. Authentication

| ID | Check | Expected |
|---|---|---|
| AC-1.1 | Open `/` signed out | Redirect to `/login?next=/` |
| AC-1.2 | Wrong password | Generic error, no field hint, button re-enabled |
| AC-1.3 | Correct credentials | Land on `next` or `/` |
| AC-1.4 | Create a second account via API | Rejected; signup disabled |
| AC-1.5 | Sign in with a non-allowlisted email | Rejected and no data visible |
| AC-1.6 | Sign out | Cookies cleared, redirect to `/login`, back button does not restore session |
| AC-1.7 | Change password | Old password stops working, new works |
| AC-1.8 | Session expiry | Next request redirects to login, no crash |
| AC-1.9 | Anonymous REST call to `tabs` | Zero rows |
| AC-1.10 | Anonymous insert to `tabs` | Fails |

## 2. CRUD and hierarchy

| ID | Check | Expected |
|---|---|---|
| AC-2.1 | Create tab | Appears without reload, position at end |
| AC-2.2 | Rename tab inline | Saved, breadcrumbs update everywhere |
| AC-2.3 | Create module under tab | Appears in tab list with dates |
| AC-2.4 | Create sub module under module | Appears in module list |
| AC-2.5 | Create task under sub module | Appears in board and list |
| AC-2.6 | Task cannot be created at tab or module level | No control exists; API rejects `sub_module_id` of a module |
| AC-2.7 | Reorder tabs, modules, sub modules, tasks | Order persists after reload |
| AC-2.8 | Move sub module to another module | Children tasks move with it, counts update on both parents |
| AC-2.9 | Delete task | Logs and attachment rows removed, files removed from storage |
| AC-2.10 | Delete sub module | Cascade counts shown before, tasks and files removed after |
| AC-2.11 | Delete module | Same as above, includes all nested sub modules |
| AC-2.12 | Delete tab | Same, includes all nested levels, Today updates |
| AC-2.13 | Delete confirmation | Dialog opens instantly, no artificial delay, one deliberate click deletes |
| AC-2.14 | Cancel a delete dialog | Nothing changes |
| AC-2.15 | Dates: due before start | Rejected with a field error on client and DB |
| AC-2.16 | Title empty or whitespace | Rejected |
| AC-2.17 | Title at max length + 1 | Rejected with a readable message |

## 3. Derived status and progress

Prepare a sub module with tasks in known states. Check the status label in the
sub module header, module row, tab row, and sidebar.

| ID | Child statuses | Expected parent |
|---|---|---|
| AC-3.1 | blocked, done, todo | Blocked |
| AC-3.2 | blocked, review | Blocked |
| AC-3.3 | review, done | Review |
| AC-3.4 | done, done, done | Done |
| AC-3.5 | done, in_progress | In Progress |
| AC-3.6 | done, todo | In Progress |
| AC-3.7 | todo, backlog | Todo |
| AC-3.8 | backlog, backlog | Backlog |
| AC-3.9 | no tasks | Backlog, progress shows "No tasks yet" |
| AC-3.10 | Parent status | Not editable, one info icon in the header with tooltip "Computed from child items" |
| AC-3.11 | Move one task to done | Parent progress and status update after refresh, no manual step |
| AC-3.12 | Two levels up | Tab status reflects the change through module and sub module |
| AC-3.13 | Progress math | `done/total` equals visible task counts |

## 4. Deadlines and completion

| ID | Check | Expected |
|---|---|---|
| AC-4.1 | Tab screen | No Started, Deadline, or Finished fields |
| AC-4.2 | Module and sub module | Both dates present, optional |
| AC-4.3 | Task dates | Both present, optional |
| AC-4.4 | Set status to Done | `completed_at` set automatically to now |
| AC-4.5 | Move task out of Done | `completed_at` cleared |
| AC-4.6 | Edit finished timestamp manually | Saved as entered, still requires Done status |
| AC-4.7 | Task due yesterday, not done | Overdue text, appears in Today needs attention |
| AC-4.8 | Task due today | "Due today" text |
| AC-4.9 | Task due in 2 days | "Due in 2 days" |
| AC-4.10 | Done task past due | Not counted as overdue |
| AC-4.11 | Module deadline earlier than a child deadline | Hint text shown, no data overwritten |
| AC-4.12 | Timezone | Timestamps display in local time with a correct date |

## 5. Log entries

| ID | Check | Expected |
|---|---|---|
| AC-5.1 | Add entry per type | Same body, four independent types |
| AC-5.2 | Entry timestamp | Created time shown, editable body only |
| AC-5.3 | Multiple entries | Newest first, count updates |
| AC-5.4 | Edit entry | Body and updated time change, position stays |
| AC-5.5 | Delete entry | Removed after confirmation, count updates |
| AC-5.6 | Empty body | Rejected |
| AC-5.7 | 10,000 char body | Accepted; 10,001 rejected |
| AC-5.8 | Ctrl/Cmd+Enter | Submits composer |
| AC-5.9 | Line breaks | Preserved in display and in Markdown export |
| AC-5.10 | Logs exist only on tasks | No log control on containers |
| AC-5.11 | Timeline layout | One chronological list, newest first, no tabs |
| AC-5.12 | Type filter | All plus 4 types, counts correct, filter survives reload |
| AC-5.13 | Add entry | New entry is focused after submit |
| AC-5.14 | Empty filter | "No entries of this type yet." |
| AC-5.15 | Rich text in log body | TipTap formatting renders and survives Markdown export |

## 6. Attachments

| ID | Check | Expected |
|---|---|---|
| AC-6.1 | Upload PNG | Progress shown, row appears, file downloadable |
| AC-6.2 | Upload PDF | Accepted |
| AC-6.3 | Upload .exe or 11 MB file | Rejected client-side with reason |
| AC-6.4 | Upload with allowed MIME spoofed extension | Rejected by extension and MIME check |
| AC-6.5 | Download | Signed URL works, expires after 10 minutes |
| AC-6.6 | Anonymous access to the file path | Denied |
| AC-6.7 | Delete attachment | Row removed, storage object removed |
| AC-6.8 | Upload failure mid-flight | No orphan metadata row |
| AC-6.9 | Drag and drop zone | Works on desktop; file picker on mobile |
| AC-6.10 | Attachment counts | Board card and list row show correct counts |
| AC-6.11 | Image preview | Opens dialog, download works, Escape closes |

## 6b. Before / After

| ID | Check | Expected |
|---|---|---|
| AC-6b.1 | Add before/after with text only | Saved, shows in task detail with revision type label |
| AC-6b.2 | Add screenshot as before/after | Uploads via attachment flow, appears in the cell |
| AC-6b.3 | Revision type | UI vs Functional label renders correctly |
| AC-6b.4 | Edit and delete | Works; delete confirms and removes the record |
| AC-6b.5 | Export | JSON and Markdown include before/after text and attachment reference |
| AC-6b.6 | Rich text | Before/after text renders TipTap formatting |

## 7. Kanban and list

| ID | Check | Expected |
|---|---|---|
| AC-7.1 | Six columns | Backlog, Todo, In Progress, Review, Blocked, Done in order |
| AC-7.2 | Drag to another column | Status updates, persists after reload |
| AC-7.3 | Drag into Done | Finished timestamp set |
| AC-7.4 | Drag out of Done | Finished timestamp cleared |
| AC-7.5 | Drop failure simulation (offline) | Card returns to origin, toast shown |
| AC-7.6 | Within-column order | Persists |
| AC-7.7 | Keyboard move | Card menu moves task to any status |
| AC-7.8 | Add task in a column | Created with that column status |
| AC-7.9 | Board to list toggle | Same data, same filters, URL keeps state |
| AC-7.10 | Empty column | Drop target still works |
| AC-7.11 | Mobile sub module | List only, no board, no view switch, no page overflow |
| AC-7.12 | Row actions | Hover reveals secondary actions; keyboard focus reveals the same |

## 8. Today

| ID | Check | Expected |
|---|---|---|
| AC-8.1 | Metric strip | Four cells, counts match filtered lists, links work |
| AC-8.2 | Needs attention | Overdue, Blocked, Due this week; max 5 per group, View all works |
| AC-8.3 | Progress by tab | Matches tab row progress |
| AC-8.4 | Recently finished | Last 5 by `completed_at` |
| AC-8.5 | Latest knowledge | Last 3 knowledge entries with task path |
| AC-8.6 | Empty account | Single onboarding panel, no zeros-only grid |
| AC-8.7 | After mutation elsewhere | Data correct on return |
| AC-8.8 | Dates in counts | "This week" uses Monday to Sunday local time |

## 9. Calendar

| ID | Check | Expected |
|---|---|---|
| AC-9.1 | All levels appear | Module, sub module, task entries with M, S, T prefix |
| AC-9.2 | Filters | Tab, level, status, overdue only all work and persist in URL |
| AC-9.3 | Done hidden by default | Toggle reveals |
| AC-9.4 | More than 3 per day | "+N more" opens a day popover |
| AC-9.5 | Click entry | Navigates to the correct screen |
| AC-9.6 | Month navigation | Correct dates, no off-by-one at month edges |
| AC-9.7 | Week starts Monday | Consistent |
| AC-9.8 | Mobile | Agenda list, sticky date headers, filter sheet, month jump |

## 10. Search

| ID | Check | Expected |
|---|---|---|
| AC-10.1 | Search a tab title | Tab result with path |
| AC-10.2 | Search a task title | Task result with status and deadline |
| AC-10.3 | Search log body | Log result with type, date, snippet |
| AC-10.4 | Query 1 character (no filters) | Hint, no results |
| AC-10.5 | 101+ matches | 100 results plus "Showing first 100" |
| AC-10.6 | Filters | Level, tab, status, overdue, date range combine correctly |
| AC-10.7 | Match emphasis | No HTML injection; escaping works |
| AC-10.8 | Reload | Query and filters restored from URL |

## 11. Export and import

| ID | Check | Expected |
|---|---|---|
| AC-11.1 | Markdown export | Zip with one md per tab, correct tree, dates, logs, attachment names |
| AC-11.2 | Empty sections | Omitted |
| AC-11.3 | JSON export | Envelope with format, version, exported_at, seven arrays |
| AC-11.4 | JSON roundtrip replace | All data identical after reimport, ids preserved |
| AC-11.5 | JSON merge | Existing ids skipped, new ids inserted, counts reported |
| AC-11.6 | Invalid file | Clear error, nothing written |
| AC-11.7 | Version mismatch | Rejected with message |
| AC-11.8 | Replace without typing IMPORT | Blocked |
| AC-11.9 | Import mid-transaction failure | Nothing changed |
| AC-11.10 | Attachment after restore | Metadata present, missing file reported clearly |
| AC-11.11 | Export while empty | Valid file with empty arrays, not an error |

## 12. Templates

| ID | Check | Expected |
|---|---|---|
| AC-12.1 | Apply Mobile App template | One tab, 5 modules, 15 sub modules, zero tasks |
| AC-12.2 | Apply from Settings | Same result, new tab |
| AC-12.3 | Apply from New Tab dialog | Template tab created with custom title |
| AC-12.4 | Apply twice | Two independent tabs, no shared rows |
| AC-12.5 | Failure | No partial tab left behind (single transaction) |

## 13. Responsive and accessibility

| ID | Check | Expected |
|---|---|---|
| AC-13.1 | 390px | No horizontal page scroll, bottom tab bar navigation works |
| AC-13.2 | 768px | Icon rail, board shows 3 columns with inner scroll |
| AC-13.3 | 1440px | Max width respected, sidebar expands and collapses |
| AC-13.4 | Tab-only navigation | Every action reachable, focus visible |
| AC-13.5 | Escape | Closes topmost overlay, focus restored |
| AC-13.6 | Dialog focus trap | Focus cannot leave the dialog |
| AC-13.7 | Screen reader labels | Icon buttons announce a name |
| AC-13.8 | Status without color | Dot plus text label always present |
| AC-13.9 | Reduced motion | Transitions and drag lift disabled |
| AC-13.10 | Contrast | AA for body text, status labels, and borders |
| AC-13.11 | Bottom tab bar | `aria-current="page"` on active item, 44px targets |
| AC-13.12 | No drawer or FAB | Both absent at every breakpoint |

## 14. Security

| ID | Check | Expected |
|---|---|---|
| AC-14.1 | Browser bundle scan | No secret key string present |
| AC-14.2 | Direct REST write with anon key | Rejected by RLS |
| AC-14.3 | Storage listing with anon key | Denied |
| AC-14.4 | Server action called without session | `{ ok: false }`, no write |
| AC-14.5 | Oversized import | Rejected before parsing |
| AC-14.6 | Path traversal in file name | Sanitized, object stays in task folder |
| AC-14.7 | SQL injection attempt in search | Treated as literal, no error leak |

## 15. Performance

| ID | Check | Expected |
|---|---|---|
| AC-15.1 | Today load, warm | Under 1.5s on a normal connection |
| AC-15.2 | Board with 100 tasks | Interaction stays responsive, drag smooth |
| AC-15.3 | Calendar month | Under 1s to switch months |
| AC-15.4 | Search | Results in under 700ms after debounce |
| AC-15.5 | Large export | Completes without timeout; progress indicator shown |
| AC-15.6 | N+1 check | No repeated per-row network calls on list screens |

## Manual regression script (run before final sign-off)

1. Sign in on desktop. Create a tab from the Mobile App template.
2. Open the tab, add a module with dates, add two sub modules with dates.
3. Add three tasks in one sub module: one blocked, one in progress, one done
   with a past due date.
4. Confirm sub module shows Blocked, module shows Blocked, tab shows Blocked.
5. Move the blocked task to Review. Confirm parent status becomes Review.
6. Move the review task to Done. Confirm parent becomes In Progress.
7. Mark the remaining in-progress task Done. Confirm parents become Done and
   progress is 100%.
8. Verify the finished timestamp exists on the two done tasks and is empty on
   the others.
9. Add one log entry of each type on a task. Edit one, delete one. Filter by
   type, then confirm the timeline order.
10. Upload one image and one PDF. Download the PDF. Preview the image. Delete it.
11. Move a task between every pair of columns using drag. Repeat with the card
    menu and keyboard.
12. Check Today: metric strip, needs attention groups, progress by tab, latest
    knowledge.
13. Check calendar: filters, day popover, entry navigation.
14. Search a term from a log body. Apply two filters. Reload.
15. Export JSON. Export Markdown. Inspect both files.
16. Delete the tab. Confirm cascade counts, confirm storage files removed.
17. Import the JSON with Replace. Confirm the tree is restored.
18. Sign in on a 390px viewport. Repeat steps 2 to 4 using the bottom tab bar and
    back button. Confirm no drawer and no FAB.
19. On desktop and mobile, verify dark tokens, status label contrast, and focus
    rings. Confirm no theme switch is exposed.
20. Sign out, try the direct URLs. Confirm redirects.

## Sign-off record

Fill in when complete:

```
Date:
Commit:
Deployment URL:
Sections passed: / 15
Known deviations:
Notes:
```

Any deviation must reference the PRD file and section it diverges from, plus a
reason. Undocumented deviation is a failed acceptance.
