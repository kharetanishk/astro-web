# Astro Web — Project Status Report

**Generated for:** handoff to another developer or AI assistant  
**Stack:** Next.js App Router · TypeScript · Tailwind CSS v4 · Zustand

---

## 1. Project overview

### What it is

**Sarvadristi** is a frontend-only **astrology / AI services** marketing and app shell: landing, services, pricing, placeholder routes (Kundli, matching, horoscopes), **simulated Google sign-in**, **onboarding** (gender + birth details), and a **dashboard** with four feature tiles. There is **no real backend**; auth and onboarding data live in **Zustand** (in-memory, lost on refresh unless extended).

### Main features implemented

| Area | Status |
|------|--------|
| Global layout (Navbar, main column, Footer) | Implemented |
| Theme toggle (light / dark) | Implemented |
| Landing + fake “Continue with Google” | Implemented |
| Onboarding: gender → details → complete | Implemented |
| Dashboard with guards (auth + onboarding) | Implemented |
| Static marketing pages (services, pricing) | Implemented |
| Placeholder pages (kundli, matching, horoscopes) | Implemented |
| Language `<select>` (EN/HI) in Navbar | UI only (state not wired to copy) |
| Real auth / API / persistence | Not implemented |

### Development stage

**Early / prototype — mid UI shell.** Core flows work in-memory; production concerns (auth, i18n, persistence, SEO, Tailwind/tooling stability on Turbopack) are **incomplete or fragile**.

---

## 2. Tech stack

| Layer | Technology | Notes |
|-------|------------|--------|
| Framework | **Next.js 16.2.1** | App Router; dev often uses **Turbopack** |
| UI | **React 19.2.4** | |
| Language | **TypeScript 5** | `strict` |
| Styling | **Tailwind CSS v4** (`tailwindcss` + `@tailwindcss/postcss`) | Entry: `@import "tailwindcss"` in `globals.css` |
| Global state | **Zustand 5** | `useAppStore` (user/onboarding), `useThemeStore` (light/dark) |
| Data fetching | **None** | No React Query / SWR / fetch layer |
| Fonts | **next/font** — **Comic Neue** | Applied on `<body>` in root layout |
| Lint | **ESLint** + `eslint-config-next` | |

---

## 3. Folder structure

```
astro-web/
├── src/
│   ├── app/                    # App Router routes + layout + global CSS
│   │   ├── layout.tsx          # Root shell, theme body, Navbar/Footer, main wrapper
│   │   ├── page.tsx            # Landing
│   │   ├── globals.css         # Tailwind v4 entry
│   │   ├── dashboard/
│   │   ├── services/
│   │   ├── pricing/
│   │   ├── kundli/
│   │   ├── kundli-matching/
│   │   ├── horoscopes/
│   │   └── onboarding/
│   │       ├── gender/
│   │       └── details/
│   ├── components/
│   │   ├── shared/             # Navbar, Footer
│   │   └── ui/                 # AppButton, ThemeToggle
│   ├── store/                  # Zustand app store (auth + onboarding)
│   └── theme/                  # Theme tokens, Zustand theme store, hooks, getThemeStyles
├── package.json
├── tsconfig.json               # paths: "@/*" -> "./src/*"
└── (postcss config — see §8)   # May be missing in repo; required for Tailwind v4
```

### Folder purposes

- **`src/app/`** — Routes, `layout.tsx`, and **`globals.css`** (Tailwind import).
- **`src/components/shared/`** — Site chrome (Navbar, Footer).
- **`src/components/ui/`** — Reusable themed controls.
- **`src/store/`** — App-wide client state (user, onboarding).
- **`src/theme/`** — Design tokens (`themes.ts`), theme Zustand store, `useTheme()`, `getThemeStyles()` for cards/buttons.

There is no `features/`, `lib/`, or `utils/` tree yet.

---

## 4. Key files analysis

### `src/app/layout.tsx`

- **Role:** Root **client** layout: imports `globals.css`, **Comic Neue**, reads `useTheme()` for body background (mint vs radial gradient) and text color; wraps **`Navbar` → `main` → `Footer`**; **`main`** uses `pt-16` for fixed navbar, inner **`max-w-7xl`** + horizontal padding.
- **Issues:** Entire root layout is **`"use client"`** — no `metadata` export here (SEO/metadata must live elsewhere or be added via a small server wrapper). Theme and font logic are coupled in one file.
- **Suggestions:** Split a thin **server** `layout.tsx` (metadata, `html` shell) + **client** `ThemeBody` provider if you need SSR metadata; or add `export const metadata` only if you refactor to a server layout pattern Next allows.

### `src/app/page.tsx`

- **Role:** Landing — hero copy, **AppButton** triggers fake login → `setUser` → `router.push("/onboarding/gender")`.
- **Issues:** “Google” is simulated; no OAuth.
- **Suggestions:** Extract hero to a component; wire real auth when backend exists.

### `src/components/shared/Navbar.tsx`

- **Role:** Fixed top bar (`z-50`, `h-16` row); desktop center links; right: language, Login (→ `/`), **ThemeToggle**, mobile ☰; inline mobile dropdown below bar (not full-screen overlay).
- **Issues:** Uses **`@/` imports** (requires `tsconfig` paths — **configured**). **Login** always routes to `/`, not a dedicated auth page. Mobile panel can **overlap** content (no scroll lock / overlay). Navbar uses **raw `theme` inline styles**; does **not** use `getThemeStyles` (unlike Footer / AppButton).
- **Suggestions:** Align chrome with `getThemeStyles` or one helper; optional full-screen mobile drawer + `body` scroll lock; wire `language` to i18n or remove until real.

### `src/components/shared/Footer.tsx`

- **Role:** Footer with **Home / Services / Pricing** only; uses **`getThemeStyles(theme).cardStyle`** for surface (border, shadow, blur).
- **Issues:** **Nav link set ≠ Navbar** (missing Kundli, Matching, Horoscopes) — inconsistent IA.
- **Suggestions:** Single `navLinks` constant shared by Navbar + Footer, or document intentional reduction.

### `src/theme/*`

| File | Role |
|------|------|
| `themes.ts` | `ThemeType`, `light` / `dark` token objects, `themes` map |
| `useThemeStore.ts` | Zustand: `theme: "light" \| "dark"`, `toggleTheme` |
| `useTheme.ts` | Client hook: `{ theme, mode }` from store + `themes[mode]` |
| `getThemeStyles.ts` | `cardStyle` + `buttonStyle` (neo-brutal vs cosmic: borders, shadows, gradients) |

- **Issues:** **`getThemeStyles`** hardcodes some glow rgba values that may not match latest `themes.ts` purples. Light/dark **token values** have evolved in `themes.ts` (e.g. dark background/card) — verify contrast and glass effect intent.
- **Suggestions:** Derive shadow/glow strings from `theme.primary` / `theme.glow` where possible; document theme contract for new components.

### `src/store/useAppStore.ts`

- **Role:** `user`, **`isauthenticated`** (note spelling), `onboardingData`, `onboardingCompleted`; `setUser`, `logout`, `updateOnboarding`, `completeOnboarding`.
- **Issues:** Typo **`isauthenticated`** persists across codebase. State is **ephemeral** (no `persist` middleware).
- **Suggestions:** Rename to `isAuthenticated` in a focused refactor; add `zustand/middleware` `persist` if you want refresh survival.

---

## 5. UI / layout analysis

- **Structure:** `body` → flex column → **Navbar (fixed)** → **`main` (`flex-1`, `pt-16`, inner `max-w-7xl` + `px-4 md:px-8`)** → **Footer** (`mt-auto`).
- **Navbar:** **Fixed** top; **responsive** (desktop link row; mobile collapsible block under bar).
- **Footer:** Full width band; centered links; stacks on small screens, row on `md+`.
- **Responsiveness:** Tailwind breakpoints (`md:`, `lg:`) used on landing and layout padding; onboarding/dashboard use responsive grids/text.
- **Known UI issues:** Fixed navbar + **inline mobile menu** can cover content; **Footer vs Navbar** link mismatch; **root client layout** limits metadata patterns.

---

## 6. State management (Zustand)

### App store (`useAppStore`)

- **State:** User profile, auth flag, onboarding fields, `onboardingCompleted`.
- **Usage:** Landing sets user; onboarding pages update fields and complete; dashboard reads flags for redirects.

### Theme store (`useThemeStore`)

- **State:** `"light" | "dark"`.
- **Usage:** `ThemeToggle`, `useTheme()`, layout body styles.

### Issues / improvements

- No persistence; refresh resets user and onboarding.
- Consider splitting **auth** vs **onboarding** stores if the app grows.
- Fix `isauthenticated` naming for readability and API consistency.

---

## 7. Theme system

- **Light:** Mint-style background, off-white cards, strong borders, **neo-brutalist** offsets in `getThemeStyles` (`3px 3px 0 black`, thick borders).
- **Dark:** Dark background, card surfaces, **purple-forward** accents; **glow** / gradient buttons via `getThemeStyles.buttonStyle`; cards use softer border + blur in dark mode.
- **Application:** Layout sets **body** background/text from theme mode; many components use **inline `style={{ ... }}`** with `theme.*` or **`getThemeStyles`**.
- **Inconsistencies:** **Navbar** uses raw tokens only; **Footer** + **AppButton** + **ThemeToggle** use **`getThemeStyles`** — visual language can diverge (e.g. shadow/glow on footer but not navbar bar).

---

## 8. Styling system

- **Tailwind:** **v4** with `src/app/globals.css` containing only:

```css
@import "tailwindcss";
```

- **Config:** **No `tailwind.config.js`** in tree (optional in v4). Content discovery relies on Tailwind v4 defaults / scanning.
- **PostCSS:** **`postcss.config.*` was not present** in the workspace at audit time. For Tailwind v4 you typically need:

```js
// postcss.config.js
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

If that file is missing locally, **utilities may not build** or **Turbopack** may error (`@tailwindcss/postcss`, `lightningcss` native bindings are known pain points on **Windows + Turbopack**).

- **Mixing styles:** Heavy use of **inline styles** for theme colors (by design); Tailwind used for **layout, spacing, responsive display**. This is intentional but requires discipline to avoid `bg-gray-900`-style utilities that fight the theme.

---

## 9. Routing & user flow

### Intended flow

**Landing (`/`)** → simulated sign-in → **Onboarding gender** → **Onboarding details** → **Dashboard (`/dashboard`)**.

### Implemented

- Guards on dashboard (not authed → `/`; onboarding incomplete → `/onboarding/gender`).
- Onboarding details redirects to gender if gender missing.
- Public routes: `/`, `/services`, `/pricing`, `/kundli`, `/kundli-matching`, `/horoscopes`.

### Missing / weak

- No real **Login** route or session.
- No **logout** in Navbar (store has `logout`).
- No **protected layout** group (`(app)` vs `(marketing)`) — logic is per-page `useEffect`.
- Placeholder pages are copy-only stubs.

---

## 10. Problems & root causes (top 5)

| # | Issue | Root cause | Impact |
|---|--------|------------|--------|
| 1 | **Tailwind / PostCSS / Turbopack fragility** | Tailwind v4 pipeline pulls **native** deps (`lightningcss`); string-based PostCSS plugin resolution + Turbopack bundling can fail; **postcss config may be absent** | Build/dev breaks or styles missing |
| 2 | **Root layout is 100% client** | `useTheme` and font in root layout force `"use client"` | No default **metadata** in this file; SEO/social defaults need another pattern |
| 3 | **Navbar mobile menu UX** | Menu is **in-flow under fixed bar**, not overlay; no scroll lock | Content overlap / confusing scroll on small screens |
| 4 | **Navigation inconsistency** | Footer links are a **subset** of Navbar | Users see different destinations in footer vs header |
| 5 | **State is ephemeral + naming debt** | No `persist`; `isauthenticated` typo | Refresh loses session; harder onboarding for contributors |

---

## 11. Priority fix plan

1. **Tailwind / tooling** — Add committed **`postcss.config.js`** with `@tailwindcss/postcss`; pin `tailwindcss` / `@tailwindcss/postcss` versions; document **`npm install`** and, if needed, **`next dev --webpack`** or cache clears (`.next`, `node_modules`) when native errors appear.
2. **Layout system** — Introduce server root layout for **metadata** + optional client **theme provider** wrapper; keep single source for `max-w-7xl` + padding.
3. **Navbar** — Unified styling via **`getThemeStyles`** (or one `chromeSurface` helper); improve mobile menu (overlay + focus trap + scroll lock).
4. **Responsiveness** — Audit long Navbar labels on small tablets; touch targets already partially considered.
5. **Theme system** — Align **Navbar** with **Footer** token usage; centralize rgba/glow strings or tie to `theme.glow` / `theme.primary`.

---

## 12. Cleanup suggestions

- **Refactor:** Rename `isauthenticated` → `isAuthenticated` across store and consumers.
- **DRY:** Shared **`navLinks`** (and optional footer subset) in `src/constants/nav.ts` or similar.
- **Structure:** Add `src/lib/` for future API clients; `src/features/onboarding/` if screens grow.
- **Remove / consolidate:** Duplicate theme color application (inline vs `getThemeStyles`) — pick one pattern per component type (chrome vs content cards).
- **Imports:** Navbar uses `@/`; other files mix relative paths — standardize on `@/` per `tsconfig`.

---

## 13. Final summary

| Aspect | Status |
|--------|--------|
| **Working** | Route tree, themed UI shell, Zustand-driven fake auth + onboarding + gated dashboard, theme toggle, Tailwind utility layout when toolchain is correctly installed |
| **Broken / fragile** | Tailwind v4 + PostCSS + Turbopack + Windows can break; **missing PostCSS file** in repo is a red flag |
| **Missing** | Real auth, API, persistence, i18n, metadata strategy, logout UX, full IA parity in footer |

**Next best steps:** (1) Commit a **known-good PostCSS config** and verify `npm run dev` / `npm run build` on a clean install. (2) Add **metadata** via server layout or Next metadata API. (3) **Unify nav** and **harden mobile menu**. (4) Plan **persistence** or real backend for auth/onboarding.

---

*End of report — file: `astro_current_status.md`*
