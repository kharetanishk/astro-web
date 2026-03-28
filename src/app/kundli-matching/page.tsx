"use client";

import { useTheme } from "../../theme/useTheme";

export default function KundliMatchingPage() {
  const { theme } = useTheme();

  return (
    <div className="py-8 md:py-16" style={{ color: theme.text }}>
      <h1 className="text-2xl font-bold md:text-4xl">Kundli Matching</h1>
      <p className="mt-4 text-base opacity-90 md:text-lg" style={{ color: theme.text }}>
        Match horoscopes and compatibility insights will appear here.
      </p>
    </div>
  );
}
