import { NODE_STATUSES, type NodeStatus } from "../constants";

export { NodeStatus };

export function isValidStatus(status: string): status is NodeStatus {
  return NODE_STATUSES.includes(status as NodeStatus);
}

export function statusBgClass(status: NodeStatus): string {
  const map: Record<NodeStatus, string> = {
    backlog: "bg-status-backlog-bg",
    todo: "bg-status-todo-bg",
    in_progress: "bg-status-in-progress-bg",
    review: "bg-status-review-bg",
    blocked: "bg-status-blocked-bg",
    done: "bg-status-done-bg",
  };
  return map[status];
}

export function statusFgClass(status: NodeStatus): string {
  const map: Record<NodeStatus, string> = {
    backlog: "text-status-backlog-fg",
    todo: "text-status-todo-fg",
    in_progress: "text-status-in-progress-fg",
    review: "text-status-review-fg",
    blocked: "text-status-blocked-fg",
    done: "text-status-done-fg",
  };
  return map[status];
}

export function statusProgress(status: NodeStatus): number {
  const progressMap: Record<NodeStatus, number> = {
    backlog: 0,
    todo: 10,
    in_progress: 30,
    review: 60,
    blocked: 5,
    done: 100,
  };
  return progressMap[status];
}