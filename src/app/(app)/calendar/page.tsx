import Link from "next/link";
import { ChevronLeft, ChevronRight, ListFilter, X } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { deadlineEntries } from "@/lib/fixtures/mobtrack";
import { cn } from "@/lib/utils/cn";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const TODAY = "2026-01-31";

function buildMonthGrid(year: number, month: number) {
  const first = new Date(Date.UTC(year, month, 1));
  const offset = (first.getUTCDay() + 6) % 7;
  const start = new Date(Date.UTC(year, month, 1 - offset));

  return Array.from({ length: 35 }, (_, index) => {
    const date = new Date(start.getTime() + index * 86_400_000);
    return {
      iso: date.toISOString().slice(0, 10),
      day: date.getUTCDate(),
      inMonth: date.getUTCMonth() === month,
    };
  });
}

export default function CalendarPage() {
  const cells = buildMonthGrid(2026, 0);
  const entries = deadlineEntries();

  return (
    <AppShell
      crumbs={[{ label: "Today", href: "/" }, { label: "Calendar", href: "/calendar" }]}
      action={{ label: "New task", href: "/calendar?new=task" }}
    >
      <div className="flex flex-col gap-6">
        <h1 className="text-[24px] font-semibold leading-[30px] tracking-[-0.3px] text-text-primary">
          Calendar
        </h1>

        <div className="flex h-8 items-center gap-3">
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous month"
              className="flex size-8 items-center justify-center rounded-md border border-border-subtle bg-surface-raised text-text-secondary hover:text-text-primary"
            >
              <ChevronLeft size={16} strokeWidth={1.75} aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next month"
              className="flex size-8 items-center justify-center rounded-md border border-border-subtle bg-surface-raised text-text-secondary hover:text-text-primary"
            >
              <ChevronRight size={16} strokeWidth={1.75} aria-hidden />
            </button>
          </div>

          <h2 className="text-[16px] font-semibold leading-[22px] tracking-[-0.1px] text-text-primary">
            January 2026
          </h2>

          <button
            type="button"
            className="flex h-8 items-center rounded-md border border-border-strong bg-surface-raised px-3 text-[13px] leading-[19px] text-text-primary hover:bg-surface-sunken"
          >
            Today
          </button>

          <button
            type="button"
            className="ml-auto flex h-8 items-center gap-1.5 rounded-md border border-border-subtle bg-surface-raised px-3 text-[13px] leading-[19px] text-text-secondary hover:text-text-primary"
          >
            <ListFilter size={14} strokeWidth={1.75} aria-hidden />
            Filters
          </button>
        </div>

        <div>
          <button
            type="button"
            className="flex h-6 items-center gap-1.5 rounded border border-border-strong bg-surface-raised pl-2 pr-1.5 text-[12px] leading-4 text-text-secondary"
          >
            Hide Done
            <X size={12} strokeWidth={1.75} aria-hidden />
          </button>
        </div>

        <div className="overflow-hidden rounded-md border border-border-subtle">
          <div className="grid grid-cols-7 border-b border-border-subtle bg-surface-sunken">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="border-l border-border-subtle px-2 py-1.5 text-[12px] font-medium leading-4 text-text-muted first:border-l-0"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {cells.map((cell, index) => {
              const dayEntries = entries.filter((entry) => entry.date === cell.iso);
              const visible = dayEntries.slice(0, 3);
              const overflow = dayEntries.length - visible.length;
              const isToday = cell.iso === TODAY;

              return (
                <div
                  key={cell.iso}
                  className={cn(
                    "flex h-[109px] min-w-0 flex-col gap-1 border-l border-t border-border-subtle p-2",
                    index % 7 === 0 && "border-l-0",
                    index < 7 && "border-t-0",
                    !cell.inMonth && "bg-surface-base",
                    isToday && "bg-surface-raised outline outline-1 -outline-offset-1 outline-accent-default",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[12px] leading-4",
                      cell.inMonth ? "text-text-muted" : "text-text-muted/60",
                    )}
                  >
                    {cell.day}
                  </span>

                  <div className="flex min-h-0 flex-col gap-0.5">
                    {visible.map((entry) => (
                      <Link
                        key={`${entry.level}-${entry.id}`}
                        href={entry.href}
                        className={cn(
                          "flex h-[18px] items-center gap-1 overflow-hidden border-l-[3px] bg-surface-raised px-1 text-[12px] leading-4 hover:bg-surface-sunken",
                          entry.level === "M" && "border-l-status-in-progress-fg",
                          entry.level === "S" && "border-l-status-review-fg",
                          entry.level === "T" && entry.status === "blocked"
                            ? "border-l-status-blocked-fg"
                            : entry.level === "T" && "border-l-status-todo-fg",
                        )}
                      >
                        <span className="font-mono text-[11px] leading-[14px] text-text-muted">
                          {entry.level}
                        </span>
                        <span className="truncate text-text-secondary">{entry.title}</span>
                      </Link>
                    ))}

                    {overflow > 0 && (
                      <span className="px-1 text-[12px] leading-4 text-text-muted">
                        +{overflow} more
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
