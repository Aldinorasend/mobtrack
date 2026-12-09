"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  Layers,
  PanelLeft,
  Search,
  Settings,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import {
  TAB,
  moduleStatus,
  modulesOfTab,
  tabProgress,
} from "@/lib/fixtures/mobtrack";
import { StatusDot } from "@/components/ui/status";

const NAV = [
  { href: "/", label: "Today", icon: Sun, exact: true },
  { href: "/tabs", label: "Tabs", icon: Layers, exact: false },
  { href: "/calendar", label: "Calendar", icon: Calendar, exact: true },
  { href: "/search", label: "Search", icon: Search, exact: true },
];

function isActive(pathname: string, href: string, exact: boolean) {
  return exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

const navItem =
  "flex h-[35px] items-center gap-3 px-3 text-[13px] leading-[19px] text-text-secondary hover:bg-surface-sunken";
const navItemActive =
  "border-l-2 border-accent-default bg-accent-subtle pl-[10px] text-text-primary";

export function Sidebar() {
  const pathname = usePathname();
  const modules = modulesOfTab();
  const progress = tabProgress();

  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-border-subtle bg-surface-raised">
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-border-subtle pl-4 pr-[15px]">
        <Link
          href="/"
          className="text-[16px] font-semibold leading-[22px] tracking-[-0.1px] text-text-primary"
        >
          MobTrack
        </Link>
        <button
          type="button"
          aria-label="Collapse sidebar"
          className="flex size-8 items-center justify-center rounded-md text-text-muted hover:bg-surface-sunken"
        >
          <PanelLeft size={16} strokeWidth={1.75} aria-hidden />
        </button>
      </div>

      <nav aria-label="Primary" className="shrink-0 px-2 py-3">
        <ul className="flex flex-col gap-1">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href, item.exact);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(navItem, active && navItemActive)}
                >
                  <Icon size={16} strokeWidth={1.75} aria-hidden className="shrink-0" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="min-h-0 flex-1 overflow-y-auto border-t border-border-subtle px-2 pb-4 pt-[13px]">
        <Link
          href="/tabs"
          className="flex h-8 items-center px-3 text-[12px] font-medium leading-4 text-text-muted hover:text-text-secondary"
        >
          Tabs
        </Link>

        <div className="mt-1 flex flex-col gap-1">
          <Link
            href={`/tabs/${TAB.id}`}
            className="flex h-[35px] items-center gap-2 px-3"
          >
            <StatusDot status={moduleStatus(modules[0].id)} />
            <span className="min-w-0 flex-1 truncate text-[13px] leading-[19px] text-text-primary">
              {TAB.name}
            </span>
            <span className="font-mono text-[12px] leading-4 text-text-muted">
              {progress.total}
            </span>
          </Link>

          <ul className="ml-[30px] flex flex-col">
            {modules.map((module) => {
              const active = pathname.includes(`/modules/${module.id}`);
              return (
                <li key={module.id}>
                  <Link
                    href={`/tabs/${TAB.id}/modules/${module.id}`}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-[27px] items-center border-l border-border-subtle px-2 text-[13px] leading-[19px] text-text-secondary hover:text-text-primary",
                      active &&
                        "h-8 border-l-0 border-accent-default bg-accent-subtle pl-2 text-text-primary",
                    )}
                  >
                    {module.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="shrink-0 border-t border-border-subtle px-2 py-[9px]">
        <Link
          href="/settings"
          aria-current={pathname === "/settings" ? "page" : undefined}
          className={cn(navItem, pathname === "/settings" && navItemActive)}
        >
          <Settings size={16} strokeWidth={1.75} aria-hidden className="shrink-0" />
          Settings
        </Link>
      </div>
    </aside>
  );
}
