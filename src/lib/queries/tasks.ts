/* Fixture data for tasks feature.
 * Phase B uses fixtures with NEXT_PUBLIC_USE_FIXTURES=true.
 * No Supabase client import in components.
 */

export const MOCK_TASKS = [
  {
    id: "1",
    title: "Set up project scaffolding",
    description: "Initialize Next.js 15 with Tailwind CSS v4 and shadcn/ui",
    status: "done",
    dueDate: "2024-12-15",
  },
  {
    id: "2",
    title: "Implement authentication flow",
    description: "Login page with email/password, redirect guard",
    status: "in_progress",
    dueDate: "2024-12-20",
  },
  {
    id: "3",
    title: "Build tabs navigation",
    description: "Tab list with add/remove functionality",
    status: "backlog",
    dueDate: undefined,
  },
];

export const useMockTasks = () => {
  return MOCK_TASKS;
};

export const useMockTask = (id: string) => {
  return MOCK_TASKS.find((t) => t.id === id) || null;
};