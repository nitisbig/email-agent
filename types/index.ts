export type User = { name: string; avatarUrl?: string };
export type AgentStep = {
  id: string;
  title: string;
  status: "completed" | "in_progress" | "pending";
  subtitle?: string;
};
