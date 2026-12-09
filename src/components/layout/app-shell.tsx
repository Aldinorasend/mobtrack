import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/topbar";
import type { Crumb } from "@/components/ui/page-header";
import { cn } from "@/lib/utils/cn";

export function AppShell({
  crumbs,
  action,
  fullWidth = false,
  children,
}: {
  crumbs: Crumb[];
  action?: { label: string; href: string };
  fullWidth?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-surface-base">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent-default focus:px-3 focus:py-2 focus:text-[13px] focus:text-white"
      >
        Skip to main content
      </a>

      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar crumbs={crumbs} action={action} />
        <main
          id="main"
          className={cn("w-full", fullWidth ? "p-6" : "mx-auto max-w-[1200px] p-6")}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
