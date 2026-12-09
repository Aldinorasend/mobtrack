import Link from "next/link";
import { Info, MoreHorizontal, Plus } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader, MetaSeparator } from "@/components/ui/page-header";
import { ProgressBar } from "@/components/ui/progress";
import { StatusLabel, STATUS_LABEL } from "@/components/ui/status";
import {
  SUB_MODULES,
  TAB,
  formatDate,
  getModule,
  moduleProgress,
  moduleStatus,
  subModuleOverdueCount,
  subModuleProgress,
  subModuleStatus,
  tasksOfSubModule,
  type Status,
} from "@/lib/fixtures/mobtrack";

const COLUMNS = "452.48px 131.39px 198.64px 151.7px 112.42px 87.36px";
const HEAD = ["Name", "Status", "Progress", "Deadline", "Tasks", ""];
const COUNT_ORDER: Status[] = ["todo", "in_progress", "blocked", "done"];

export default async function ModuleDetailPage({
  params,
}: {
  params: Promise<{ tabId: string; moduleId: string }>;
}) {
  const { moduleId } = await params;
  const moduleNode = getModule(moduleId) ?? getModule("feature-dev")!;
  const tab = TAB;
  const subModules = SUB_MODULES.filter((subModule) => subModule.moduleId === moduleNode.id);
  const progress = moduleProgress(moduleNode.id);

  const allTasks = subModules.flatMap((subModule) => tasksOfSubModule(subModule.id));
  const counts = COUNT_ORDER.map((status) => ({
    status,
    count: allTasks.filter((task) => task.status === status).length,
  })).filter((entry) => entry.count > 0);

  return (
    <AppShell
      crumbs={[
        { label: "Today", href: "/" },
        { label: tab.name, href: `/tabs/${tab.id}` },
        { label: moduleNode.name, href: `/tabs/${tab.id}/modules/${moduleNode.id}` },
      ]}
      action={{ label: "New sub module", href: `/tabs/${tab.id}/modules/${moduleNode.id}/sub-modules/new` }}
    >
      <div className="flex flex-col gap-6">
        <PageHeader
          crumbs={[
            { label: "Today", href: "/" },
            { label: tab.name, href: `/tabs/${tab.id}` },
            { label: moduleNode.name, href: `/tabs/${tab.id}/modules/${moduleNode.id}` },
          ]}
          title={moduleNode.name}
          action={
            <>
              <Link
                href={`/tabs/${tab.id}/modules/${moduleNode.id}/sub-modules/new`}
                className="flex h-8 items-center gap-1 rounded-md bg-accent-default px-3 text-[13px] leading-[19px] text-white hover:bg-accent-hover"
              >
                <Plus size={16} strokeWidth={1.75} aria-hidden />
                New sub module
              </Link>
              <button
                type="button"
                aria-label="Module actions"
                className="flex size-8 items-center justify-center rounded-md border border-border-strong bg-surface-raised text-text-secondary hover:text-text-primary"
              >
                <MoreHorizontal size={16} strokeWidth={1.75} aria-hidden />
              </button>
            </>
          }
          meta={
            <>
              <span className="flex items-center gap-2">
                <StatusLabel status={moduleStatus(moduleNode.id)} />
                <Info
                  size={14}
                  strokeWidth={1.75}
                  aria-label="Computed from child items"
                  className="text-text-muted"
                />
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
                Started {formatDate(moduleNode.startDate)}
              </span>
              <MetaSeparator />
              <span className="font-mono text-[12px] leading-4 text-text-secondary">
                Deadline {formatDate(moduleNode.dueDate)}
              </span>
            </>
          }
          note={counts
            .map((entry) => `${entry.count} ${STATUS_LABEL[entry.status].toLowerCase()}`)
            .join(" · ")}
        />

        <div className="w-full overflow-x-auto rounded-md border border-border-subtle p-px">
          <div className="min-w-[1132px]">
            <div
              className="grid h-9 items-center border-b border-border-subtle bg-surface-sunken"
              style={{ gridTemplateColumns: COLUMNS }}
            >
              {HEAD.map((label, index) => (
                <div
                  key={`${label}-${index}`}
                  className="px-4 text-[12px] font-medium leading-4 text-text-muted"
                >
                  {label}
                </div>
              ))}
            </div>

            {subModules.map((subModule) => {
              const subProgress = subModuleProgress(subModule.id);
              const overdue = subModuleOverdueCount(subModule.id);
              const taskCount = subProgress.total;

              return (
                <div
                  key={subModule.id}
                  className="grid items-center border-b border-border-subtle last:border-b-0 hover:bg-surface-raised"
                  style={{ gridTemplateColumns: COLUMNS }}
                >
                  <div className="min-w-0 px-4 py-2.5">
                    <Link
                      href={`/tabs/${tab.id}/modules/${moduleNode.id}/sub-modules/${subModule.id}`}
                      className="block truncate text-[14px] font-medium leading-[21px] text-text-primary"
                    >
                      {subModule.name}
                    </Link>
                    <span className="block truncate text-[13px] leading-[19px] text-text-muted">
                      {subModule.description}
                    </span>
                  </div>

                  <div className="flex items-center px-4">
                    <StatusLabel status={subModuleStatus(subModule.id)} />
                  </div>

                  <div className="flex items-center gap-3 px-4">
                    <ProgressBar
                      percent={subProgress.percent}
                      tone={subProgress.total > 0 && subProgress.done === subProgress.total ? "done" : "accent"}
                      className="w-20"
                    />
                    <span className="font-mono text-[12px] leading-4 text-text-secondary">
                      {subProgress.done}/{subProgress.total}
                    </span>
                  </div>

                  <div className="px-4">
                    <span
                      className={`block font-mono text-[12px] leading-4 ${
                        overdue > 0 ? "text-destructive-text" : "text-text-secondary"
                      }`}
                    >
                      {formatDate(subModule.dueDate)}
                    </span>
                    {overdue > 0 && (
                      <span className="block text-[12px] font-medium leading-4 text-destructive-text">
                        {overdue} overdue
                      </span>
                    )}
                  </div>

                  <div className="px-4 font-mono text-[12px] leading-4 text-text-secondary">
                    {taskCount} {taskCount === 1 ? "task" : "tasks"}
                  </div>

                  <div className="flex items-center justify-center">
                    <button
                      type="button"
                      aria-label={`Actions for ${subModule.name}`}
                      className="flex size-8 items-center justify-center rounded-md border border-border-strong bg-surface-raised text-text-secondary hover:text-text-primary"
                    >
                      <MoreHorizontal size={16} strokeWidth={1.75} aria-hidden />
                    </button>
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
