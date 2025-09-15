"use client";

import { useState } from "react";

export default function CommandInput({
  placeholder = "Type your email command... For example: 'Draft a thank you email to john.doe@example.com for the interview last week'",
  onSubmit,
  disabled = false,
}: {
  placeholder?: string;
  onSubmit?: (text: string) => void | Promise<void>;
  disabled?: boolean;
}) {
  const [text, setText] = useState("");

  return (
    <div className="fixed bottom-6 left-0 right-0">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!text.trim()) return;
          await onSubmit?.(text.trim());
          setText("");
        }}
        className="mx-auto max-w-3xl flex items-center gap-2 bg-white border border-slate-200 dark:bg-slate-800 dark:border-slate-700 rounded-xl px-4 py-3 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          className="flex-1 outline-none text-slate-700 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={disabled}
          className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50"
          title="Send"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
            <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
          </svg>
        </button>
      </form>
    </div>
  );
}

