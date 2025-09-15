export default function EmptyState({
  title = "Ready to start your email workflow?",
  subtitle = "Type a command below to begin.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl w-full bg-white dark:bg-slate-800 rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.05),0_6px_24px_rgba(0,0,0,0.06)] p-10 text-center">
      <div className="mx-auto mb-4 w-10 h-10 text-slate-400">
        <svg viewBox="0 0 24 24" className="w-10 h-10 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l1.2 3.6L17 7l-3.8 1.4L12 12l-1.2-3.6L7 7l3.8-1.4L12 2z" fill="currentColor" opacity=".35"/>
          <path d="M6 12l.9 2.7L9 16l-2.4.9L6 20l-.6-3.1L3 16l2.4-1.3L6 12zM18 10l.7 2.2L21 13l-2.1.8L18 16l-.9-2.2L15 13l2.1-.8L18 10z" fill="currentColor" opacity=".25"/>
        </svg>
      </div>
      <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">{title}</h2>
      <p className="mt-1 text-slate-500 dark:text-slate-400">{subtitle}</p>
    </div>
  );
}

