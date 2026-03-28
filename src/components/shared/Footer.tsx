"use client";

import Link from "next/link";
import { useTheme } from "../../theme/useTheme";
import { getThemeStyles } from "../../theme/getThemeStyles";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
] as const;

export default function Footer() {
  const { theme } = useTheme();
  const styles = getThemeStyles(theme);

  return (
    <footer
      className="mt-auto w-full py-8"
      style={{
        background: styles.cardStyle.background,
        color: theme.text,
        borderTop: styles.cardStyle.border,
        boxShadow: styles.cardStyle.boxShadow,
        backdropFilter: styles.cardStyle.backdropFilter,
      }}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-4 px-4 md:flex-row md:justify-center md:gap-8 md:px-8">
        <nav
          className="flex flex-col items-center gap-4 text-sm font-medium md:flex-row md:gap-8"
          aria-label="Footer"
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="transition-opacity hover:opacity-80"
              style={{ color: theme.text }}
            >
              {label}
            </Link>
          ))}
        </nav>
        <p
          className="text-center text-xs opacity-80 md:text-left"
          style={{ color: theme.text }}
        >
          © {new Date().getFullYear()} Sarvadristi
        </p>
      </div>
    </footer>
  );
}
