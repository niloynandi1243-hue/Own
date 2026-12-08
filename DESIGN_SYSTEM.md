# Design system

Live preview: run the app and open `/design-system`.

## Direction
Clean, fresh, handcrafted. Deep navy and midnight carry the brand; gold marks emphasis; natural green appears in veterinary and nature pages. Glass effects are limited to the header, footer and cards.

## Colour tokens (`src/styles/tokens.css`)
| Token | Value | Use |
|---|---|---|
| `--navy-900` | #0b1f44 | brand, light-theme text, primary button (light) |
| `--midnight` | #060f26 | dark-theme background |
| `--gold` / `--gold-soft` | #c9a24b / #e3c77e | dark-theme accent, primary button (dark) |
| `--gold-deep` | #8a6a1f | accent text on light backgrounds (readable contrast) |
| `--green` | #4f8a5b | nature and veterinary atmospheres |
| `--grey-100/200/500` | #f4f5f8 / #dfe3ea / #6b7588 | surfaces, borders, muted |

Semantic tokens (`--bg`, `--surface`, `--text`, `--muted`, `--accent`, `--border`) switch with `data-theme`. Components must use semantic tokens only.

## Type
- Display: Newsreader (English), Noto Serif Bengali (Bengali fallback).
- Body: Manrope (English), Hind Siliguri (Bengali fallback).
- Fluid scale `--fs-0 … --fs-3`. Bengali gets taller line-height automatically via `[data-lang='bn']`.
- Line length capped at 68ch.

## Layout
- Container max 1180px with fluid side padding; sections use fluid vertical padding.
- Header 64px, sticky. Desktop nav from 1080px up; below that a hamburger menu with 48px touch rows.
- One radius (14px) for cards, pill radius for buttons and chips.

## Components
Button, ButtonLink, Card, Container, Section, Reveal, LanguageSwitch, ThemeToggle, Navbar, Footer, BackgroundEngine.

## Background engine
Three blurred gradient blobs and one aurora band, animated with transform only. Pointer parallax on fine pointers. Static on reduced motion and touch devices. Atmosphere per route is set in `app/routes.ts` and applied through `data-atmosphere`.

## Accessibility rules
Visible focus ring, skip link, 44-48px touch targets, `aria-expanded` on the menu, Esc closes the menu, focus moves to `<main>` on navigation, reduced-motion respected.

## Veterinary Journey page (Step 04)
Pillars use a 4px logical start border (green for health, gold for welfare). The tab "lens" is a pill segmented control (44px min height, selected = accent fill) above one glass panel; panel swap animation only when motion is allowed. Items use a small green dot marker, not numbers, because the frameworks are not sequences.
