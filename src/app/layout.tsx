"use client";

import "./globals.css";
import { Comic_Neue } from "next/font/google";
import { useTheme } from "../theme/useTheme";
import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";

const comic = Comic_Neue({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme, mode } = useTheme();

  const bodyStyle =
    mode === "dark"
      ? {
          background:
            "radial-gradient(circle at top, #1A1F3A, #070B1A)",
          color: theme.text,
          minHeight: "100vh",
        }
      : {
          backgroundColor: theme.background,
          color: theme.text,
          minHeight: "100vh",
        };

  return (
    <html lang="en">
      <body className={comic.className} style={bodyStyle}>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1 pt-16 pb-8">
            <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
              {children}
            </div>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
