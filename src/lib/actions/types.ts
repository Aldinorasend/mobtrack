export type ActionStatus = "pending" | "success" | "error";

export interface ActionMeta {
  id: string;
  timestamp: Date;
  status: ActionStatus;
}