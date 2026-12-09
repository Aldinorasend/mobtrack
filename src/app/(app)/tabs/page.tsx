import Link from "next/link";
import { GripVertical, MoreHorizontal, Plus } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { ProgressBar } from "@/components/ui/progress";
import { StatusLabel } from "@/components/ui/status";
import {
  TAB,
  moduleStatus,
  modulesOfTab,
  overdueCount,
  tabProgress,
} from "@/lib/fixtures/mobtrack";

const COLUMNS = "368.95px 130.19px 286.59px 130.86px 130.86px 86.55px";
const HEAD = ["Name", "Status", "Progress", "Modules", "Overdue", ""];

export default function TabsPage() {
  const modules = modulesOfTab();
  const progress = tabProgress();
  const overdue = modules.reduce((sum, module) => sum + overdueCount(module.id), 0);
  const status = moduleStatus(modules[0].id);

  return (
    <AppShell
      crumbs={[{ label: "Today", href: "/" }, { label: "Tabs", href: "/tabs" }]}
      action={{ label: "New tab", href: "/tabs?dialog=new" }}
    >
      <div className="flex flex-col gap-6">
        <PageHeader
          crumbs={[
            { label: "Today", href: "/" },
            { label: "Tabs", href: "/tabs" },
          ]}
          title="Tabs"
          action={
            <Link
              href="/tabs?dialog=new"
              className="flex h-8 items-center gap-1 rounded-md bg-accent-default px-3 text-[13px] leading-[19px] text-white hover:bg-accent-hover"
            >
              <Plus size={16} strokeWidth={1.75} aria-hidden />
              New tab
            </Link>
          }
          meta={
            <span className="font-mono text-[12px] leading-4 text-text-secondary">
              1 tab · {progress.total} tasks
            </span>
          }
        />

        <div className="w-full overflow-x-auto rounded-md border border-border-subtle p-px">
          <div className="min-w-[1134px]">
            <div
              role="row"
              className="grid h-9 items-center border-b border-border-subtle bg-surface-sunken"
              style={{ gridTemplateColumns: COLUMNS }}
            >
              {HEAD.map((label, index) => (
                <div
                  key={`${label}-${index}`}
                  role="columnheader"
                  className={`px-4 text-[12px] font-medium leading-4 text-text-muted ${
                    index === 3 || index === 4 ? "text-right" : ""
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>

            <Link
              href={`/tabs/${TAB.id}`}
              className="grid items-center hover:bg-surface-raised"
              style={{ gridTemplateColumns: COLUMNS }}
            >
              <div className="flex items-center gap-3 pl-4 pr-4">
                <GripVertical
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden
                  className="shrink-0 text-text-muted"
                />
                <div className="min-w-0 py-2">
                  <span className="block truncate text-[14px] font-medium leading-[21px] text-text-primary">
                    {TAB.name}
                  </span>
                  <span className="block truncate text-[13px] leading-[19px] text-text-muted">
                    {TAB.description}
                  </span>
                </div>
              </div>

              <div className="flex items-center pl-4">
                <StatusLabel status={status} />
              </div>

              <div className="flex items-center gap-3 pl-4">
                <ProgressBar percent={progress.percent} className="w-24" />
                <span className="font-mono text-[12px] leading-4 text-text-secondary">
                  {progress.done}/{progress.total} ({progress.percent}%)
                </span>
              </div>

              <div className="px-4 text-right font-mono text-[12px] leading-4 text-text-secondary">
                {modules.length} modules
              </div>

              <div
                className={`px-4 text-right font-mono text-[12px] leading-4 ${
                  overdue > 0 ? "text-destructive-text" : "text-text-muted"
                }`}
              >
                {overdue} overdue
              </div>

              <div className="flex items-center justify-center">
                <span className="flex size-8 items-center justify-center rounded-md border border-border-strong bg-surface-raised text-text-secondary">
                  <MoreHorizontal size={16} strokeWidth={1.75} aria-hidden />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
