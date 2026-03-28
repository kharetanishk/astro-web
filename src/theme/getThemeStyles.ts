import type { ThemeType } from "./themes";

export const getThemeStyles = (theme: ThemeType) => {
  const isDark = theme.name === "dark";

  return {
    cardStyle: {
      background: theme.card,
      border: isDark
        ? `1px solid ${theme.border}`
        : `2px solid ${theme.border}`,
      borderRadius: "20px",
      padding: "16px",
      boxShadow: isDark
        ? "0 0 20px rgba(139, 92, 246, 0.4)"
        : "3px 3px 0px black",
      backdropFilter: isDark ? "blur(10px)" : "none",
    } as const,

    buttonStyle: {
      background: isDark
        ? `linear-gradient(135deg, ${theme.primary}, ${theme.secondary ?? "#22D3EE"})`
        : theme.primary,
      color: theme.text,
      border: isDark
        ? `1px solid ${theme.border}`
        : `2px solid ${theme.border}`,
      padding: "10px 16px",
      borderRadius: "12px",
      boxShadow: isDark
        ? "0 0 15px rgba(139, 92, 246, 0.5)"
        : "2px 2px 0px black",
    } as const,
  };
};
