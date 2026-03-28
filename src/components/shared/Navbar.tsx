"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "@/theme/useTheme";
import ThemeToggle from "@/components/ui/ThemeToggle";

const MD_BREAKPOINT = 768;

function useWindowWidth(): number | undefined {
  const [width, setWidth] = useState<number | undefined>(undefined);

  useEffect(() => {
    function update() {
      setWidth(window.innerWidth);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return width;
}

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/kundli", label: "Kundli" },
  { href: "/kundli-matching", label: "Matching" },
  { href: "/horoscopes", label: "Horoscopes" },
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const { theme } = useTheme();
  const router = useRouter();
  const width = useWindowWidth();
  const isMdUp = width !== undefined && width >= MD_BREAKPOINT;

  useEffect(() => {
    if (isMdUp) setOpen(false);
  }, [isMdUp]);

  const controlStyle = {
    border: `2px solid ${theme.border}`,
    background: theme.card,
    color: theme.text,
    borderRadius: "6px",
  } as const;

  const linkStyle = {
    color: theme.text,
    fontSize: "0.875rem",
    fontWeight: 500,
    whiteSpace: "nowrap" as const,
    flexShrink: 0,
    textDecoration: "none",
    opacity: 1,
  };

  const rowStyle: React.CSSProperties = {
    display: "flex",
    flexWrap: "nowrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.75rem",
    height: 64,
    minHeight: 64,
    maxWidth: 1280,
    marginLeft: "auto",
    marginRight: "auto",
    paddingLeft: width !== undefined && width >= MD_BREAKPOINT ? 32 : 16,
    paddingRight: width !== undefined && width >= MD_BREAKPOINT ? 32 : 16,
    boxSizing: "border-box",
  };

  const centerClusterStyle: React.CSSProperties = {
    display: isMdUp ? "flex" : "none",
    flex: 1,
    flexWrap: "nowrap",
    alignItems: "center",
    justifyContent: "center",
    gap: width !== undefined && width >= 1024 ? 32 : 24,
    minWidth: 0,
    paddingLeft: 8,
    paddingRight: 8,
  };

  const desktopRightStyle: React.CSSProperties = {
    display: isMdUp ? "flex" : "none",
    flexWrap: "nowrap",
    alignItems: "center",
    gap: 12,
    flexShrink: 0,
  };

  const hamburgerStyle: React.CSSProperties = {
    ...controlStyle,
    display: isMdUp ? "none" : "flex",
    width: 36,
    height: 36,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.125rem",
    lineHeight: 1,
    cursor: "pointer",
    padding: 0,
  };

  return (
    <nav
      className="fixed top-0 left-0 z-50 w-full"
      style={{
        background: theme.card,
        borderBottom: `2px solid ${theme.border}`,
        color: theme.text,
      }}
    >
      <div style={rowStyle}>
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexShrink: 0,
            color: theme.text,
            textDecoration: "none",
          }}
          onClick={() => setOpen(false)}
        >
          <span style={{ fontSize: "1.25rem", lineHeight: 1 }} aria-hidden>
            🔮
          </span>
          <span
            style={{
              fontSize: "1.125rem",
              fontWeight: 700,
              whiteSpace: "nowrap",
            }}
          >
            Sarvadristi
          </span>
        </Link>

        <div style={centerClusterStyle}>
          {navItems.map(({ href, label }) => (
            <Link key={href} href={href} style={linkStyle}>
              {label}
            </Link>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "nowrap",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: 12,
            flexShrink: 0,
          }}
        >
          <div style={desktopRightStyle}>
            <select
              style={{
                ...controlStyle,
                paddingLeft: "0.5rem",
                paddingRight: "1.5rem",
                paddingTop: "0.25rem",
                paddingBottom: "0.25rem",
                fontSize: "0.875rem",
                cursor: "pointer",
              }}
              value={language}
              onChange={(e) =>
                setLanguage(e.target.value === "hi" ? "hi" : "en")
              }
              aria-label="Language"
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
            </select>

            <button
              type="button"
              style={{
                ...controlStyle,
                padding: "0.25rem 0.75rem",
                fontSize: "0.875rem",
                fontWeight: 500,
                whiteSpace: "nowrap",
                cursor: "pointer",
              }}
              onClick={() => router.push("/")}
            >
              Login
            </button>

            <ThemeToggle />
          </div>

          <button
            type="button"
            style={hamburgerStyle}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            ☰
          </button>
        </div>
      </div>

      {!isMdUp && open && (
        <div
          style={{
            width: "100%",
            paddingLeft: 16,
            paddingRight: 16,
            paddingBottom: 16,
            background: theme.card,
            borderBottom: `2px solid ${theme.border}`,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              paddingTop: 16,
            }}
          >
            {navItems.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                style={linkStyle}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}

            <select
              style={{
                ...controlStyle,
                paddingLeft: "0.5rem",
                paddingRight: "1.5rem",
                paddingTop: "0.25rem",
                paddingBottom: "0.25rem",
                fontSize: "0.875rem",
                cursor: "pointer",
                width: "100%",
                maxWidth: 320,
              }}
              value={language}
              onChange={(e) =>
                setLanguage(e.target.value === "hi" ? "hi" : "en")
              }
              aria-label="Language"
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
            </select>

            <button
              type="button"
              style={{
                ...controlStyle,
                width: "100%",
                maxWidth: 320,
                padding: "0.25rem 0.75rem",
                fontSize: "0.875rem",
                fontWeight: 500,
                cursor: "pointer",
                textAlign: "left",
              }}
              onClick={() => {
                setOpen(false);
                router.push("/");
              }}
            >
              Login
            </button>

            <div style={{ paddingTop: 4 }}>
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
