import { format, startOfWeek, endOfWeek } from "date-fns";

export function formatDate(date: Date | string, formatStr = "PP"): string {
  return format(new Date(date), formatStr);
}

export function formatRelativeDate(date: Date | string): string {
  const now = new Date();
  const target = new Date(date);
  const diffDays = Math.floor((now.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return "Today";
  }
  if (diffDays === 1) {
    return "Yesterday";
  }
  if (diffDays > 1 && diffDays < 7) {
    return `${diffDays} days ago`;
  }
  if (diffDays >= 7 && diffDays < 30) {
    const weekStart = startOfWeek(target, { weekStartsOn: 1 });
    return `Week of ${formatDate(weekStart)}`;
  }
  return formatDate(target);
}

export function getWeekRange(date: Date | string): { start: Date; end: Date } {
  const d = new Date(date);
  const start = startOfWeek(d) as unknown as Date;
  const end = endOfWeek(d) as unknown as Date;
  return { start, end };
}