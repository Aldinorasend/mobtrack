import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { Breadcrumb, type Crumb } from "@/components/ui/page-header";

export function TopBar({
  crumbs,
  action,
}: {
  crumbs: Crumb[];
  action?: { label: string; href: string };
}) {
  return (
    <header className="sticky top-0 z-20 h-12 shrink-0 border-b border-border-subtle bg-surface-base">
      <div className="flex h-full items-center px-6">
        <div className="min-w-0 max-w-[calc(50vw-400px)]">
          <Breadcrumb crumbs={crumbs} className="truncate" />
        </div>

        <form
          action="/search"
          className="fixed left-1/2 top-2 hidden w-[240px] -translate-x-1/2 lg:block"
        >
          <label htmlFor="global-search" className="sr-only">
            Search
          </label>
          <div className="relative h-8 w-full rounded-md border border-border-strong bg-surface-sunken">
            <Search
              size={16}
              strokeWidth={1.75}
              aria-hidden
              className="pointer-events-none absolute left-2 top-2 text-text-muted"
            />
            <input
              id="global-search"
              type="search"
              name="q"
              placeholder="Search..."
              className="h-full w-full bg-transparent pl-7 pr-9 text-[13px] leading-[19px] text-text-primary placeholder:text-text-muted focus:outline-none"
            />
            <kbd className="pointer-events-none absolute right-2 top-2 flex h-4 min-w-4 items-center justify-center rounded border border-border-strong bg-surface-raised px-0.5 font-mono text-[11px] leading-[14px] text-text-muted">
              /
            </kbd>
          </div>
        </form>

        <div className="ml-auto flex items-center gap-2">
          {action && (
            <Link
              href={action.href}
              className="flex h-8 items-center gap-1 rounded-md bg-accent-default px-3 text-[13px] leading-[19px] text-white hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <Plus size={16} strokeWidth={1.75} aria-hidden />
              {action.label}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
