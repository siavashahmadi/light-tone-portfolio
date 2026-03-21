# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Siavash's personal portfolio — a single-page Astro site with a "warm brutalism" aesthetic. Light cream palette, monospace typography, exposed grid structure, one terracotta accent color, and an interactive physics toy in the hero. The site has a self-aware, deadpan-warm voice that breaks the 4th wall.

Read `creative-direction.md` for the full design spec — it is the source of truth for all visual, tonal, and architectural decisions.

## Stack

- **Astro** (static site, island architecture for interactive components)
- **Pure CSS** with custom properties — no Tailwind, no CSS frameworks
- **Vanilla JS** — no React/Vue/etc except where Astro islands require it
- **Canvas API or matter.js** — for the interactive hero toy
- **Fonts**: JetBrains Mono (body), Space Grotesk or Instrument Sans (display), Vazirmatn (Farsi decorative)

## Commands

```bash
npm install              # install dependencies
npm run dev              # dev server (localhost:4321)
npm run build            # production build to dist/
npm run preview          # preview production build
```

## Architecture

Single-page app (`src/pages/index.astro`) with section components assembled in scroll order:

1. **HeroToy** — interactive toy (letter physics/magnetic cursor/shape playground) + tagline
2. **About** — short bio with Farsi watermark
3. **Projects** — asymmetric slabs from `src/data/projects.json`
4. **Photography** — horizontal scroll strip with lightbox, data from `src/data/photos.json`
5. **Résumé** — experience blocks + skill clusters from `src/data/resume.json`
6. **Contact/Footer** — dark inverse section

Layout: `src/layouts/BaseLayout.astro` wraps everything with meta tags, font loading, and grid lines.

Styles split into: `tokens.css` (design tokens), `reset.css`, `global.css` (base + fonts + grid), `hero.css`, `sections.css`.

Scripts split into: `hero-toy.js`, `scroll-reveal.js`, `photo-lightbox.js`, `farsi-parallax.js`.

## Key Design Rules

- **One accent color only**: `--accent: #D4775B` (terracotta). Used for links, interactive states, hover. Never introduce additional colors.
- **Warm cream palette**: `--surface-primary: #FAF7F2`. This is a light site — no dark mode.
- **Monospace is the default voice**: JetBrains Mono for all body/UI text. Display font only for "SIAVASH" and section headers. Italic monospace for the site's "voice" (quips, taglines).
- **No pills, no badges, no card grids**: Tech stacks are inline slash-separated text. Projects are full-width slabs, not cards.
- **One joke per section max**. Restraint is what makes it land.
- **Farsi elements are decorative only**: `aria-hidden="true"`, 3-8% opacity, slow parallax. They should feel like watermarks on handmade paper — never fragmented or glitched.
- **No glitch effects, RGB splits, or cursor replacements**. Micro-interactions are small and warm.

## Scroll Reveals

All content uses Intersection Observer with consistent parameters:
- `translateY(20px)` → `translateY(0)`, `opacity: 0` → `1`
- Duration 500ms, easing `cubic-bezier(0.25, 0.1, 0.25, 1)`
- Stagger 80ms between siblings, threshold 0.15
- Trigger once only (no re-animation on scroll back)

## Responsive Breakpoints

- Desktop: 1200px+ (full experience)
- Tablet: 768–1199px (touch interactions, less asymmetry)
- Mobile: <768px (stacked layouts, simplified hero, no grid lines)
- Always respect `prefers-reduced-motion` — disable physics, parallax, transitions

## Accessibility

- WCAG AA contrast minimum on all text
- Keyboard-accessible hero toy (or proper aria-label + skip)
- Photo lightbox: focus trap, ESC to close
- Semantic HTML: proper heading hierarchy, landmark regions
- Visible focus indicators using `--accent` outline

## Performance

- Preload fonts with `font-display: swap`
- Use Astro's `<Image />` for automatic format conversion and lazy loading
- Hero toy: `requestAnimationFrame` loop, paused when tab not visible
- Target: 95+ Lighthouse performance, 100 accessibility
