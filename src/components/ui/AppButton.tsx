"use client";

import type { ReactNode } from "react";
import { useTheme } from "../../theme/useTheme";
import { getThemeStyles } from "../../theme/getThemeStyles";

type AppButtonProps = {
  children: ReactNode;
  onClick: () => void;
  className?: string;
  /** Smaller padding for dense UI (e.g. navbar) */
  compact?: boolean;
};

export default function AppButton({
  children,
  onClick,
  className = "",
  compact = false,
}: AppButtonProps) {
  const { theme } = useTheme();
  const { buttonStyle } = getThemeStyles(theme);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`font-medium transition-opacity hover:opacity-90 focus:outline-none ${className}`}
      style={{
        ...buttonStyle,
        ...(compact
          ? { padding: "6px 14px", fontSize: "0.875rem" }
          : {}),
      }}
    >
      {children}
    </button>
  );
}
