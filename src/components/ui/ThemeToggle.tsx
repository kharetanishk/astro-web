"use client";

import { useTheme } from "../../theme/useTheme";
import { useThemeStore } from "../../theme/useThemeStore";
import { getThemeStyles } from "../../theme/getThemeStyles";

export default function ThemeToggle() {
  const { theme, mode } = useTheme();
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const { buttonStyle } = getThemeStyles(theme);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="text-sm font-medium transition-opacity hover:opacity-90 focus:outline-none"
      style={{ ...buttonStyle }}
    >
      Switch to {mode === "light" ? "Dark" : "Light"}
    </button>
  );
}
