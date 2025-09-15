export type Step = {
  title: string;
  status: "completed" | "in_progress" | "pending";
  subtitle?: string;
};

function StepIcon({ status }: { status: Step["status"] }) {
  if (status === "completed") {
    return (
      <span className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white">
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
          <path d="M9 16.2l-3.5-3.6L4 14l5 5 11-11-1.5-1.5z"/>
        </svg>
      </span>
    );
  }
  if (status === "in_progress") {
    return (
      <span className="w-6 h-6 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
    );
  }
  return (
    <span className="w-6 h-6 rounded-full bg-slate-300 text-slate-600 dark:bg-slate-600 dark:text-slate-200 flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M6 2h12v2H6zM11 6h2v8h-2zM11 16h2v2h-2z"/>
      </svg>
    </span>
  );
}

export default function WorkflowStatus({ steps }: { steps: Step[] }) {
  return (
    <div className="mx-auto max-w-2xl w-full bg-white dark:bg-slate-800 rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.05),0_6px_24px_rgba(0,0,0,0.06)] p-10">
      <h2 className="text-center text-xl font-semibold text-slate-800 dark:text-slate-100 mb-6">Workflow Status</h2>
      <div className="relative">
        <div className="absolute left-3 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700" />
        <ul className="space-y-5">
          {steps.map((step, idx) => (
            <li key={idx} className="relative pl-10">
              <div className="absolute left-0 top-0">
                <StepIcon status={step.status} />
              </div>
              <div>
                <div className="text-slate-800 dark:text-slate-100 font-medium">{step.title}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{step.subtitle ??
                  (step.status === "completed"
                    ? "Completed"
                    : step.status === "in_progress"
                    ? "In Progress"
                    : "Pending")}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

