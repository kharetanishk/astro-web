"use client";

import { useTheme } from "../../theme/useTheme";
import { getThemeStyles } from "../../theme/getThemeStyles";

const services = [
  "AI Astrology",
  "Vastu AI",
  "Astro Call",
  "Astro Video Consultancy",
] as const;

export default function ServicesPage() {
  const { theme } = useTheme();
  const { cardStyle } = getThemeStyles(theme);

  return (
    <div
      className="flex w-full flex-col gap-8 py-8 md:gap-10 md:py-16"
      style={{ color: theme.text }}
    >
      <h1 className="text-center text-2xl font-bold tracking-tight md:text-4xl lg:text-5xl">
        Our Services
      </h1>
      <ul className="flex w-full flex-col gap-4">
        {services.map((name) => (
          <li
            key={name}
            className="text-base font-medium md:text-lg"
            style={{ ...cardStyle }}
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
