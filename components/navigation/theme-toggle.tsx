// "use client";

// import { useTheme } from "next-themes";
// import { Moon, Sun } from "lucide-react";

// export function ThemeToggle() {
//   const { theme, setTheme } = useTheme();

//   const isDark = theme === "dark";

//   return (
//     <button
//       type="button"
//       onClick={() => setTheme(isDark ? "light" : "dark")}
//       aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
//       className="flex size-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-accent hover:text-accent"
//     >
//       {isDark ? (
//         <Sun className="size-4" />
//       ) : (
//         <Moon className="size-4" />
//       )}
//     </button>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setMounted(true);

    const dark =
      document.documentElement.classList.contains("dark");

    setIsDark(dark);
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !isDark;

    document.documentElement.classList.toggle(
      "dark",
      nextIsDark,
    );

    localStorage.setItem(
      "theme",
      nextIsDark ? "dark" : "light",
    );

    setIsDark(nextIsDark);
  };

  // Keep server HTML identical to the initial client render
  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className="
          flex
          size-9
          items-center
          justify-center
          rounded-full
          border
          border-border
        "
      />
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      className="
        flex
        size-9
        items-center
        justify-center
        rounded-full
        border
        border-border
        transition-colors
        hover:bg-surface-elevated
      "
    >
      {isDark ? (
        <Sun className="size-4" />
      ) : (
        <Moon className="size-4" />
      )}
    </button>
  );
}