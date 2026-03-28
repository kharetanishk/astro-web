"use client";

import { useThemeStore } from "./useThemeStore";
import { themes } from "./themes";

export function useTheme() {
  const mode = useThemeStore((state) => state.theme);
  return {
    theme: themes[mode],
    mode,
  };
}
