"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "../../../store/useAppStore";
import { useTheme } from "../../../theme/useTheme";
import { getThemeStyles } from "../../../theme/getThemeStyles";
import AppButton from "../../../components/ui/AppButton";

export default function OnboardingDetailsPage() {
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const isauthenticated = useAppStore((s) => s.isauthenticated);
  const onboardingData = useAppStore((s) => s.onboardingData);
  const updateOnboarding = useAppStore((s) => s.updateOnboarding);
  const completeOnboarding = useAppStore((s) => s.completeOnboarding);
  const { theme } = useTheme();
  const { cardStyle } = getThemeStyles(theme);
  const isDark = theme.name === "dark";
  const inputBorder = isDark
    ? `1px solid ${theme.border}`
    : `2px solid ${theme.border}`;

  useEffect(() => {
    if (!isauthenticated) {
      router.replace("/");
      return;
    }
    if (!onboardingData.gender) {
      router.replace("/onboarding/gender");
    }
  }, [isauthenticated, onboardingData.gender, router]);

  if (!isauthenticated || !user || !onboardingData.gender) {
    return (
      <div
        className="flex min-h-[40vh] w-full items-center justify-center text-sm"
        style={{ color: theme.text }}
      >
        Redirecting…
      </div>
    );
  }

  const handlePhoneChange = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 10);
    updateOnboarding({ phone: digits });
  };

  const handleContinue = () => {
    updateOnboarding({
      dob: onboardingData.dob,
      birthTime: onboardingData.birthTime,
      birthPlace: onboardingData.birthPlace?.trim(),
      phone: onboardingData.phone,
    });
    completeOnboarding();
    router.push("/dashboard");
  };

  const labelClass = "block space-y-1 text-sm font-medium md:text-base";

  return (
    <div
      className="flex w-full flex-col items-center gap-6 py-8 md:gap-8 md:py-16"
      style={{ color: theme.text }}
    >
      <h1 className="text-center text-2xl font-semibold tracking-tight md:text-4xl">
        Your details
      </h1>
      <div className="w-full space-y-4" style={{ ...cardStyle }}>
        <label className={labelClass}>
          <span style={{ color: theme.text }}>Date of Birth</span>
          <input
            type="date"
            value={onboardingData.dob ?? ""}
            onChange={(e) => updateOnboarding({ dob: e.target.value })}
            className="w-full rounded-lg py-2 text-base outline-none md:py-3"
            style={{
              border: inputBorder,
              backgroundColor: "transparent",
              color: theme.text,
              paddingLeft: "0.75rem",
              paddingRight: "0.75rem",
            }}
          />
        </label>
        <label className={labelClass}>
          <span style={{ color: theme.text }}>Time of Birth</span>
          <input
            type="time"
            value={onboardingData.birthTime ?? ""}
            onChange={(e) => updateOnboarding({ birthTime: e.target.value })}
            className="w-full rounded-lg py-2 text-base outline-none md:py-3"
            style={{
              border: inputBorder,
              backgroundColor: "transparent",
              color: theme.text,
              paddingLeft: "0.75rem",
              paddingRight: "0.75rem",
            }}
          />
        </label>
        <label className={labelClass}>
          <span style={{ color: theme.text }}>Birth Place</span>
          <input
            type="text"
            value={onboardingData.birthPlace ?? ""}
            onChange={(e) =>
              updateOnboarding({ birthPlace: e.target.value })
            }
            placeholder="City, state"
            className="w-full rounded-lg py-2 text-base outline-none md:py-3"
            style={{
              border: inputBorder,
              backgroundColor: "transparent",
              color: theme.text,
              paddingLeft: "0.75rem",
              paddingRight: "0.75rem",
            }}
          />
        </label>
        <label className={labelClass}>
          <span style={{ color: theme.text }}>Phone Number</span>
          <div
            className="flex overflow-hidden rounded-lg"
            style={{ border: inputBorder }}
          >
            <span
              className="flex shrink-0 select-none items-center text-base"
              style={{
                background: theme.card,
                color: theme.text,
                borderRight: inputBorder,
                paddingLeft: "0.75rem",
                paddingRight: "0.75rem",
              }}
            >
              +91
            </span>
            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              maxLength={10}
              value={onboardingData.phone ?? ""}
              onChange={(e) => handlePhoneChange(e.target.value)}
              placeholder="9876543210"
              className="min-w-0 flex-1 py-2 text-base outline-none md:py-3"
              style={{
                backgroundColor: "transparent",
                color: theme.text,
                paddingLeft: "0.75rem",
                paddingRight: "0.75rem",
              }}
            />
          </div>
        </label>
      </div>
      <AppButton className="w-full md:w-auto" onClick={handleContinue}>
        Continue
      </AppButton>
    </div>
  );
}
