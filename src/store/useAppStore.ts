import { create } from "zustand";

export type OnboardingData = {
  gender?: "male" | "female" | "other";
  dob?: string;
  birthTime?: string;
  birthPlace?: string;
  phone?: string;
};

type User = {
  id: string;
  name: string;
  email: string;
};

type AppState = {
  user: User | null;
  isauthenticated: boolean;
  onboardingData: OnboardingData;
  onboardingCompleted: boolean;
  setUser: (user: User) => void;
  logout: () => void;
  updateOnboarding: (data: Partial<OnboardingData>) => void;
  completeOnboarding: () => void;
};

export const useAppStore = create<AppState>((set) => ({
  user: null,
  isauthenticated: false,
  onboardingData: {},
  onboardingCompleted: false,

  setUser: (user: User) =>
    set({
      user,
      isauthenticated: true,
    }),

  logout: () =>
    set({
      user: null,
      isauthenticated: false,
      onboardingData: {},
      onboardingCompleted: false,
    }),

  updateOnboarding: (data) =>
    set((state) => ({
      onboardingData: { ...state.onboardingData, ...data },
    })),

  completeOnboarding: () => set({ onboardingCompleted: true }),
}));
