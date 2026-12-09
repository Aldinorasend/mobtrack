import { cn } from "@/lib/utils/cn";

export function ProgressBar({
  percent,
  className,
  tone = "accent",
}: {
  percent: number;
  className?: string;
  tone?: "accent" | "done";
}) {
  const clamped = Math.min(100, Math.max(0, percent));
  return (
    <div
      aria-hidden
      className={cn(
        "h-1.5 overflow-hidden rounded-full border border-border-subtle bg-surface-sunken",
        className,
      )}
    >
      <div
        className={cn(
          "h-full rounded-full",
          tone === "done" ? "bg-status-done-fg" : "bg-accent-default",
        )}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

/** Bar plus `done/total` and percent, per the progress rule in the PRD. */
export function ProgressMeta({
  done,
  total,
  className,
  barClassName,
}: {
  done: number;
  total: number;
  className?: string;
  barClassName?: string;
}) {
  if (total === 0) {
    return (
      <span className={cn("text-[12px] leading-4 text-text-muted", className)}>
        No tasks yet
      </span>
    );
  }

  const percent = Math.round((done / total) * 100);

  return (
    <span className={cn("flex items-center gap-3", className)}>
      <ProgressBar percent={percent} className={cn("w-[72px]", barClassName)} />
      <span className="font-mono text-[12px] leading-4 text-text-secondary">
        {done}/{total} tasks ({percent}%)
      </span>
    </span>
  );
}
