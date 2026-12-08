# Test report

## Step 00
**Status: NOT VERIFIED.** The code was written in an environment without internet access, so `npm install`, `npm run build` and browser tests could not be run. Nothing below is claimed as passed.

| Check | Result |
|---|---|
| `npm install` | Not run |
| `npm run build` (tsc + vite) | Not run |
| Desktop layout (≥1080px) | Not run |
| Tablet layout | Not run |
| Mobile layout, no horizontal overflow | Not run |
| Language switch + persistence | Not run |
| Theme toggle + persistence | Not run |
| Mobile menu open/close/Esc | Not run |
| Keyboard navigation + focus ring | Not run |
| Reduced-motion behaviour | Not run |

## To verify (first thing to do on your machine)
```bash
npm install && npm run build && npm run dev
```
Then check each row above and send me any error text so I can fix it.

## Step 01
**Status: NOT VERIFIED** (no internet in the build environment, so no install, build or browser run).
Static check done: English and Bengali dictionaries have identical keys, and every key used in `Home.tsx` exists.
Still to check in a browser: hero at 360px, 768px and 1280px; no horizontal overflow; portrait not cropped badly; card links open the right pages; both languages; both themes.

## Step 03
**Status: NOT VERIFIED** (no internet in the build environment).
Static check: en/bn key parity and keys used by `Education.tsx`.
Still to check in a browser: timeline at 360px, 768px, 1280px; sticky intro on desktop; no horizontal overflow; both languages and themes; link to Veterinary journey.

## Step 04
**Status: NOT VERIFIED** (no internet in the build environment, so no install, build or browser run).
Static checks done: English and Bengali dictionaries have identical keys (133 each); every key used by `VeterinaryJourney.tsx`, including the dynamic framework keys, exists in both. A TypeScript pass showed no errors specific to the new logic; the remaining errors came from React/Vite type packages not being installed here, so it is not a real typecheck.
Still to check in a browser: tabs by mouse, touch and keyboard (Arrow, Home, End); focus ring on tabs; panel content changes per tab in both languages; layout at 360px, 768px, 1280px; no horizontal overflow; both themes; reduced-motion shows no panel animation; link to Teaching journey.
