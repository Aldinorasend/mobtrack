import Link from "next/link";
import { CalendarDays, ChevronDown, Clock, Search, X } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { StatusLabel } from "@/components/ui/status";
import {
  LOGS,
  TASKS,
  deadlineText,
  getTask,
  isOverdue,
  taskPath,
  type LogEntry,
  type Task,
} from "@/lib/fixtures/mobtrack";
import { cn } from "@/lib/utils/cn";

const LOG_LABEL: Record<LogEntry["type"], string> = {
  obstacle: "Obstacle",
  challenge: "Challenge",
  knowledge: "Knowledge",
  notes: "Notes",
};

const LOG_DOT: Record<LogEntry["type"], string> = {
  obstacle: "bg-status-blocked-fg",
  challenge: "bg-status-review-fg",
  knowledge: "bg-status-todo-fg",
  notes: "bg-status-backlog-fg",
};

const LOG_TEXT: Record<LogEntry["type"], string> = {
  obstacle: "text-status-blocked-fg",
  challenge: "text-status-review-fg",
  knowledge: "text-status-todo-fg",
  notes: "text-status-backlog-fg",
};

function Highlighted({ text, term }: { text: string; term: string }) {
  if (!term) return <>{text}</>;
  const index = text.toLowerCase().indexOf(term.toLowerCase());
  if (index === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, index)}
      <mark className="rounded-sm bg-accent-subtle px-0.5 text-accent-text">
        {text.slice(index, index + term.length)}
      </mark>
      {text.slice(index + term.length)}
    </>
  );
}

function TaskResult({ task, term }: { task: Task; term: string }) {
  const overdue = isOverdue(task);

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 border-b border-border-subtle px-3 py-2.5 hover:bg-surface-raised",
        overdue && "border-l-2 border-l-destructive-text pl-3.5",
      )}
    >
      <div className="min-w-0">
        <Link
          href={`/tasks/${task.id}`}
          className="block truncate text-[14px] leading-[21px] text-text-primary hover:underline"
        >
          <Highlighted text={task.title} term={term} />
        </Link>
        <p className="truncate text-[12px] leading-4 text-text-muted">{taskPath(task)}</p>
      </div>

      <div className="flex shrink-0 items-center gap-4">
        <StatusLabel status={task.status} className="text-[12px] leading-4" />

        <span
          className={cn(
            "flex items-center gap-1 text-[12px] leading-4",
            overdue ? "text-destructive-text" : "text-text-secondary",
          )}
        >
          {(overdue || task.dueDate === "2026-01-31") && (
            overdue ? (
              <Clock size={12} strokeWidth={1.75} aria-hidden />
            ) : (
              <CalendarDays size={12} strokeWidth={1.75} aria-hidden />
            )
          )}
          {deadlineText(task)}
        </span>
      </div>
    </div>
  );
}

function LogResult({ log, term }: { log: LogEntry; term: string }) {
  return (
    <div className="border-b border-border-subtle px-3 py-2.5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className={cn("size-2 rounded-full", LOG_DOT[log.type])} />
          <span className={cn("text-[12px] leading-4", LOG_TEXT[log.type])}>
            {LOG_LABEL[log.type]}
          </span>
          <span className="font-mono text-[12px] leading-4 text-text-muted">{log.createdAt}</span>
        </div>
        <span className="shrink-0 truncate text-[12px] leading-4 text-text-muted">
          {getTask(log.taskId)?.title} · {taskPath(getTask(log.taskId)!)}
        </span>
      </div>
      <p className="mt-1 line-clamp-2 text-[12px] leading-4 text-text-secondary">
        <Highlighted text={log.body} term={term} />
      </p>
    </div>
  );
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const term = q ?? "crash";
  const lowered = term.toLowerCase();

  const tasks = term.length >= 2
    ? TASKS.filter((task) => task.title.toLowerCase().includes(lowered))
    : [];
  const logs = term.length >= 2
    ? LOGS.filter((log) => log.body.toLowerCase().includes(lowered))
    : [];

  return (
    <AppShell
      crumbs={[{ label: "Today", href: "/" }, { label: "Search", href: "/search" }]}
      action={{ label: "New task", href: "/tasks?dialog=new" }}
    >
      <div className="flex flex-col gap-6">
        <h1 className="text-[24px] font-semibold leading-[30px] tracking-[-0.3px] text-text-primary">
          Search
        </h1>

        <form action="/search" className="relative">
          <label htmlFor="search-query" className="sr-only">
            Search query
          </label>
          <Search
            size={16}
            strokeWidth={1.75}
            aria-hidden
            className="pointer-events-none absolute left-3 top-3 text-text-muted"
          />
          <input
            id="search-query"
            name="q"
            type="text"
            defaultValue={term}
            autoFocus
            placeholder="Search tasks, modules, logs..."
            className="h-10 w-full rounded-md border border-accent-default bg-surface-sunken pl-9 pr-10 text-[13px] leading-[19px] text-text-primary placeholder:text-text-muted focus:outline-none"
          />
          <Link
            href="/search"
            aria-label="Clear search"
            className="absolute right-3 top-3 text-text-muted hover:text-text-primary"
          >
            <X size={16} strokeWidth={1.75} aria-hidden />
          </Link>
        </form>

        <div className="flex flex-wrap items-center gap-2">
          {["Level: All", "Tab: All", "Status: All"].map((label) => (
            <button
              key={label}
              type="button"
              className="flex h-7 items-center gap-2 rounded-md border border-border-subtle bg-surface-raised px-2 text-[12px] leading-4 text-text-secondary hover:text-text-primary"
            >
              {label}
              <ChevronDown size={12} strokeWidth={1.75} aria-hidden />
            </button>
          ))}

          <button
            type="button"
            role="switch"
            aria-checked="false"
            className="flex h-7 items-center gap-2 px-1 text-[12px] leading-4 text-text-secondary"
          >
            <span className="relative h-4 w-7 rounded-full border border-border-strong bg-surface-sunken">
              <span className="absolute left-0.5 top-[3px] size-2.5 rounded-full bg-text-muted" />
            </span>
            Overdue only
          </button>

          <Link
            href="/search"
            className="ml-auto text-[12px] leading-4 text-accent-text hover:underline"
          >
            Clear filters
          </Link>
        </div>

        {tasks.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="flex items-baseline gap-1 text-[14px] font-medium leading-[21px] text-text-primary">
              Tasks
              <span className="font-mono text-[12px] leading-4 text-text-muted">
                ({tasks.length})
              </span>
            </h2>
            <div className="border-t border-border-subtle">
              {tasks.map((task) => (
                <TaskResult key={task.id} task={task} term={term} />
              ))}
            </div>
          </section>
        )}

        {logs.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="flex items-baseline gap-1 text-[14px] font-medium leading-[21px] text-text-primary">
              Logs
              <span className="font-mono text-[12px] leading-4 text-text-muted">
                ({logs.length})
              </span>
            </h2>
            <div className="border-t border-border-subtle">
              {logs.map((log) => (
                <LogResult key={log.id} log={log} term={term} />
              ))}
            </div>
          </section>
        )}

        {tasks.length === 0 && logs.length === 0 && (
          <p className="text-[14px] leading-[21px] text-text-muted">
            {term.length < 2
              ? "Type at least 2 characters, or choose a filter."
              : `No matches for ${term}.`}
          </p>
        )}
      </div>
    </AppShell>
  );
}
