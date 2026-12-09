import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumb({
  crumbs,
  className,
}: {
  crumbs: Crumb[];
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "overflow-hidden text-[13px] leading-[19px] text-text-muted",
        className,
      )}
    >
      <ol className="flex flex-nowrap items-center gap-1 whitespace-nowrap">
        {crumbs.map((crumb, index) => (
          <li
            key={`${crumb.label}-${index}`}
            className={cn("flex items-center gap-1", index < crumbs.length - 1 && "shrink-0")}
          >
            {index > 0 && <span aria-hidden>/</span>}
            {crumb.href ? (
              <Link href={crumb.href} className="hover:text-text-secondary">
                {crumb.label}
              </Link>
            ) : (
              <span className="truncate">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  crumbs,
  title,
  action,
  meta,
  note,
}: {
  crumbs: Crumb[];
  title: React.ReactNode;
  action?: React.ReactNode;
  meta?: React.ReactNode;
  note?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-2">
      <Breadcrumb crumbs={crumbs} />

      <div className="flex min-h-8 items-center justify-between gap-4">
        <h1 className="text-[24px] font-semibold leading-[30px] tracking-[-0.3px] text-text-primary">
          {title}
        </h1>
        {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
      </div>

      {meta && (
        <div className="flex flex-wrap items-center gap-3 text-[13px] leading-[19px] text-text-muted">
          {meta}
        </div>
      )}

      {note && <p className="text-[12px] leading-4 text-text-muted">{note}</p>}
    </header>
  );
}

export function MetaSeparator() {
  return (
    <span aria-hidden className="text-text-muted">
      ·
    </span>
  );
}
