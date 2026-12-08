# Gupykanta Nandi Niloy: Portfolio

Premium bilingual (Bengali / English) personal portfolio. React + TypeScript + Vite. Backend (Supabase) arrives in Steps 10-11.

## Quick start
```bash
npm install
cp .env.example .env.local   # optional until Step 10/11
npm run dev                  # http://localhost:5173
npm run build                # type-check + production build
```

## Structure
```
src/
  app/routes.ts            single source of truth for pages, steps, atmospheres
  components/
    background/            BackgroundEngine (reusable ambient background)
    layout/                Layout, Navbar (+ mobile menu), Footer
    ui/                    Button, Card, Container, Section, Reveal, LanguageSwitch, ThemeToggle
  i18n/                    en.ts, bn.ts, provider (persisted language)
  theme/                   ThemeContext (persisted light/dark)
  lib/                     supabase client (null when not configured), useSeo
  pages/                   PlaceholderPage, DesignSystem (/design-system), NotFound
  styles/                  tokens.css, base.css, components.css, background.css
public/images/niloy-portrait.jpg   supplied portrait (used from Step 01)
docs/                      extra notes
```

## Build steps
Work is delivered one step at a time (00-12). See `PROJECT_STATUS.md` for what is done and what is next.
Docs: `DESIGN_SYSTEM.md`, `TECH_STACK.md`, `DEPLOYMENT.md`, `TEST_REPORT.md`.

## Adding a page (for the next developer or AI)
1. Create `src/pages/<Name>.tsx` with real content, using `Section`, `Card`, `Reveal`, and `t()` for every string.
2. Add every string to both `en.ts` and `bn.ts`.
3. In `App.tsx`, replace the `PlaceholderPage` element for that route with the new page.
4. Update `PROJECT_STATUS.md` and `TEST_REPORT.md`.
