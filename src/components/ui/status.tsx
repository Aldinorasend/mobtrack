import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { Status } from "@/lib/fixtures/mobtrack";

export const STATUS_LABEL: Record<Status, string> = {
  backlog: "Backlog",
  todo: "Todo",
  in_progress: "In Progress",
  review: "Review",
  blocked: "Blocked",
  done: "Done",
};

export const STATUS_DOT: Record<Status, string> = {
  backlog: "bg-status-backlog-fg",
  todo: "bg-status-todo-fg",
  in_progress: "bg-status-in-progress-fg",
  review: "bg-status-review-fg",
  blocked: "bg-status-blocked-fg",
  done: "bg-status-done-fg",
};

export const STATUS_TEXT: Record<Status, string> = {
  backlog: "text-status-backlog-fg",
  todo: "text-status-todo-fg",
  in_progress: "text-status-in-progress-fg",
  review: "text-status-review-fg",
  blocked: "text-status-blocked-fg",
  done: "text-status-done-fg",
};

export function StatusDot({
  status,
  className,
}: {
  status: Status;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn("size-2 shrink-0 rounded-full", STATUS_DOT[status], className)}
    />
  );
}

export function StatusLabel({
  status,
  className,
  dot = true,
}: {
  status: Status;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[13px] leading-[19px]",
        STATUS_TEXT[status],
        className,
      )}
    >
      {dot && <StatusDot status={status} />}
      {STATUS_LABEL[status]}
    </span>
  );
}

/** Read-only button that shows the current status, used in tables and headers. */
export function StatusButton({
  status,
  className,
  menu = true,
}: {
  status: Status;
  className?: string;
  menu?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded px-1 text-[13px] leading-[19px]",
        STATUS_TEXT[status],
        className,
      )}
    >
      <StatusDot status={status} />
      {STATUS_LABEL[status]}
      {menu && <ChevronDown size={12} strokeWidth={1.75} aria-hidden />}
    </span>
  );
}
