"use client";

import { type themeType } from "@/app/constants/theme";
import { cn } from "@/lib/utils";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

export type ThemeSwitcherProps = {
  onChange?: (theme: themeType) => void;
  className?: string;
};

type ViewTransitionDoc = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

/** Put the new theme on <html> right away (next-themes applies it a tick later). */
function applyThemeClass(next: "light" | "dark") {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(next);
  root.style.colorScheme = next;
}

/**
 * One click flips light <-> dark. Until the user clicks, the site follows the
 * system setting (defaultTheme="system" in provider.tsx).
 *
 * The switch animates: where View Transitions are supported the new theme spreads
 * out in a circle from the button; elsewhere colours cross-fade.
 */
export const ThemeSwitcher = ({ onChange, className }: ThemeSwitcherProps) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  const toggle = () => {
    const next = isDark ? "light" : "dark";
    const commit = () => {
      applyThemeClass(next);
      setTheme(next);
      onChange?.(next);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      commit();
      return;
    }

    const doc = document as ViewTransitionDoc;
    if (typeof doc.startViewTransition !== "function") {
      // Fallback: let every colour ease across for a moment
      const root = document.documentElement;
      root.classList.add("theme-fade");
      commit();
      window.setTimeout(() => root.classList.remove("theme-fade"), 500);
      return;
    }

    const rect = buttonRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
    const y = rect ? rect.top + rect.height / 2 : 40;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = doc.startViewTransition(commit);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 650,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {});
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "relative inline-flex size-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-border bg-background text-foreground transition-[background-color,scale] duration-300 hover:scale-105 hover:bg-muted active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link",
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
