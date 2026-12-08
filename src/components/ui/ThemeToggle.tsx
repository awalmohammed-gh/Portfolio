"use client";

import { useEffect, useState } from "react";
import { LuMoon, LuSun } from "react-icons/lu";

function updateThemeColorMeta(theme: "light" | "dark") {
  const color = theme === "dark" ? "#08080c" : "#f7f7f9";
  const metas = document.querySelectorAll('meta[name="theme-color"]');
  metas.forEach((meta) => {
    meta.setAttribute("content", color);
  });
}

/**
 * Manages theme selection:
 * - Adapts to the system theme by default in real-time.
 * - Unless the user explicitly changes it (saved in a first-party cookie).
 * - Double-clicking the toggle resets back to automatic system theme sync.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [hasManualOverride, setHasManualOverride] = useState(false);

  useEffect(() => {
    const checkOverride = () => {
      const match = document.cookie.match(/(?:^|; )theme=(light|dark)/);
      setHasManualOverride(Boolean(match));
    };
    checkOverride();

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (e: MediaQueryListEvent) => {
      // Only adapt to system theme if the user hasn't manually overridden it
      const match = document.cookie.match(/(?:^|; )theme=(light|dark)/);
      if (!match) {
        const systemTheme = e.matches ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", systemTheme);
        updateThemeColorMeta(systemTheme);
      }
    };

    mq.addEventListener("change", handleSystemChange);
    return () => mq.removeEventListener("change", handleSystemChange);
  }, []);

  function setTheme(theme: "light" | "dark") {
    document.documentElement.setAttribute("data-theme", theme);
    document.cookie = `theme=${theme}; path=/; max-age=31536000; samesite=lax`;
    setHasManualOverride(true);
    updateThemeColorMeta(theme);
  }

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const currentTheme =
      root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) {
      setTheme(nextTheme);
      return;
    }

    // Reveal the new theme as a circle growing from the button until it covers the viewport.
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    root.classList.add("theme-transition");
    const transition = document.startViewTransition(() => setTheme(nextTheme));
    transition.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
    transition.finished
      .catch(() => {})
      .finally(() => root.classList.remove("theme-transition"));
  }

  function handleDoubleClick(e: React.MouseEvent) {
    e.preventDefault();
    // Clear manual override and adapt back to system theme
    document.cookie = "theme=; path=/; max-age=0; samesite=lax";
    setHasManualOverride(false);
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    document.documentElement.setAttribute("data-theme", systemTheme);
    updateThemeColorMeta(systemTheme);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      onDoubleClick={handleDoubleClick}
      aria-label="Switch between light and dark theme (double-click to follow system)"
      title={
        hasManualOverride
          ? "Switch theme (manually set). Double-click to follow system."
          : "Theme adapts to system. Click to switch theme manually."
      }
      className={`grid size-10 place-items-center rounded-full text-muted transition hover:bg-surface-2 hover:text-fg ${className}`}
    >
      <LuMoon aria-hidden="true" className="theme-moon size-[18px]" />
      <LuSun aria-hidden="true" className="theme-sun size-[18px]" />
    </button>
  );
}
