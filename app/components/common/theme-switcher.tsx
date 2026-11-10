"use client";

import { type themeType } from "@/app/constants/theme";
import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export type ThemeSwitcherProps = {
  onChange?: (theme: themeType) => void;
  className?: string;
};

/**
 * One click flips light <-> dark. Until the user clicks, the site follows the
 * system setting (defaultTheme="system" in provider.tsx).
 */
export const ThemeSwitcher = ({ onChange, className }: ThemeSwitcherProps) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => {
        const next = isDark ? "light" : "dark";
        setTheme(next);
        onChange?.(next);
      }}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "relative inline-flex size-9 items-center justify-center overflow-hidden rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link",
        !mounted && "invisible",
        className
      )}
    >
      <Sun
        aria-hidden
        className={cn(
          "absolute size-4 transition-all duration-500 [transition-timing-function:var(--ease-out-expo)]",
          isDark ? "translate-y-5 rotate-90 opacity-0" : "translate-y-0 rotate-0 opacity-100"
        )}
      />
      <Moon
        aria-hidden
        className={cn(
          "absolute size-4 transition-all duration-500 [transition-timing-function:var(--ease-out-expo)]",
          isDark ? "translate-y-0 rotate-0 opacity-100" : "-translate-y-5 -rotate-90 opacity-0"
        )}
      />
    </button>
  );
};
