import Link from "next/link";
import {
  CalendarDays,
  ChevronDown,
  ChevronsLeft,
  Columns3,
  List,
  MessageSquare,
  MoreHorizontal,
  Paperclip,
  Plus,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader, MetaSeparator } from "@/components/ui/page-header";
import { ProgressBar } from "@/components/ui/progress";
import { StatusButton, StatusDot, StatusLabel, STATUS_LABEL } from "@/components/ui/status";
import {
  TAB,
  attachmentsOfTask,
  deadlineText,
  formatDate,
  getModule,
  getSubModule,
  isOverdue,
  logsOfTask,
  subModuleOverdueCount,
  subModuleProgress,
  subModuleStatus,
  tasksOfSubModule,
  type Status,
  type Task,
} from "@/lib/fixtures/mobtrack";
import { cn } from "@/lib/utils/cn";

const BOARD_COLUMNS: Status[] = [
  "backlog",
  "todo",
  "in_progress",
  "review",
  "blocked",
  "done",
];

const LIST_COLUMNS = "452px 172px 210px 172px 64px 64px";

function BoardCard({ task }: { task: Task }) {
  const overdue = isOverdue(task);
  const logs = logsOfTask(task.id).length;
  const files = attachmentsOfTask(task.id).length;

  return (
    <article
      className={cn(
        "rounded-md border border-border-subtle bg-surface-raised p-[9px]",
        overdue && "border-l-2 border-l-destructive-text",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <Link
          href={`/tasks/${task.id}`}
          className="min-w-0 text-[14px] font-medium leading-[21px] text-text-primary hover:underline"
        >
          {task.title}
        </Link>
        <button
          type="button"
          aria-label={`Task actions for ${task.title}`}
          className="-mr-1 -mt-1 flex size-6 shrink-0 items-center justify-center rounded text-text-muted hover:bg-surface-sunken hover:text-text-primary"
        >
          <MoreHorizontal size={16} strokeWidth={1.75} aria-hidden />
        </button>
      </div>

      <p
        className={cn(
          "mt-1 flex items-center gap-1 text-[12px] leading-4",
          overdue ? "text-destructive-text" : "text-text-muted",
        )}
      >
        {(overdue || task.dueDate === "2026-01-31") && (
          <CalendarDays size={12} strokeWidth={1.75} aria-hidden />
        )}
        {deadlineText(task)}
      </p>

      <div className="mt-3 flex items-center gap-3 text-[12px] leading-4 text-text-muted">
        <span className="flex items-center gap-1">
          <MessageSquare size={12} strokeWidth={1.75} aria-hidden />
          {logs}
        </span>
        <span className="flex items-center gap-1">
          <Paperclip size={12} strokeWidth={1.75} aria-hidden />
          {files}
        </span>
      </div>
    </article>
  );
}

export default async function SubModulePage({
  params,
  searchParams,
}: {
  params: Promise<{ tabId: string; moduleId: string; subModuleId: string }>;
  searchParams: Promise<{ view?: string; sort?: string }>;
}) {
  const { moduleId, subModuleId } = await params;
  const { view } = await searchParams;
  const subModule = getSubModule(subModuleId) ?? getSubModule("implementation")!;
  const moduleNode = getModule(moduleId) ?? getModule(subModule.moduleId)!;
  const tab = TAB;

  const boardView = view !== "list";
  const tasks = [...tasksOfSubModule(subModule.id)].sort((a, b) =>
    boardView ? a.position - b.position : a.dueDate.localeCompare(b.dueDate),
  );
  const progress = subModuleProgress(subModule.id);
  const overdue = subModuleOverdueCount(subModule.id);
  const status = subModuleStatus(subModule.id);
  const base = `/tabs/${tab.id}/modules/${moduleNode.id}/sub-modules/${subModule.id}`;

  return (
    <AppShell
      fullWidth
      crumbs={[
        { label: "Today", href: "/" },
        { label: tab.name, href: `/tabs/${tab.id}` },
        { label: moduleNode.name, href: `/tabs/${tab.id}/modules/${moduleNode.id}` },
        { label: subModule.name, href: base },
      ]}
      action={{ label: "New task", href: `${base}?new=task` }}
    >
      <div className="flex flex-col gap-4">
        <PageHeader
          crumbs={[
            { label: "Today", href: "/" },
            { label: tab.name, href: `/tabs/${tab.id}` },
            { label: moduleNode.name, href: `/tabs/${tab.id}/modules/${moduleNode.id}` },
            { label: subModule.name, href: base },
          ]}
          title={subModule.name}
          action={
            <>
              <Link
                href={`${base}?new=task`}
                className="flex h-8 items-center gap-1 rounded-md bg-accent-default px-3 text-[13px] leading-[19px] text-white hover:bg-accent-hover"
              >
                <Plus size={16} strokeWidth={1.75} aria-hidden />
                New task
              </Link>
              <button
                type="button"
                aria-label="Sub module actions"
                className="flex size-8 items-center justify-center rounded-md border border-border-strong bg-surface-raised text-text-secondary hover:text-text-primary"
              >
                <MoreHorizontal size={16} strokeWidth={1.75} aria-hidden />
              </button>
            </>
          }
          meta={
            <>
              <span className="flex items-center gap-2">
                <StatusLabel status={status} />
              </span>
              <MetaSeparator />
              <span className="flex items-center gap-3">
                <ProgressBar percent={progress.percent} className="w-[72px]" />
                <span className="font-mono text-[12px] leading-4 text-text-secondary">
                  {progress.done}/{progress.total} tasks ({progress.percent}%)
                </span>
              </span>
              <MetaSeparator />
              <span className="font-mono text-[12px] leading-4 text-text-secondary">
                Started {formatDate(subModule.startDate)}
              </span>
              <MetaSeparator />
              <span className="font-mono text-[12px] leading-4 text-text-secondary">
                Deadline {formatDate(subModule.dueDate)}
              </span>
              {overdue > 0 && (
                <>
                  <MetaSeparator />
                  <span className="text-[12px] font-medium leading-4 text-destructive-text">
                    {overdue} overdue
                  </span>
                </>
              )}
            </>
          }
        />

        <div className="flex h-8 items-center justify-between gap-4">
          <div className="flex h-8 items-center rounded-md border border-border-subtle bg-surface-raised p-px">
            <Link
              href={`${base}?view=board`}
              aria-current={boardView ? "page" : undefined}
              className={cn(
                "flex h-full items-center gap-1.5 rounded px-2.5 text-[13px] leading-[19px]",
                boardView
                  ? "bg-surface-sunken text-text-primary"
                  : "text-text-secondary hover:text-text-primary",
              )}
            >
              <Columns3 size={14} strokeWidth={1.75} aria-hidden />
              Board
            </Link>
            <Link
              href={`${base}?view=list`}
              aria-current={!boardView ? "page" : undefined}
              className={cn(
                "flex h-full items-center gap-1.5 rounded px-2.5 text-[13px] leading-[19px]",
                !boardView
                  ? "bg-surface-sunken text-text-primary"
                  : "text-text-secondary hover:text-text-primary",
              )}
            >
              <List size={14} strokeWidth={1.75} aria-hidden />
              List
            </Link>
          </div>

          <button
            type="button"
            className="flex h-8 items-center gap-2 rounded-md border border-border-subtle bg-surface-raised px-3 text-[13px] leading-[19px] text-text-secondary hover:text-text-primary"
          >
            Sort: {boardView ? "Manual (Position)" : "Deadline"}
            <ChevronDown size={14} strokeWidth={1.75} aria-hidden />
          </button>
        </div>

        {boardView ? (
          <div className="flex gap-3">
            {BOARD_COLUMNS.map((columnStatus) => {
              const columnTasks = tasks.filter((task) => task.status === columnStatus);
              return (
                <section
                  key={columnStatus}
                  className="flex h-[770px] min-w-0 flex-1 flex-col rounded-md border border-border-subtle"
                >
                  <header className="flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap px-2.5">
                    <StatusDot status={columnStatus} />
                    <span className="truncate text-[13px] leading-[19px] text-text-secondary">
                      {STATUS_LABEL[columnStatus]}
                    </span>
                    <span className="font-mono text-[12px] leading-4 text-text-muted">
                      {columnTasks.length}
                    </span>
                    <span className="ml-auto flex items-center gap-0.5">
                      <button
                        type="button"
                        aria-label={`Collapse ${STATUS_LABEL[columnStatus]} column`}
                        className="flex size-6 items-center justify-center rounded text-text-muted hover:text-text-primary"
                      >
                        <ChevronsLeft size={14} strokeWidth={1.75} aria-hidden />
                      </button>
                      <button
                        type="button"
                        aria-label={`Add task in ${STATUS_LABEL[columnStatus]}`}
                        className="flex size-6 items-center justify-center rounded text-text-muted hover:text-text-primary"
                      >
                        <Plus size={14} strokeWidth={1.75} aria-hidden />
                      </button>
                    </span>
                  </header>

                  <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-[9px] pb-[9px]">
                    {columnTasks.length === 0 ? (
                      <p className="flex flex-1 items-center justify-center rounded-md border border-dashed border-border-subtle text-[12px] leading-4 text-text-muted">
                        No tasks
                      </p>
                    ) : (
                      columnTasks.map((task) => <BoardCard key={task.id} task={task} />)
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="w-full overflow-x-auto rounded-md border border-border-subtle p-px">
            <div className="min-w-[1134px]">
              <div
                className="grid h-9 items-center border-b border-border-subtle bg-surface-sunken"
                style={{ gridTemplateColumns: LIST_COLUMNS }}
              >
                {["Task", "Status", "Deadline", "Finished", "Logs", "Files"].map((label) => (
                  <div
                    key={label}
                    className="px-4 text-[12px] font-medium leading-4 text-text-muted"
                  >
                    {label}
                  </div>
                ))}
              </div>

              {tasks.map((task) => {
                const taskOverdue = isOverdue(task);
                return (
                  <div
                    key={task.id}
                    className={cn(
                      "grid items-center border-b border-border-subtle hover:bg-surface-raised",
                      taskOverdue && "border-l-2 border-l-destructive-text",
                    )}
                    style={{ gridTemplateColumns: LIST_COLUMNS }}
                  >
                    <div className="min-w-0 py-2.5 pl-4 pr-4">
                      <Link
                        href={`/tasks/${task.id}`}
                        className="block truncate text-[14px] font-medium leading-[21px] text-text-primary"
                      >
                        {task.title}
                      </Link>
                    </div>

                    <div className="flex items-center px-4">
                      <StatusButton status={task.status} />
                    </div>

                    <div
                      className={cn(
                        "flex items-center gap-1 px-4 text-[12px] leading-4",
                        taskOverdue ? "text-destructive-text" : "text-text-secondary",
                      )}
                    >
                      {(taskOverdue || task.dueDate === "2026-01-31") && (
                        <CalendarDays size={12} strokeWidth={1.75} aria-hidden />
                      )}
                      {deadlineText(task)}
                    </div>

                    <div className="px-4 font-mono text-[12px] leading-4 text-text-muted">
                      {task.completedAt ?? "—"}
                    </div>

                    <div className="flex items-center gap-1 px-4 font-mono text-[12px] leading-4 text-text-muted">
                      <MessageSquare size={12} strokeWidth={1.75} aria-hidden />
                      {logsOfTask(task.id).length}
                    </div>

                    <div className="flex items-center gap-1 px-4 font-mono text-[12px] leading-4 text-text-muted">
                      <Paperclip size={12} strokeWidth={1.75} aria-hidden />
                      {attachmentsOfTask(task.id).length}
                    </div>
                  </div>
                );
              })}

              <Link
                href={`${base}?new=task`}
                className="flex h-10 items-center gap-2 px-4 text-[13px] leading-[19px] text-text-secondary hover:text-text-primary"
              >
                <Plus size={14} strokeWidth={1.75} aria-hidden />
                Add task
              </Link>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
