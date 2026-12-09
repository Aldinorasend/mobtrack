export const PRODUCT_NAME = "MobTrack";

export const NODE_STATUSES = [
  "backlog",
  "todo",
  "in_progress",
  "review",
  "blocked",
  "done",
] as const;

export type NodeStatus = (typeof NODE_STATUSES)[number];

export const LOG_TYPES = ["obstacle", "challenge", "knowledge", "notes"] as const;

export type LogType = (typeof LOG_TYPES)[number];

export const REVISION_TYPES = ["ui", "functional"] as const;

export type RevisionType = (typeof REVISION_TYPES)[number];