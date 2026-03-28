"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "../../../store/useAppStore";
import { useTheme } from "../../../theme/useTheme";
import { getThemeStyles } from "../../../theme/getThemeStyles";

export default function OnboardingGenderPage() {
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const isauthenticated = useAppStore((s) => s.isauthenticated);
  const updateOnboarding = useAppStore((s) => s.updateOnboarding);
  const { theme } = useTheme();
  const { cardStyle } = getThemeStyles(theme);

  useEffect(() => {
    if (!isauthenticated) {
      router.replace("/");
    }
  }, [isauthenticated, router]);

  if (!isauthenticated || !user) {
    return (
      <div
        className="flex min-h-[40vh] w-full items-center justify-center text-sm"
        style={{ color: theme.text }}
      >
        Redirecting…
      </div>
    );
  }

  const selectGender = (gender: "male" | "female" | "other") => {
    updateOnboarding({ gender });
    router.push("/onboarding/details");
  };

  return (
    <div
      className="flex w-full flex-col items-center justify-center gap-6 py-8 text-center md:gap-8 md:py-16"
      style={{ color: theme.text }}
    >
      <p className="text-base opacity-90 md:text-lg" style={{ color: theme.text }}>
        Hi {user.name}
      </p>
      <h1 className="text-2xl font-semibold tracking-tight md:text-4xl">
        Select your gender
      </h1>
      <div className="flex w-full flex-col gap-3 pt-2 md:gap-4 md:pt-4">
        {(["male", "female", "other"] as const).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => selectGender(g)}
            className="w-full text-base font-medium capitalize transition-opacity hover:opacity-90 focus:outline-none md:text-lg"
            style={{ ...cardStyle, cursor: "pointer" }}
          >
            {g}
          </button>
        ))}
      </div>
    </div>
  );
}
