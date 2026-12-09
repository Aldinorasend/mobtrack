import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { ProgressBar } from "@/components/ui/progress";
import { StatusDot, StatusButton } from "@/components/ui/status";
import {
  LOGS,
  METRICS,
  TAB,
  blockedTasks,
  deadlineText,
  dueThisWeekTasks,
  finishedTasks,
  getTask,
  inProgressTasks,
  moduleStatus,
  modulesOfTab,
  overdueTasks,
  tabProgress,
  taskPath,
  type Task,
} from "@/lib/fixtures/mobtrack";
import { cn } from "@/lib/utils/cn";

const DAY_MS = 86_400_000;
const TODAY = Date.parse("2026-01-31T00:00:00Z");

function daysLate(task: Task) {
  return Math.round((TODAY - Date.parse(`${task.dueDate}T00:00:00Z`)) / DAY_MS);
}

function SectionHeading({ title, count }: { title: string; count?: number }) {
  return (
    <div className="flex items-end gap-1">
      <h2 className="text-[16px] font-semibold leading-[22px] tracking-[-0.1px] text-text-primary">
        {title}
      </h2>
      {count !== undefined && (
        <span className="font-mono text-[13px] leading-[19px] text-text-muted">
          ({count})
        </span>
      )}
    </div>
  );
}

function TaskRow({ task, overdue = false }: { task: Task; overdue?: boolean }) {
  const late = overdue ? daysLate(task) : 0;

  return (
    <div
      className={cn(
        "flex items-center justify-between",
        overdue
          ? "border-l-2 border-destructive-text py-3 pl-3.5 pr-3"
          : "border-t border-border-subtle px-3 py-3",
      )}
    >
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex w-28 shrink-0 items-center">
          <StatusButton status={task.status} />
        </div>
        <div className="min-w-0">
          <Link
            href={`/tasks/${task.id}`}
            className="block truncate text-[14px] font-medium leading-[21px] text-text-primary hover:underline"
          >
            {task.title}
          </Link>
          <p className="truncate text-[12px] font-medium leading-4 text-text-muted">
            {taskPath(task)}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        {overdue ? (
          <>
            <Clock size={14} strokeWidth={1.75} aria-hidden className="text-destructive-text" />
            <span className="text-[13px] leading-[19px] text-destructive-text">
              {late} {late === 1 ? "day" : "days"} overdue
            </span>
          </>
        ) : (
          <>
            <CalendarDays
              size={14}
              strokeWidth={1.75}
              aria-hidden
              className={task.dueDate === "2026-01-31" ? "text-text-primary" : "hidden"}
            />
            <span
              className={cn(
                "text-[13px] leading-[19px]",
                task.dueDate === "2026-01-31" ? "text-text-primary" : "text-text-secondary",
              )}
            >
              {deadlineText(task)}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

export default function TodayPage() {
  const modules = modulesOfTab();
  const progress = tabProgress();
  const knowledge = LOGS.filter((log) => log.type === "knowledge");
  const groups = [
    { title: "Overdue", tasks: overdueTasks(), overdue: true },
    { title: "Blocked", tasks: blockedTasks(), overdue: false },
    { title: "Due this week", tasks: dueThisWeekTasks(), overdue: false },
  ].filter((group) => group.tasks.length > 0);
  const attentionCount = groups.reduce((sum, group) => sum + group.tasks.length, 0);

  return (
    <AppShell
      crumbs={[{ label: "Today", href: "/" }]}
      action={{ label: "New tab", href: "/tabs?dialog=new" }}
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-[24px] font-semibold leading-[30px] tracking-[-0.3px] text-text-primary">
            Today
          </h1>
          <span className="font-mono text-[12px] leading-4 text-text-muted">
            Sat, 31 Jan 2026
          </span>
        </div>

        <section
          aria-label="Metrics"
          className="flex w-full rounded-md border border-border-subtle bg-surface-raised p-px"
        >
          {[
            { label: "Active", value: METRICS.active, href: "/tabs" },
            { label: "Overdue", value: METRICS.overdue, href: "/search?q=&overdue=1", tone: "destructive" },
            { label: "Due this week", value: METRICS.dueThisWeek, href: "/calendar" },
            { label: "Done this week", value: METRICS.doneThisWeek, href: "/search?status=done" },
          ].map((metric, index) => (
            <Link
              key={metric.label}
              href={metric.href}
              className={cn(
                "flex min-w-0 flex-1 flex-col gap-1 px-4 py-3 hover:bg-surface-sunken",
                index > 0 && "border-l border-border-subtle pl-[17px]",
              )}
            >
              <span className="text-[12px] font-medium leading-4 text-text-muted">
                {metric.label}
              </span>
              <span
                className={cn(
                  "text-[20px] font-semibold leading-6 tabular-nums",
                  "tone" in metric && metric.tone === "destructive"
                    ? "text-destructive-text"
                    : "text-text-primary",
                )}
              >
                {metric.value}
              </span>
            </Link>
          ))}
        </section>

        <div className="grid grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] items-start gap-8">
          <div className="flex flex-col gap-8">
            <section className="flex flex-col gap-4">
              <SectionHeading title="Needs attention" count={attentionCount} />

              {groups.map((group, groupIndex) => (
                <div
                  key={group.title}
                  className={cn("flex flex-col", groupIndex > 0 && "pt-1")}
                >
                  <div className="border-b border-border-subtle pb-3 pt-[5px] text-[12px] font-medium leading-4 text-text-muted">
                    {group.title}
                  </div>
                  <div className="flex flex-col border-b border-border-subtle pb-px">
                    {group.tasks.slice(0, 5).map((task) => (
                      <TaskRow key={task.id} task={task} overdue={group.overdue} />
                    ))}
                  </div>
                </div>
              ))}
            </section>

            <section className="flex flex-col gap-3">
              <div className="flex items-center border-b border-border-subtle pb-[9px]">
                <SectionHeading title="In progress" count={inProgressTasks().length} />
              </div>
              <div className="flex flex-col border-b border-border-subtle pb-px">
                {inProgressTasks().map((task) => (
                  <TaskRow key={task.id} task={task} />
                ))}
              </div>
            </section>
          </div>

          <aside className="flex flex-col border-y border-border-subtle">
            <section className="py-4">
              <h2 className="text-[16px] font-semibold leading-[22px] tracking-[-0.1px] text-text-primary">
                By tab
              </h2>
              <Link href={`/tabs/${TAB.id}`} className="mt-3 flex flex-col gap-2">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-medium leading-[21px] text-text-primary">
                    {TAB.name}
                  </span>
                  <span className="flex items-center gap-2 text-[13px] leading-[19px]">
                    <StatusDot status={modules[0] ? moduleStatus(modules[0].id) : "backlog"} />
                    <span className="text-status-blocked-fg">Blocked</span>
                  </span>
                </span>
                <span className="flex items-center gap-3">
                  <ProgressBar percent={progress.percent} className="flex-1" />
                  <span className="font-mono text-[12px] leading-4 text-text-secondary">
                    {progress.done}/{progress.total} ({progress.percent}%)
                  </span>
                </span>
              </Link>
            </section>

            <section className="border-t border-border-subtle py-4">
              <h2 className="text-[16px] font-semibold leading-[22px] tracking-[-0.1px] text-text-primary">
                Recently finished
              </h2>
              <div className="mt-3 flex flex-col gap-3">
                {finishedTasks().map((task) => (
                  <div key={task.id} className="flex flex-col gap-1">
                    <Link
                      href={`/tasks/${task.id}`}
                      className="text-[14px] leading-[21px] text-text-primary hover:underline"
                    >
                      {task.title}
                    </Link>
                    <span className="font-mono text-[12px] leading-4 text-text-muted">
                      {task.completedAt}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="border-t border-border-subtle py-4">
              <h2 className="text-[16px] font-semibold leading-[22px] tracking-[-0.1px] text-text-primary">
                Latest knowledge
              </h2>
              <div className="mt-3 flex flex-col gap-4">
                {knowledge.map((log) => (
                  <div key={log.id} className="flex flex-col gap-1">
                    <p className="line-clamp-2 text-[13px] leading-[19px] text-text-secondary">
                      {log.body}
                    </p>
                    <div className="flex flex-wrap items-center gap-1">
                      <Link
                        href={`/tasks/${log.taskId}`}
                        className="text-[12px] font-medium leading-4 text-accent-text hover:underline"
                      >
                        {getTask(log.taskId)?.title}
                      </Link>
                      <span aria-hidden className="text-[12px] font-medium leading-4 text-text-muted">
                        ·
                      </span>
                      <span className="font-mono text-[12px] leading-4 text-text-muted">
                        {log.createdAt}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
