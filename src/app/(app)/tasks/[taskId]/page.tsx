import Link from "next/link";
import {
  ChevronDown,
  Download,
  FileText,
  Image as ImageIcon,
  MoreHorizontal,
  Paperclip,
  Trash2,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { StatusDot, STATUS_LABEL, STATUS_TEXT } from "@/components/ui/status";
import {
  TAB,
  TASK_DESCRIPTION,
  attachmentsOfTask,
  deadlineText,
  formatDate,
  getModule,
  getSubModule,
  getTask,
  isOverdue,
  logsOfTask,
  moduleStatus,
  subModuleStatus,
  tabStatus,
  type LogType,
} from "@/lib/fixtures/mobtrack";
import { cn } from "@/lib/utils/cn";

const LOG_TYPES: { type: LogType; label: string; dot: string; text: string }[] = [
  { type: "obstacle", label: "Obstacle", dot: "bg-status-blocked-fg", text: "text-status-blocked-fg" },
  { type: "challenge", label: "Challenge", dot: "bg-status-review-fg", text: "text-status-review-fg" },
  { type: "knowledge", label: "Knowledge", dot: "bg-status-todo-fg", text: "text-status-todo-fg" },
  { type: "notes", label: "Notes", dot: "bg-status-backlog-fg", text: "text-status-backlog-fg" },
];

function RailRow({
  label,
  children,
  mono = false,
}: {
  label: string;
  children: React.ReactNode;
  mono?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-t border-border-subtle py-2 first:border-t-0">
      <dt className="whitespace-nowrap text-[13px] leading-[19px] text-text-muted">{label}</dt>
      <dd
        className={cn(
          "shrink-0 text-right text-[13px] leading-[19px] text-text-primary",
          mono && "whitespace-nowrap font-mono text-[12px] leading-4 text-text-secondary",
        )}
      >
        {children}
      </dd>
    </div>
  );
}

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ taskId: string }>;
}) {
  const { taskId } = await params;
  const task = getTask(taskId) ?? getTask("fix-otp-deep-link")!;
  const subModule = getSubModule(task.subModuleId)!;
  const moduleNode = getModule(subModule.moduleId)!;
  const tab = TAB;
  const logs = logsOfTask(task.id);
  const attachments = attachmentsOfTask(task.id);
  const overdue = isOverdue(task);

  return (
    <AppShell
      crumbs={[
        { label: "Today", href: "/" },
        { label: tab.name, href: `/tabs/${tab.id}` },
        { label: moduleNode.name, href: `/tabs/${tab.id}/modules/${moduleNode.id}` },
        {
          label: subModule.name,
          href: `/tabs/${tab.id}/modules/${moduleNode.id}/sub-modules/${subModule.id}`,
        },
        { label: task.title },
      ]}
      action={{
        label: "New task",
        href: `/tabs/${tab.id}/modules/${moduleNode.id}/sub-modules/${subModule.id}?new=task`,
      }}
    >
      <div className="mx-auto flex w-full max-w-[1032px] flex-col gap-8">
        <PageHeader
          crumbs={[
            { label: "Today", href: "/" },
            { label: tab.name, href: `/tabs/${tab.id}` },
            { label: moduleNode.name, href: `/tabs/${tab.id}/modules/${moduleNode.id}` },
            {
              label: subModule.name,
              href: `/tabs/${tab.id}/modules/${moduleNode.id}/sub-modules/${subModule.id}`,
            },
            { label: task.title },
          ]}
          title={task.title}
          action={
            <>
              <button
                type="button"
                className="flex h-8 items-center gap-2 rounded-md border border-border-strong bg-surface-raised pl-3 pr-2.5 text-[13px] leading-[19px] text-text-primary"
              >
                <StatusDot status={task.status} />
                <span className={STATUS_TEXT[task.status]}>{STATUS_LABEL[task.status]}</span>
                <ChevronDown size={14} strokeWidth={1.75} aria-hidden className="text-text-muted" />
              </button>
              <button
                type="button"
                aria-label="Task actions"
                className="flex size-8 items-center justify-center rounded-md border border-border-strong bg-surface-raised text-text-secondary hover:text-text-primary"
              >
                <MoreHorizontal size={16} strokeWidth={1.75} aria-hidden />
              </button>
            </>
          }
          meta={
            <span className="font-mono text-[12px] leading-4 text-text-muted">
              Created 26 Jan 2026, 09:00 · Updated 30 Jan 2026, 09:25
            </span>
          }
        />

        <div className="grid grid-cols-[720px_280px] items-start gap-8">
          <div className="flex flex-col gap-8">
            <section className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h2 className="text-[16px] font-semibold leading-[22px] tracking-[-0.1px] text-text-primary">
                  Description
                </h2>
                <button
                  type="button"
                  className="flex h-6 items-center gap-1.5 rounded px-2 text-[12px] leading-4 text-text-secondary hover:text-text-primary"
                >
                  <FileText size={14} strokeWidth={1.75} aria-hidden />
                  Edit
                </button>
              </div>
              <p className="max-w-[603px] text-[14px] leading-[21px] text-text-secondary">
                {TASK_DESCRIPTION}
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-baseline gap-1">
                    <h2 className="text-[16px] font-semibold leading-[22px] tracking-[-0.1px] text-text-primary">
                      Attachments
                    </h2>
                    <span className="font-mono text-[13px] leading-[19px] text-text-muted">
                      ({attachments.length})
                    </span>
                  </div>
                  <p className="text-[12px] leading-4 text-text-muted">
                    PNG, JPG, WebP, GIF, PDF, TXT, JSON · Max 10 MB · Paste image with Cmd/Ctrl+V
                  </p>
                </div>
                <button
                  type="button"
                  className="flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-border-strong bg-surface-raised px-3 text-[13px] leading-[19px] text-text-primary"
                >
                  <Paperclip size={14} strokeWidth={1.75} aria-hidden />
                  Add files
                </button>
              </div>

              <ul className="flex flex-col">
                {attachments.map((attachment) => (
                  <li
                    key={attachment.id}
                    className="flex h-14 items-center justify-between gap-4 border-b border-border-subtle last:border-b-0"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {attachment.kind === "image" ? (
                        <span
                          aria-hidden
                          className="flex size-10 shrink-0 items-center justify-center rounded border border-border-subtle bg-surface-sunken text-text-muted"
                        >
                          <ImageIcon size={16} strokeWidth={1.75} />
                        </span>
                      ) : (
                        <span
                          aria-hidden
                          className="flex size-10 shrink-0 items-center justify-center rounded border border-border-subtle bg-surface-sunken text-text-muted"
                        >
                          <FileText size={16} strokeWidth={1.75} />
                        </span>
                      )}
                      <div className="min-w-0">
                        <span className="block truncate text-[14px] leading-[21px] text-text-primary">
                          {attachment.name}
                        </span>
                        <span className="block font-mono text-[12px] leading-4 text-text-muted">
                          {attachment.meta}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center">
                      <button
                        type="button"
                        aria-label={`Download ${attachment.name}`}
                        className="flex size-8 items-center justify-center rounded text-text-muted hover:text-text-primary"
                      >
                        <Download size={16} strokeWidth={1.75} aria-hidden />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${attachment.name}`}
                        className="flex size-8 items-center justify-center rounded text-text-muted hover:text-destructive-text"
                      >
                        <Trash2 size={16} strokeWidth={1.75} aria-hidden />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-[16px] font-semibold leading-[22px] tracking-[-0.1px] text-text-primary">
                  Logs
                </h2>
                <div className="flex h-7 items-center rounded-md border border-border-subtle bg-surface-raised p-px">
                  {[
                    { key: "all", label: `All (${logs.length})` },
                    {
                      key: "obstacle",
                      label: `Obstacles (${logs.filter((log) => log.type === "obstacle").length})`,
                    },
                    {
                      key: "challenge",
                      label: `Challenges (${logs.filter((log) => log.type === "challenge").length})`,
                    },
                    {
                      key: "knowledge",
                      label: `Knowledge (${logs.filter((log) => log.type === "knowledge").length})`,
                    },
                    {
                      key: "notes",
                      label: `Notes (${logs.filter((log) => log.type === "notes").length})`,
                    },
                  ].map((filter, index) => (
                    <button
                      key={filter.key}
                      type="button"
                      aria-pressed={index === 0}
                      className={cn(
                        "h-full rounded px-2 text-[11px] leading-[14px]",
                        index === 0
                          ? "bg-surface-sunken text-text-primary"
                          : "text-text-secondary hover:text-text-primary",
                      )}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-md border border-border-subtle bg-surface-raised">
                <div className="flex flex-col gap-2 p-3">
                  <button
                    type="button"
                    className="flex h-6 w-fit items-center gap-1.5 rounded border border-border-subtle bg-surface-sunken px-2 text-[12px] leading-4 text-text-secondary"
                  >
                    Notes
                    <ChevronDown size={12} strokeWidth={1.75} aria-hidden />
                  </button>
                  <label htmlFor="log-body" className="sr-only">
                    New log entry
                  </label>
                  <textarea
                    id="log-body"
                    rows={2}
                    placeholder="Write an obstacle, challenge, lesson learned, or note..."
                    className="w-full resize-none bg-transparent text-[14px] leading-[21px] text-text-primary placeholder:text-text-muted focus:outline-none"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-border-subtle px-3 py-2">
                  <span className="font-mono text-[11px] leading-[14px] text-text-muted">
                    Cmd/Ctrl + Enter to submit
                  </span>
                  <button
                    type="button"
                    className="flex h-7 items-center rounded-md bg-accent-default px-3 text-[12px] leading-4 text-white hover:bg-accent-hover"
                  >
                    Add entry
                  </button>
                </div>
              </div>

              <ol className="flex flex-col">
                {logs.map((log) => {
                  const meta = LOG_TYPES.find((entry) => entry.type === log.type)!;
                  return (
                    <li
                      key={log.id}
                      className="relative flex flex-col gap-1 border-l border-border-subtle pb-5 pl-4 last:pb-0"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden
                          className={cn(
                            "absolute -left-[3.5px] top-[7px] size-1.5 rounded-full",
                            meta.dot,
                          )}
                        />
                        <span className={cn("text-[12px] leading-4", meta.text)}>
                          {meta.label}
                        </span>
                        <span className="font-mono text-[12px] leading-4 text-text-muted">
                          {log.createdAt}
                        </span>
                      </div>
                      <p className="text-[14px] leading-[21px] text-text-secondary">
                        {log.body}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </section>
          </div>

          <aside>
            <dl className="flex flex-col">
              <RailRow label="Status">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 text-[13px] leading-[19px]"
                >
                  <StatusDot status={task.status} />
                  <span className={STATUS_TEXT[task.status]}>{STATUS_LABEL[task.status]}</span>
                  <ChevronDown size={12} strokeWidth={1.75} aria-hidden className="text-text-muted" />
                </button>
              </RailRow>
              <RailRow label="Started" mono>
                26 Jan 2026
              </RailRow>
              <RailRow label="Deadline" mono>
                <span className={overdue ? "text-destructive-text" : undefined}>
                  {formatDate(task.dueDate)} · {deadlineText(task)}
                </span>
              </RailRow>
              <RailRow label="Finished" mono>
                {task.completedAt ?? <span className="text-text-muted">— auto on Done</span>}
              </RailRow>
            </dl>

            <dl className="mt-4 flex flex-col">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[13px] leading-[19px] text-text-muted">Tab</span>
                  <Link
                    href={`/tabs/${tab.id}`}
                    className="inline-flex items-center gap-1.5 text-[13px] leading-[19px] text-text-primary hover:underline"
                  >
                    <StatusDot status={tabStatus()} />
                    {tab.name}
                  </Link>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[13px] leading-[19px] text-text-muted">Module</span>
                  <Link
                    href={`/tabs/${tab.id}/modules/${moduleNode.id}`}
                    className="inline-flex items-center gap-1.5 text-[13px] leading-[19px] text-text-primary hover:underline"
                  >
                    <StatusDot status={moduleStatus(moduleNode.id)} />
                    {moduleNode.name}
                  </Link>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[13px] leading-[19px] text-text-muted">Sub Module</span>
                  <Link
                    href={`/tabs/${tab.id}/modules/${moduleNode.id}/sub-modules/${subModule.id}`}
                    className="inline-flex items-center gap-1.5 text-[13px] leading-[19px] text-text-primary hover:underline"
                  >
                    <StatusDot status={subModuleStatus(subModule.id)} />
                    {subModule.name}
                  </Link>
                </div>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
