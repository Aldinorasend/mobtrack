/**
 * Verbatim demo dataset from `docs/prd/08-design-system.md`.
 * Today in the design is 31 Jan 2026. Phase B fixtures only, no Supabase.
 */

export type Status =
  | "backlog"
  | "todo"
  | "in_progress"
  | "review"
  | "blocked"
  | "done";

export interface Tab {
  id: string;
  name: string;
  description: string;
  modules: string[];
}

export interface Module {
  id: string;
  tabId: string;
  name: string;
  description: string;
  startDate: string;
  dueDate: string;
  updated: string;
  subModules: string[];
}

export interface SubModule {
  id: string;
  moduleId: string;
  name: string;
  description: string;
  startDate: string;
  dueDate: string;
}

export interface Task {
  id: string;
  subModuleId: string;
  title: string;
  status: Status;
  dueDate: string;
  completedAt?: string;
  position: number;
}

export interface Attachment {
  id: string;
  taskId: string;
  name: string;
  kind: "image" | "file";
  meta: string;
  size: string;
}

export interface LogEntry {
  id: string;
  taskId: string;
  type: LogType;
  body: string;
  createdAt: string;
}

export type LogType = "obstacle" | "challenge" | "knowledge" | "notes";

export const TODAY_DATE = "2026-01-31";

export const TAB: Tab = {
  id: "mobile-app",
  name: "Mobile App",
  description: "Core iOS and Android client delivery",
  modules: ["feature-dev", "bug-fixes", "refactoring", "release", "learning"],
};

export const MODULES: Module[] = [
  {
    id: "feature-dev",
    tabId: "mobile-app",
    name: "Feature Development",
    description: "Auth rotation, OTP deep links, offline queue",
    startDate: "2026-01-19",
    dueDate: "2026-02-06",
    updated: "30 Jan 2026",
    subModules: ["discovery", "implementation", "qa"],
  },
  {
    id: "bug-fixes",
    tabId: "mobile-app",
    name: "Bug Fixes",
    description: "Cold start crash and notification routing",
    startDate: "2026-01-26",
    dueDate: "2026-02-02",
    updated: "29 Jan 2026",
    subModules: ["triage", "fix", "regression"],
  },
  {
    id: "refactoring",
    tabId: "mobile-app",
    name: "Refactoring",
    description: "Repository layer cleanup and DI modules",
    startDate: "2026-02-02",
    dueDate: "2026-02-13",
    updated: "25 Jan 2026",
    subModules: ["plan", "execute", "verify"],
  },
  {
    id: "release",
    tabId: "mobile-app",
    name: "Release",
    description: "Play Store and App Store submission prep",
    startDate: "2026-02-09",
    dueDate: "2026-02-16",
    updated: "24 Jan 2026",
    subModules: ["prep", "build", "store-submission"],
  },
  {
    id: "learning",
    tabId: "mobile-app",
    name: "Learning",
    description: "WorkManager spikes and Android 14 changes",
    startDate: "2026-01-19",
    dueDate: "2026-02-16",
    updated: "28 Jan 2026",
    subModules: ["research", "spike", "notes"],
  },
];

export const SUB_MODULES: SubModule[] = [
  {
    id: "discovery",
    moduleId: "feature-dev",
    name: "Discovery",
    description: "Requirements, biometric audit, and sync retry spec",
    startDate: "2026-01-19",
    dueDate: "2026-01-23",
  },
  {
    id: "implementation",
    moduleId: "feature-dev",
    name: "Implementation",
    description: "Core client implementation and deep link fixes",
    startDate: "2026-01-26",
    dueDate: "2026-02-04",
  },
  {
    id: "qa",
    moduleId: "feature-dev",
    name: "QA",
    description: "Device regression matrix on Android 13 and 14",
    startDate: "2026-02-02",
    dueDate: "2026-02-06",
  },
  {
    id: "triage",
    moduleId: "bug-fixes",
    name: "Triage",
    description: "Reproduce and scope the cold start crash",
    startDate: "2026-01-26",
    dueDate: "2026-01-27",
  },
  {
    id: "fix",
    moduleId: "bug-fixes",
    name: "Fix",
    description: "Ship the notification routing fix",
    startDate: "2026-01-28",
    dueDate: "2026-01-31",
  },
  {
    id: "regression",
    moduleId: "bug-fixes",
    name: "Regression",
    description: "Re-test push notification flows",
    startDate: "2026-02-01",
    dueDate: "2026-02-02",
  },
  {
    id: "plan",
    moduleId: "refactoring",
    name: "Plan",
    description: "Map auth module dependencies",
    startDate: "2026-02-02",
    dueDate: "2026-02-04",
  },
  {
    id: "execute",
    moduleId: "refactoring",
    name: "Execute",
    description: "Extract network layer",
    startDate: "2026-02-05",
    dueDate: "2026-02-09",
  },
  {
    id: "verify",
    moduleId: "refactoring",
    name: "Verify",
    description: "Run smoke tests after refactor",
    startDate: "2026-02-10",
    dueDate: "2026-02-12",
  },
  {
    id: "prep",
    moduleId: "release",
    name: "Prep",
    description: "Play Store 3.2.0 release notes",
    startDate: "2026-02-09",
    dueDate: "2026-02-10",
  },
  {
    id: "build",
    moduleId: "release",
    name: "Build",
    description: "Cut release build 3.2.0",
    startDate: "2026-02-11",
    dueDate: "2026-02-12",
  },
  {
    id: "store-submission",
    moduleId: "release",
    name: "Store Submission",
    description: "Submit to Play Store review",
    startDate: "2026-02-13",
    dueDate: "2026-02-14",
  },
  {
    id: "research",
    moduleId: "learning",
    name: "Research",
    description: "Android 14 foreground service changes",
    startDate: "2026-01-19",
    dueDate: "2026-01-20",
  },
  {
    id: "spike",
    moduleId: "learning",
    name: "Spike",
    description: "WorkManager background sync experiment",
    startDate: "2026-02-03",
    dueDate: "2026-02-06",
  },
  {
    id: "notes",
    moduleId: "learning",
    name: "Notes",
    description: "Write notes on token rotation",
    startDate: "2026-02-07",
    dueDate: "2026-02-08",
  },
];

export const TASKS: Task[] = [
  {
    id: "define-sync-retry",
    subModuleId: "discovery",
    title: "Define sync retry strategy",
    status: "done",
    dueDate: "2026-01-21",
    completedAt: "21 Jan 2026, 14:20",
    position: 1,
  },
  {
    id: "audit-biometric-login",
    subModuleId: "discovery",
    title: "Audit biometric login requirements",
    status: "done",
    dueDate: "2026-01-23",
    completedAt: "23 Jan 2026, 10:05",
    position: 2,
  },
  {
    id: "refresh-token-rotation",
    subModuleId: "implementation",
    title: "Migrate auth to refresh token rotation",
    status: "in_progress",
    dueDate: "2026-01-30",
    position: 1,
  },
  {
    id: "fix-otp-deep-link",
    subModuleId: "implementation",
    title: "Fix OTP deep link on Android 14",
    status: "blocked",
    dueDate: "2026-01-28",
    position: 2,
  },
  {
    id: "offline-queue",
    subModuleId: "implementation",
    title: "Add offline queue for workout logs",
    status: "todo",
    dueDate: "2026-02-04",
    position: 3,
  },
  {
    id: "android-regression",
    subModuleId: "qa",
    title: "Regression on Android 13 and 14",
    status: "todo",
    dueDate: "2026-02-05",
    position: 1,
  },
  {
    id: "investigate-cold-start-crash",
    subModuleId: "triage",
    title: "Investigate cold start crash",
    status: "review",
    dueDate: "2026-01-29",
    position: 1,
  },
  {
    id: "fix-notification-crash",
    subModuleId: "fix",
    title: "Fix crash when a notification opens the app",
    status: "in_progress",
    dueDate: "2026-01-31",
    position: 1,
  },
  {
    id: "retest-push-notifications",
    subModuleId: "regression",
    title: "Re-test push notification flows",
    status: "backlog",
    dueDate: "2026-02-02",
    position: 1,
  },
  {
    id: "map-auth-dependencies",
    subModuleId: "plan",
    title: "Map auth module dependencies",
    status: "todo",
    dueDate: "2026-02-04",
    position: 1,
  },
  {
    id: "extract-network-layer",
    subModuleId: "execute",
    title: "Extract network layer",
    status: "backlog",
    dueDate: "2026-02-09",
    position: 1,
  },
  {
    id: "smoke-tests-refactor",
    subModuleId: "verify",
    title: "Run smoke tests after refactor",
    status: "backlog",
    dueDate: "2026-02-12",
    position: 1,
  },
  {
    id: "release-notes-320",
    subModuleId: "prep",
    title: "Prepare Play Store 3.2.0 release notes",
    status: "todo",
    dueDate: "2026-02-10",
    position: 1,
  },
  {
    id: "cut-release-build",
    subModuleId: "build",
    title: "Cut release build 3.2.0",
    status: "backlog",
    dueDate: "2026-02-12",
    position: 1,
  },
  {
    id: "submit-play-store",
    subModuleId: "store-submission",
    title: "Submit to Play Store review",
    status: "backlog",
    dueDate: "2026-02-14",
    position: 1,
  },
  {
    id: "read-android14-service",
    subModuleId: "research",
    title: "Read Android 14 foreground service changes",
    status: "done",
    dueDate: "2026-01-22",
    completedAt: "22 Jan 2026, 09:40",
    position: 1,
  },
  {
    id: "workmanager-spike",
    subModuleId: "spike",
    title: "Spike WorkManager for background sync",
    status: "in_progress",
    dueDate: "2026-02-06",
    position: 1,
  },
  {
    id: "token-rotation-notes",
    subModuleId: "notes",
    title: "Write notes on token rotation",
    status: "todo",
    dueDate: "2026-02-08",
    position: 1,
  },
];

export const LOGS: LogEntry[] = [
  {
    id: "log-otp-obstacle",
    taskId: "fix-otp-deep-link",
    type: "obstacle",
    body: "Samsung Internet drops the intent when the app is cold started. Reproduced on One UI 6.1.",
    createdAt: "29 Jan 2026, 11:12",
  },
  {
    id: "log-otp-challenge",
    taskId: "fix-otp-deep-link",
    type: "challenge",
    body: "OTP arrives as a universal link, but the custom scheme handler wins on Android 14.",
    createdAt: "29 Jan 2026, 15:40",
  },
  {
    id: "log-otp-knowledge",
    taskId: "fix-otp-deep-link",
    type: "knowledge",
    body: "Android 14 requires verified App Links to skip the disambiguation dialog. `autoVerify` was missing from the manifest.",
    createdAt: "30 Jan 2026, 09:20",
  },
  {
    id: "log-otp-notes",
    taskId: "fix-otp-deep-link",
    type: "notes",
    body: "Test on a clean install before marking Done. Check both Chrome and Samsung Internet.",
    createdAt: "30 Jan 2026, 09:25",
  },
];

export const ATTACHMENTS: Attachment[] = [
  {
    id: "att-samsung",
    taskId: "fix-otp-deep-link",
    name: "samsung-intent-trace.png",
    kind: "image",
    meta: "PNG · 1.2 MB",
    size: "1.2 MB",
  },
  {
    id: "att-logcat",
    taskId: "fix-otp-deep-link",
    name: "logcat-otp.txt",
    kind: "file",
    meta: "TXT · 84 KB",
    size: "84 KB",
  },
];

export const TASK_DESCRIPTION =
  "Verify Android App Links behavior on Samsung One UI 6.1 and Pixel Android 14 devices when receiving OTP magic links from email clients.";

/* -- Derived values. Mirrors `rollup_status` in docs/prd/02-data-model.md. -- */

export function rollupStatus(statuses: Status[]): Status {
  if (statuses.length === 0) return "backlog";
  if (statuses.includes("blocked")) return "blocked";
  if (statuses.includes("review")) return "review";
  if (statuses.every((status) => status === "done")) return "done";
  if (statuses.some((status) => status === "in_progress" || status === "done"))
    return "in_progress";
  if (statuses.some((status) => status === "todo")) return "todo";
  return "backlog";
}

export function tasksOfSubModule(subModuleId: string): Task[] {
  return TASKS.filter((task) => task.subModuleId === subModuleId);
}

export function subModulesOfModule(moduleId: string): SubModule[] {
  return SUB_MODULES.filter((subModule) => subModule.moduleId === moduleId);
}

export function modulesOfTab(): Module[] {
  return MODULES.filter((module) => module.tabId === TAB.id);
}

export function subModuleStatus(subModuleId: string): Status {
  return rollupStatus(tasksOfSubModule(subModuleId).map((task) => task.status));
}

export function moduleStatus(moduleId: string): Status {
  return rollupStatus(
    subModulesOfModule(moduleId).map((subModule) => subModuleStatus(subModule.id)),
  );
}

export function tabStatus(): Status {
  return rollupStatus(modulesOfTab().map((module) => moduleStatus(module.id)));
}

export function subModuleProgress(subModuleId: string) {
  const tasks = tasksOfSubModule(subModuleId);
  const done = tasks.filter((task) => task.status === "done").length;
  const total = tasks.length;
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}

export function moduleProgress(moduleId: string) {
  const done = subModulesOfModule(moduleId).reduce(
    (sum, subModule) => sum + subModuleProgress(subModule.id).done,
    0,
  );
  const total = subModulesOfModule(moduleId).reduce(
    (sum, subModule) => sum + subModuleProgress(subModule.id).total,
    0,
  );
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}

export function tabProgress() {
  const done = modulesOfTab().reduce(
    (sum, module) => sum + moduleProgress(module.id).done,
    0,
  );
  const total = modulesOfTab().reduce(
    (sum, module) => sum + moduleProgress(module.id).total,
    0,
  );
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}

export function isOverdue(task: Task): boolean {
  return task.status !== "done" && task.dueDate < TODAY_DATE;
}

export function overdueCount(moduleId: string): number {
  return subModulesOfModule(moduleId)
    .flatMap((subModule) => tasksOfSubModule(subModule.id))
    .filter(isOverdue).length;
}

export function subModuleOverdueCount(subModuleId: string): number {
  return tasksOfSubModule(subModuleId).filter(isOverdue).length;
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatShortDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

export function daysBetween(from: string, to: string): number {
  const start = Date.parse(`${from}T00:00:00Z`);
  const end = Date.parse(`${to}T00:00:00Z`);
  return Math.round((end - start) / 86_400_000);
}

/** Deadline text per `03-ui-screens.md`: `Due today`, `Due in N days`, `N days overdue`. */
export function deadlineText(task: Task): string {
  if (task.status === "done") return "Done";
  const days = daysBetween(TODAY_DATE, task.dueDate);
  if (days === 0) return "Due today";
  if (days > 0) return `Due in ${days} ${days === 1 ? "day" : "days"}`;
  const late = Math.abs(days);
  return `${late} ${late === 1 ? "day" : "days"} overdue`;
}

export function getTask(id: string): Task | undefined {
  return TASKS.find((task) => task.id === id);
}

export function getSubModule(id: string): SubModule | undefined {
  return SUB_MODULES.find((subModule) => subModule.id === id);
}

export function getModule(id: string): Module | undefined {
  return MODULES.find((module) => module.id === id);
}

/** `Mobile App / Feature Development / Implementation` */
export function taskPath(task: Task): string {
  const subModule = getSubModule(task.subModuleId);
  const parentModule = subModule ? getModule(subModule.moduleId) : undefined;
  return [TAB.name, parentModule?.name, subModule?.name].filter(Boolean).join(" / ");
}

export function logsOfTask(taskId: string): LogEntry[] {
  return LOGS.filter((log) => log.taskId === taskId);
}

export function attachmentsOfTask(taskId: string): Attachment[] {
  return ATTACHMENTS.filter((attachment) => attachment.taskId === taskId);
}

/** Current week window, week starts Monday: 26 Jan - 1 Feb 2026. */
export const WEEK_START = "2026-01-26";
export const WEEK_END = "2026-02-01";

export function overdueTasks(): Task[] {
  return TASKS.filter(isOverdue);
}

export function blockedTasks(): Task[] {
  return TASKS.filter((task) => task.status === "blocked" && !isOverdue(task));
}

export function dueThisWeekTasks(): Task[] {
  return TASKS.filter(
    (task) =>
      task.status !== "done" &&
      task.dueDate >= WEEK_START &&
      task.dueDate <= WEEK_END &&
      !isOverdue(task),
  );
}

export function inProgressTasks(): Task[] {
  return TASKS.filter(
    (task) => task.status === "in_progress" || task.status === "review",
  );
}

export function finishedTasks(): Task[] {
  return TASKS.filter((task) => task.status === "done");
}

export const METRICS = {
  active: TASKS.filter((task) => task.status !== "done").length,
  overdue: TASKS.filter(isOverdue).length,
  dueThisWeek: TASKS.filter(
    (task) =>
      task.status !== "done" &&
      task.dueDate >= WEEK_START &&
      task.dueDate <= WEEK_END,
  ).length,
  doneThisWeek: TASKS.filter((task) => task.status === "done").length,
};

/** All deadline nodes in one list for the calendar. */
export function deadlineEntries() {
  const entries = [
    ...MODULES.map((module) => ({
      id: module.id,
      level: "M" as const,
      title: module.name,
      date: module.dueDate,
      status: moduleStatus(module.id),
      href: `/tabs/${TAB.id}/modules/${module.id}`,
    })),
    ...SUB_MODULES.map((subModule) => ({
      id: subModule.id,
      level: "S" as const,
      title: subModule.name,
      date: subModule.dueDate,
      status: subModuleStatus(subModule.id),
      href: `/tabs/${TAB.id}/modules/${subModule.moduleId}/sub-modules/${subModule.id}`,
    })),
    ...TASKS.map((task) => ({
      id: task.id,
      level: "T" as const,
      title: task.title,
      date: task.dueDate,
      status: task.status,
      href: `/tasks/${task.id}`,
    })),
  ];
  return entries.filter((entry) => !(entry.level === "T" && entry.status === "done"));
}
