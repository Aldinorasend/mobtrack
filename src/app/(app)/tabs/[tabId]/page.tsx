import Link from "next/link";
import { Info, MoreHorizontal, Plus } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader, MetaSeparator } from "@/components/ui/page-header";
import { ProgressBar } from "@/components/ui/progress";
import { StatusLabel } from "@/components/ui/status";
import {
  TAB,
  formatDate,
  moduleProgress,
  moduleStatus,
  modulesOfTab,
  overdueCount,
  tabProgress,
} from "@/lib/fixtures/mobtrack";

const COLUMNS = "350.59px 134.05px 153.55px 145.48px 146.27px 129.48px 74.58px";
const HEAD = ["Name", "Status", "Progress", "Deadline", "Items", "Updated", ""];

export default async function TabDetailPage({
  params,
}: {
  params: Promise<{ tabId: string }>;
}) {
  const { tabId } = await params;
  const tab = tabId === TAB.id ? TAB : TAB;
  const modules = modulesOfTab();
  const progress = tabProgress();
  const tabOverdue = modules.reduce((sum, module) => sum + overdueCount(module.id), 0);
  const tabStatus = moduleStatus(modules[0].id);

  return (
    <AppShell
      crumbs={[{ label: "Today", href: "/" }, { label: tab.name, href: `/tabs/${tab.id}` }]}
      action={{ label: "New module", href: `/tabs/${tab.id}/modules/new` }}
    >
      <div className="flex flex-col gap-6">
        <PageHeader
          crumbs={[{ label: "Today", href: "/" }, { label: tab.name, href: `/tabs/${tab.id}` }]}
          title={tab.name}
          action={
            <>
              <Link
                href={`/tabs/${tab.id}/modules/new`}
                className="flex h-8 items-center gap-1 rounded-md bg-accent-default px-3 text-[13px] leading-[19px] text-white hover:bg-accent-hover"
              >
                <Plus size={16} strokeWidth={1.75} aria-hidden />
                New module
              </Link>
              <button
                type="button"
                aria-label="Tab actions"
                className="flex size-8 items-center justify-center rounded-md border border-border-strong bg-surface-raised text-text-secondary hover:text-text-primary"
              >
                <MoreHorizontal size={16} strokeWidth={1.75} aria-hidden />
              </button>
            </>
          }
          meta={
            <>
              <span className="flex items-center gap-2">
                <StatusLabel status={tabStatus} />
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
                {modules.length} modules
              </span>
              {tabOverdue > 0 && (
                <>
                  <MetaSeparator />
                  <span className="text-[12px] font-medium leading-4 text-destructive-text">
                    {tabOverdue} overdue
                  </span>
                </>
              )}
            </>
          }
        />

        <div className="w-full overflow-x-auto rounded-md border border-border-subtle p-px">
          <div className="min-w-[1134px]">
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

            {modules.map((module) => {
              const moduleProgressValue = moduleProgress(module.id);
              const moduleOverdue = overdueCount(module.id);

              return (
                <div
                  key={module.id}
                  className="grid items-center border-b border-border-subtle last:border-b-0 hover:bg-surface-raised"
                  style={{ gridTemplateColumns: COLUMNS }}
                >
                  <div className="min-w-0 px-4 py-2.5">
                    <Link
                      href={`/tabs/${tab.id}/modules/${module.id}`}
                      className="block truncate text-[14px] font-medium leading-[21px] text-text-primary"
                    >
                      {module.name}
                    </Link>
                    <span className="block truncate text-[13px] leading-[19px] text-text-muted">
                      {module.description}
                    </span>
                  </div>

                  <div className="flex items-center px-4">
                    <StatusLabel status={moduleStatus(module.id)} />
                  </div>

                  <div className="flex items-center gap-3 px-4">
                    <ProgressBar percent={moduleProgressValue.percent} className="w-12" />
                    <span className="font-mono text-[12px] leading-4 text-text-secondary">
                      {moduleProgressValue.done}/{moduleProgressValue.total}
                    </span>
                  </div>

                  <div className="px-4">
                    <span
                      className={`block font-mono text-[12px] leading-4 ${
                        moduleOverdue > 0 ? "text-destructive-text" : "text-text-secondary"
                      }`}
                    >
                      {formatDate(module.dueDate)}
                    </span>
                    {moduleOverdue > 0 && (
                      <span className="block text-[12px] font-medium leading-4 text-destructive-text">
                        {moduleOverdue} overdue
                      </span>
                    )}
                  </div>

                  <div className="px-4 font-mono text-[12px] leading-4 text-text-secondary">
                    {module.subModules.length} sub modules
                  </div>

                  <div className="px-4 font-mono text-[12px] leading-4 text-text-muted">
                    {module.updated}
                  </div>

                  <div className="flex items-center justify-center">
                    <button
                      type="button"
                      aria-label={`Actions for ${module.name}`}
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
