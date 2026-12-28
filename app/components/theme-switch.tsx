"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes/dist/types";
import { FaCircleHalfStroke } from "react-icons/fa6";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}

export const ThemeSwitch: React.FC = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  if (!mounted) {
    return (
      <span
        className="inline-flex size-10 sm:size-8 items-center justify-center rounded-control text-muted"
        aria-hidden="true"
      >
        <FaCircleHalfStroke className="size-3.5" />
      </span>
    );
  }

  return (
    <button
      id="theme-toggle"
      type="button"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
      onClick={toggleTheme}
      className="inline-flex size-10 sm:size-8 items-center justify-center rounded-control border border-transparent text-muted transition-[color,background-color,border-color,transform] duration-150 ease-out hover:border-line hover:bg-surface-2 hover:text-ink active:scale-[0.95]"
    >
      <FaCircleHalfStroke
        className={`size-3.5 transition-transform duration-200 ease-out ${
          isDark ? "rotate-180" : "rotate-0"
        }`}
        aria-hidden="true"
      />
    </button>
  );
};
