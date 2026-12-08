# Project status

Last updated: 2026-12-08 (Step 04)

| Step | Name | Status |
|---|---|---|
| 00 | Project Foundation | Code written. **Not yet installed, built or browser-tested** (see TEST_REPORT.md) |
| 01 | Home Page | Code written. **Not yet built or browser-tested** |
| 02 | About Me | Not started |
| 03 | Education | Code written. **Not yet built or browser-tested** |
| 04 | Veterinary Journey | Code written. **Not yet built or browser-tested** |
| 05 | Music & Guitar | Not started |
| 06 | Teaching Journey | Not started |
| 07 | My Creations | Not started |
| 08 | Life & Interests | Not started |
| 09 | My Values & Vision | Not started |
| 10 | Contact | Not started |
| 11 | Admin Dashboard | Not started |
| 12 | Final Integration & QA | Not started |

## Step 00 delivered
- Vite + React 18 + TypeScript project, path alias `@/`.
- Routing for 10 public pages + `/admin` + `/design-system` + 404 (all content pages are honest "not built yet" placeholders).
- Bengali/English switch (all shell strings translated, persisted in localStorage, `<html lang>` updated).
- Light/dark theme (persisted, follows system by default).
- Design tokens, responsive header with mobile menu, footer, skip link, focus management on route change.
- BackgroundEngine with per-page atmospheres, reduced-motion and touch static fallbacks.
- Supabase client stub (null until env is set), SEO hook, `.env.example`, SPA redirect files for Netlify/Vercel.

## Step 01 delivered
- `src/pages/Home.tsx`: hero (portrait, name, role, intro, two real links), 8 explore cards linking to their pages, closing contact band.
- `src/components/ui/LinkCard.tsx`, `src/styles/home.css`.
- Home text in `home.*` and `homeCards.*` of `en.ts` and `bn.ts`.
- Mobile: photo first, stacked cards (1 column, then 2). Desktop (900px+): text left, arched portrait right, 4-column cards.
- Only the supplied facts are used (DVM student, animal health, aspiring teacher). No address, birth date or phone.

## Step 03 delivered (requested before Step 02)
- `src/pages/Education.tsx`, `src/content/education.ts`, `src/styles/education.css`, `education.*` strings in both languages.
- Vertical timeline: SSC, HSC, DVM (university degree). DVM marked "In progress" (the only fact supplied).
- Institution, period and result show only when filled in `education.ts`. None have been supplied, so none are shown.
- `App.tsx` now uses a `built` map; add a page there when it is finished.
- Step 02 About Me is still not built.

## Step 04 delivered
- `src/pages/VeterinaryJourney.tsx`, `src/content/vet.ts`, `src/styles/vet.css`, `vet.*` strings in both languages; `App.tsx` `built` map and `main.tsx` CSS import updated.
- Sections: lead; two pillars (animal health, animal welfare); an interactive "lens" (accessible tabs, arrow/Home/End keys) for Five Freedoms, Five Domains and One Health; a personal learning record; closing link to Teaching journey.
- The three frameworks are general, public knowledge shown as such. They are NOT claims about Niloy's own coursework or practice.
- `vetRecord` in `vet.ts` (coursework, hands-on experience, field observation, interests) is empty because nothing has been supplied. The page shows a short "more to come" note until it is filled. Nothing is invented.
- Uses the existing green `vet` atmosphere. No new dependencies.

## Decisions
- Hosting target: Netlify or Vercel (static frontend) + Supabase (database, auth, storage). GitHub Pages alone cannot provide the Admin/CMS backend.
- Admin is not linked from the public nav; it lives at `/admin` and is `noindex`.
- No personal data beyond the name and supplied portrait is published. Address, exact birth date and personal phone stay out unless approved.

## Open items / needs from the owner
- Veterinary record (Step 04): coursework, hands-on experience, field visits, species or areas of interest, and which of these you approve to publish. Add them to `src/content/vet.ts` or send them to me.
- Confirm the framework wording is what you want on the page (Five Freedoms, Five Domains, One Health).
- Education details for each stage: institution name, years, result (only what you approve to publish).
- Approve the GitHub repository name and visibility (I cannot create repositories from this environment).
- Supabase project (Step 10/11): URL + anon key into `.env.local`, never into the repo.
- Higher-resolution portrait for Step 01 (current file is 450×506 px).
- Confirm the Bengali spelling and the exact wording of the shortened tagline.

## Next
Step 02 About Me, Step 05 Music & Guitar, or whichever step is requested.
