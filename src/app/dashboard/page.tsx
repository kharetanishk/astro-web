"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "../../store/useAppStore";
import { useTheme } from "../../theme/useTheme";
import { getThemeStyles } from "../../theme/getThemeStyles";

const cards = [
  { id: "ai-astrology", title: "AI Astrology" },
  { id: "vastu-ai", title: "Vastu AI" },
  { id: "astro-call", title: "Astro Call" },
  { id: "astro-video", title: "Astro Video Consultancy" },
] as const;

export default function DashboardPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const { cardStyle } = getThemeStyles(theme);
  const isauthenticated = useAppStore((s) => s.isauthenticated);
  const onboardingCompleted = useAppStore((s) => s.onboardingCompleted);

  useEffect(() => {
    if (!isauthenticated) {
      router.replace("/");
      return;
    }
    if (!onboardingCompleted) {
      router.replace("/onboarding/gender");
    }
  }, [isauthenticated, onboardingCompleted, router]);

  if (!isauthenticated || !onboardingCompleted) {
    return (
      <div
        className="flex min-h-[40vh] w-full items-center justify-center text-sm"
        style={{ color: theme.text }}
      >
        Redirecting…
      </div>
    );
  }

  return (
    <div
      className="flex w-full flex-col items-center gap-8 py-8 md:gap-10 md:py-16"
      style={{ color: theme.text }}
    >
      <h1 className="text-center text-2xl font-semibold tracking-tight md:text-4xl">
        Dashboard
      </h1>
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            className="flex aspect-video min-h-[140px] items-center justify-center p-4 text-center text-base font-medium leading-snug transition-opacity hover:opacity-90 focus:outline-none sm:min-h-0"
            style={{ ...cardStyle }}
          >
            {card.title}
          </button>
        ))}
      </div>
    </div>
  );
}
