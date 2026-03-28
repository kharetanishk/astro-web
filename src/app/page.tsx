"use client";

import { useRouter } from "next/navigation";
import { useAppStore } from "../store/useAppStore";
import AppButton from "../components/ui/AppButton";

export default function LandingPage() {
  const router = useRouter();
  const setUser = useAppStore((state) => state.setUser);

  const handleGoogleLogin = async () => {
    await new Promise((res) => setTimeout(res, 1000));

    const fakeUser = {
      id: "1",
      name: "Tanishk",
      email: "tanishk@gmail.com",
    };

    setUser(fakeUser);
    router.push("/onboarding/gender");
  };

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center md:gap-8 md:py-8">
      <h1 className="text-2xl font-bold tracking-tight md:text-4xl lg:text-5xl">
        AI Astrology for Modern Life
      </h1>
      <p className="text-base opacity-90 md:text-lg">
        Discover insights powered by AI
      </p>
      <AppButton
        className="w-full md:w-auto"
        onClick={handleGoogleLogin}
      >
        Continue with Google
      </AppButton>
    </div>
  );
}
