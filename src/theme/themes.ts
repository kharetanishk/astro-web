export type ThemeType = {
  name: "light" | "dark";
  background: string;
  text: string;
  card: string;
  border: string;
  primary: string;
  secondary?: string;
  glow?: string;
  yellow?: string;
  purple?: string;
  orange?: string;
};

export const light: ThemeType = {
  name: "light",
  background: "#A8D5C0",
  text: "#111111",
  card: "#EDEDED",
  border: "#1A1A1A",
  primary: "#22C55E",
  yellow: "#FACC15",
  purple: "#8B5CF6",
  orange: "#FB923C",
};

export const dark: ThemeType = {
  name: "dark",
  background: "#000308",
  text: "#E6E6F0",
  card: "rgba(20, 25, 50, 1)",
  border: "#2E335A",
  primary: "#642fab",
  secondary: "#bca5e7",
  glow: "rgba(98, 48, 165, 0.6)",
};

export const themes = {
  light,
  dark,
} as const;

export type ThemeMode = keyof typeof themes;
