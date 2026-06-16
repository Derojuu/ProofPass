# Pawns.app — Next.js replica

Component-based replica of [pawns.app](https://pawns.app/), built from the saved SingleFile HTML in `../public/` and live site structure.

## Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4** (design tokens in `globals.css`)
- **pnpm**

## Run

```bash
cd pawns-app
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project layout

```
src/
  app/              # layout, page, globals
  components/
    layout/         # Header, Footer, MobileBanner
    sections/       # Hero, payouts, features, FAQ, etc.
    ui/             # SignUpButton
  lib/
    assets.ts       # /public/pawns paths
    constants.ts    # copy, nav, reviews, FAQ
    earnings.ts     # calculator logic
public/pawns/       # extracted images (see scripts)
```

## Assets

Re-extract from the saved HTML:

```bash
python ../scripts/extract_pawns_from_html.py
```

Analyze structure:

```bash
python ../scripts/analyze_pawns_html.py
```

## Notes

- Sign-up links point to the real `link.pawns.app` URLs.
- Interactive pieces: earnings sliders, FAQ accordion, safety tab switcher, reviews carousel, auto-scrolling payouts strip.
- Some hero game thumbnails use gradient placeholders; full game art is embedded as base64 in the source HTML and can be extracted with a targeted script if needed.
