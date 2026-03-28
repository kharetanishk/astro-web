"use client";

import { useTheme } from "../../theme/useTheme";
import { getThemeStyles } from "../../theme/getThemeStyles";

type Plan = {
  title: string;
  price: string;
  features: string[];
};

const plans: Plan[] = [
  {
    title: "Basic",
    price: "₹299 / month",
    features: ["Daily horoscope", "Basic birth chart summary", "Email support"],
  },
  {
    title: "Premium",
    price: "₹799 / month",
    features: [
      "Everything in Basic",
      "AI Astrology deep dive",
      "Priority chat support",
      "Monthly consultation credit",
    ],
  },
  {
    title: "Pro",
    price: "₹1,499 / month",
    features: [
      "Everything in Premium",
      "Vastu AI reports",
      "Astro Call minutes",
      "Video consultancy slots",
    ],
  },
];

export default function PricingPage() {
  const { theme } = useTheme();
  const { cardStyle } = getThemeStyles(theme);

  return (
    <div
      className="flex w-full flex-col gap-10 py-8 md:gap-12 md:py-16"
      style={{ color: theme.text }}
    >
      <h1 className="text-center text-2xl font-bold tracking-tight md:text-4xl lg:text-5xl">
        Pricing
      </h1>
      <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.title}
            className="flex flex-col gap-4"
            style={{ ...cardStyle }}
          >
            <h2 className="text-lg font-semibold md:text-xl">{plan.title}</h2>
            <p className="text-base font-bold md:text-lg" style={{ color: theme.primary }}>
              {plan.price}
            </p>
            <ul className="flex flex-col gap-2 text-sm md:text-base">
              {plan.features.map((f) => (
                <li key={f} className="leading-snug">
                  • {f}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
