"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="h-10 w-10 rounded-lg border border-border"
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="flex items-center gap-1 rounded-lg border border-border bg-surface p-1">
      <button
        onClick={() => setTheme("light")}
        aria-label="Switch to light mode"
        aria-pressed={theme === "light"}
        className={`rounded-md p-2 ${
          theme === "light"
            ? "bg-primary text-white"
            : "text-secondary hover:bg-background"
        }`}
      >
        ☀
      </button>

      <button
        onClick={() => setTheme("dark")}
        aria-label="Switch to dark mode"
        aria-pressed={theme === "dark"}
        className={`rounded-md p-2 ${
          theme === "dark"
            ? "bg-primary text-white"
            : "text-secondary hover:bg-background"
        }`}
      >
        ☾
      </button>

      <button
        onClick={() => setTheme("system")}
        aria-label="Use system theme"
        aria-pressed={theme === "system"}
        className={`rounded-md p-2 ${
          theme === "system"
            ? "bg-primary text-white"
            : "text-secondary hover:bg-background"
        }`}
      >
        ▣
      </button>
    </div>
  );
}