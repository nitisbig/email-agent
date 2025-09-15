"use client";

import { useState } from "react";
import Header from "../components/Header";
import EmptyState from "../components/EmptyState";
import WorkflowStatus from "../components/WorkflowStatus";
import CommandInput from "../components/CommandInput";
import type { AgentStep, User } from "../types";
import { connectGoogle, submitCommand, pollForCompletion } from "../lib/api";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [steps, setSteps] = useState<AgentStep[] | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleConnect() {
    const u = await connectGoogle();
    setUser(u);
  }

  async function handleSubmit(command: string) {
    try {
      setBusy(true);
      const s = await submitCommand(command);
      setSteps(s);
      // Simulate backend updates; swap with SSE/polling in real integration
      const done = await pollForCompletion(s);
      setSteps(done);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Header user={user} onConnect={handleConnect} />
      <main className="mx-auto max-w-5xl px-4 pt-10 pb-28">
        {!user ? (
          <EmptyState />
        ) : steps ? (
          <WorkflowStatus steps={steps} />
        ) : (
          <EmptyState title="You are connected!" subtitle="Type a command to begin your workflow." />
        )}
      </main>
      <CommandInput onSubmit={handleSubmit} disabled={!user || busy} />
      <footer className="fixed bottom-2 left-0 right-0 text-center text-xs text-slate-500 dark:text-slate-400 pointer-events-none">\n        © 2024 Email Agent. All rights reserved.\n      </footer>
    </div>
  );
}


