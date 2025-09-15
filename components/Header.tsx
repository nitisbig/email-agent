"use client";

import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

type User = { name: string; avatarUrl?: string } | null;

export default function Header({
  user,
  onConnect,
  appName = "Email Agent",
}: {
  user: User;
  onConnect?: () => void;
  appName?: string;
}) {
  return (
    <header className="w-full border-b border-black/5 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-white/10 dark:bg-slate-900/70 sticky top-0 z-10">
      <div className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-800 dark:text-slate-100 font-medium">
          <Logo className="w-5 h-5" />
          <span>{appName}</span>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          {!user ? (
            <button
              onClick={onConnect}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 text-white px-3 py-2 text-sm font-semibold shadow-sm hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4">
                <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C33.731 31.912 29.267 35 24 35c-7.18 0-13-5.82-13-13s5.82-13 13-13c3.183 0 6.084 1.168 8.333 3.083l5.657-5.657C34.676 3.053 29.566 1 24 1 10.745 1 0 11.745 0 25s10.745 24 24 24 24-10.745 24-24c0-1.627-.17-3.214-.389-4.917z"/>
                <path fill="#FF3D00" d="M6.306 14.691l6.571 4.815C14.371 16.12 18.835 13 24 13c3.183 0 6.084 1.168 8.333 3.083l5.657-5.657C34.676 3.053 29.566 1 24 1 15.317 1 7.803 5.675 3.694 12.309z"/>
                <path fill="#4CAF50" d="M24 49c5.17 0 9.86-1.98 13.4-5.2l-6.2-5.2C29.02 40.52 26.64 41.5 24 41.5c-5.235 0-9.677-3.362-11.292-8.028l-6.57 5.06C9.174 45.607 16.02 49 24 49z"/>
                <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-1.535 4.6-6.006 7.917-11.303 7.917v8c9.941 0 18-8.059 18-18 0-1.627-.17-3.214-.389-4.917z"/>
              </svg>
              Connect Google Account
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-700 dark:text-slate-200">{user.name}</span>
              <div className="w-8 h-8 rounded-full bg-orange-200 flex items-center justify-center text-white">
                <svg viewBox="0 0 24 24" className="w-5 h-5">
                  <path fill="currentColor" d="M12 12c2.209 0 4-1.791 4-4s-1.791-4-4-4-4 1.791-4 4 1.791 4 4 4zm0 2c-3.314 0-6 2.239-6 5v1h12v-1c0-2.761-2.686-5-6-5z"/>
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
