import type { AgentStep, User } from "../types";

export async function connectGoogle(): Promise<User> {
  // Replace with your real auth flow; left as stub.
  // Example: window.location.href = "/api/auth/google";
  return new Promise((resolve) =>
    setTimeout(() => resolve({ name: "Alex Turner" }), 600)
  );
}

export async function submitCommand(_command: string): Promise<AgentStep[]> {
  // Replace with a POST to your backend. The return here is a single
  // snapshot of steps for simplicity; a real app could stream updates (SSE).
  const steps: AgentStep[] = [
    { id: "auth", title: "Authenticating...", status: "completed" },
    { id: "parse", title: "Parsing Input...", status: "completed" },
    { id: "draft", title: "Drafting Email...", status: "in_progress" },
    { id: "send", title: "Sent!", status: "pending" },
  ];
  return new Promise((resolve) => setTimeout(() => resolve(steps), 500));
}

export async function pollForCompletion(
  initial: AgentStep[]
): Promise<AgentStep[]> {
  // Fake progression: drafting -> completed, sent -> completed.
  return new Promise((resolve) => {
    setTimeout(() => {
      const draftDone: AgentStep[] = initial.map((s): AgentStep =>
        s.id === "draft" ? { ...s, status: "completed", subtitle: "Completed" } : s
      );
      setTimeout(() => {
        const sent: AgentStep[] = draftDone.map((s): AgentStep =>
          s.id === "send" ? { ...s, status: "completed", title: "Sent!" } : s
        );
        resolve(sent);
      }, 1200);
    }, 1400);
  });
}