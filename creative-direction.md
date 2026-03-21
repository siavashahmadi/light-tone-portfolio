# SIAVASH — Portfolio Creative Direction v2

> *"A friend's apartment that's weirdly well-designed, where everything is intentionally raw but somehow inviting, there's a joke on the wall, and the host is funnier than you expected."*

---

## The Concept: Warm Brutalism

This is **brutalism that smiles** — the structural honesty and exposed-seams philosophy of brutalist design, but wrapped in warmth, daylight, and personality. Think of a sun-lit concrete loft with nice plants, a Dieter Rams shelf, and a sticky note on the fridge that says something funny.

The site should feel like walking into Siavash's place. The bones are raw — you can see the grid, the structure is exposed, the type is utilitarian. But it's not cold. It's warm cream walls instead of dark voids. It's a space where someone clearly *lives* — where personality bleeds through the minimalism. There's something playful in the corner you want to touch.

### Core Identity
- **Builder first** — "I make things because I can't NOT make things"
- **Polymath energy** — refuses to be one thing, and that's the point
- **Self-aware humor** — breaks the 4th wall, acknowledges the absurdity of portfolio websites
- **Culturally layered** — Iranian-American, and that duality is a design element, not a footnote

### Core Tensions (These Make It Special)
- **Raw structure + warm materials** — brutalist grid, cream palette
- **Serious craft + playful voice** — the work is impressive, the tone is human
- **Minimal + alive** — DONDA-level restraint, but with interactive moments that surprise
- **Western monospace + Persian calligraphy** — two scripts, two cultures, one person

### The Signature Moment
An interactive toy in the hero — something visitors can drag, poke, or play with. It's unexpected, it's delightful, and it immediately says "this person doesn't take themselves too seriously." Below it, a deadpan tagline lands like a punchline. Together they communicate everything: this is someone technical enough to build this, creative enough to think of it, and human enough to make you smile.

**This is what people remember 5 minutes later.**

---

## Voice & Tone

The site has a **voice**. It's not a corporate portfolio — it talks to you.

### Personality: Self-Aware, Meta, Deadpan Warm
The site occasionally breaks the 4th wall. It knows it's a portfolio website. It knows that's kind of absurd. Little moments of text commentary throughout — never forced, never too much, but enough to make it feel alive and human.

### Example Voice Moments:
- Hero tagline: *"Making things nobody asked for since '99."*
- Section transition: *"Oh, you're still here? Cool. Here's what I've built."*
- Empty state / placeholder: *"This section is under construction. Like most of my side projects."*
- Footer: *"You scrolled all the way down. That either means you're interested or you're procrastinating. Either way, let's talk."*
- Photo section intro: *"Sometimes I point a camera at things."*
- Resume section: *"The formal stuff, for the formal people."*

**Rules:**
- Never more than one joke per section. Restraint is what makes it land.
- The humor is in the *contrast* with the brutalist design. Raw, minimal layout + warm, self-aware copy.
- Nothing cringe. Nothing try-hard. If it wouldn't make a friend chuckle, cut it.

---

## Design Tokens

### Color Palette: Warm Light + Dark Accents

This is a **light site** — warm cream and off-whites dominate. Dark charcoal provides contrast and structure. One warm accent color used sparingly for interactive and emphasis moments.

```
/* Surfaces */
--surface-primary:    #FAF7F2;      /* warm cream — main background */
--surface-secondary:  #F2EDE5;      /* slightly darker cream — card/section bg */
--surface-tertiary:   #E8E2D9;      /* warm stone — subtle dividers, borders */
--surface-inverse:    #1C1917;      /* dark charcoal — dark blocks, footer, contrast sections */

/* Text */
--text-primary:       #1C1917;      /* near-black — headings, primary text */
--text-secondary:     #57534E;      /* warm gray — body text, descriptions */
--text-tertiary:      #A8A29E;      /* muted — captions, labels, metadata */
--text-inverse:       #FAF7F2;      /* cream — text on dark backgrounds */

/* Accent — the ONE color, used with intention */
--accent:             #D4775B;      /* warm terracotta/rust — links, interactive, hover states */
--accent-hover:       #C06848;      /* darker on hover */
--accent-subtle:      #D4775B15;    /* at ~8% opacity — background tints */
--accent-glow:        #D4775B33;    /* at ~20% — soft focus rings, glows */

/* Structure (the exposed brutalist bones) */
--grid-line:          #E8E2D9;      /* visible grid/structure lines */
--grid-line-strong:   #D4CFC7;      /* more prominent structural elements */
--border:             #D4CFC7;      /* card borders, dividers */
--border-strong:      #1C191720;    /* dark at 12% — heavier dividers */

/* Farsi Decorative */
--farsi-color:        #1C191708;    /* charcoal at ~3% — elegant, barely-there */
--farsi-hover:        #D4775B12;    /* accent tint on interaction */

/* Interactive Toy (Hero) */
--toy-fill:           #1C1917;      /* dark objects against cream bg */
--toy-accent:         #D4775B;      /* accent color for interactive states */
--toy-shadow:         #1C191712;    /* subtle drop shadows */
```

### Typography

**Primary — Monospace (the brutalist backbone):**
- `JetBrains Mono` — body text, navigation, labels, project descriptions
- Weights: 300 (light, body), 400 (regular, UI), 700 (bold, emphasis)
- The monospace is what keeps this feeling "built" and structural even with the warm palette

**Display — For "SIAVASH" and section headers:**
- `Space Grotesk` or `Instrument Sans` — a geometric sans-serif with personality
- Used at large sizes (6-12vw) with generous letter-spacing (0.05-0.15em)
- Provides warmth and character that pure monospace can't
- ALTERNATE OPTION: Keep monospace for everything — commit to one voice. This is a decision for implementation.

**Farsi — Elegant, Decorative:**
- `Vazirmatn` (Google Fonts, supports Persian script)
- Used as large, elegant background elements — NOT fragmented or glitched
- Think: beautiful calligraphic forms floating at very low opacity
- Should feel like watermarks on handmade paper — organic, cultured, intentional
- Opacity: 3-8%, with very slow parallax drift on scroll

**Voice Text — For the meta/humor moments:**
- `JetBrains Mono` italic — same font, but italic distinguishes the "voice" from the data
- Used for taglines, quips, section intros, footer copy
- Slightly larger than body text, with extra line-height for breathing room

**Scale & Rhythm:**
```
--text-xs:    clamp(0.65rem, 0.6rem + 0.25vw, 0.75rem);
--text-sm:    clamp(0.8rem, 0.75rem + 0.25vw, 0.875rem);
--text-base:  clamp(0.9rem, 0.85rem + 0.25vw, 1rem);
--text-lg:    clamp(1.1rem, 1rem + 0.5vw, 1.25rem);
--text-xl:    clamp(1.5rem, 1.2rem + 1.5vw, 2.5rem);
--text-2xl:   clamp(2rem, 1.5rem + 2.5vw, 4rem);
--text-hero:  clamp(3rem, 2rem + 5vw, 8rem);
--text-farsi: clamp(5rem, 4rem + 10vw, 18rem);  /* decorative scale */
```

### Spacing

Generous. The "well-designed apartment" breathes. Nothing feels cramped.
```
--space-xs:    0.5rem;
--space-sm:    1rem;
--space-md:    2rem;
--space-lg:    4rem;
--space-xl:    8rem;
--space-2xl:   12rem;
--section-gap: clamp(6rem, 5rem + 8vw, 14rem);
```

---

## Architecture

### Tech Stack
- **Astro** — static site, island architecture for the interactive hero toy
- **Pure CSS** — custom properties, no Tailwind (hand-crafted brutalist layouts)
- **Vanilla JS** — scroll reveals, hover interactions, lightbox
- **Canvas API or lightweight physics lib** — for the interactive hero toy (matter.js if physics needed, otherwise pure Canvas/SVG)
- **Intersection Observer** — scroll-triggered reveals

### File Structure
```
src/
├── components/
│   ├── HeroToy.astro              # interactive toy + tagline
│   ├── FarsiWatermark.astro        # decorative Farsi background element
│   ├── SectionIntro.astro          # section label + optional quip
│   ├── ProjectSlab.astro           # project display block
│   ├── PhotoStrip.astro            # photography horizontal scroll
│   ├── PhotoLightbox.astro         # fullscreen photo viewer
│   ├── ResumeBlock.astro           # resume section
│   ├── ExperienceEntry.astro       # single role entry
│   ├── SkillCluster.astro          # grouped skill display
│   ├── GridLines.astro             # visible structural grid (decorative)
│   ├── ContactBlock.astro          # email + links
│   └── Footer.astro                # footer with personality
├── data/
│   ├── projects.json
│   ├── resume.json
│   └── photos.json
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   └── index.astro
├── scripts/
│   ├── hero-toy.js                 # interactive toy logic
│   ├── scroll-reveal.js            # intersection observer
│   ├── photo-lightbox.js           # lightbox open/close
│   └── farsi-parallax.js           # subtle parallax on Farsi elements
└── styles/
    ├── tokens.css                  # all design tokens
    ├── reset.css                   # minimal reset
    ├── global.css                  # base styles, fonts, grid
    ├── hero.css                    # hero section styles
    └── sections.css                # all content section layouts
```

---

## Sections (Scroll Order)

### 1. HERO — The Interactive Toy (100vh)

**The Experience:**
Visitors land on a warm cream canvas. "SIAVASH" is displayed huge — the name IS the page. And somewhere in or around the name, there's **something interactive**. Something that invites you to play.

**Toy Concepts (pick one during implementation — start with the strongest):**

**Option A — Letter Physics:**
The letters of "SIAVASH" are individual physics objects. You can grab them, drag them, toss them. They collide with each other, bounce off the edges of the viewport, and slowly settle back into place. Like fridge magnets on a warm cream fridge. Behind the letters, سیاوش (the Farsi version) sits at low opacity — a watermark that doesn't move. The playful English letters bouncing over the elegant, still Persian script is the whole concept in one image.

**Option B — Magnetic Cursor:**
"SIAVASH" in massive type, centered. As you move your cursor, the letters subtly repel or attract — like they're magnetized. Move fast and they scatter. Stay still and they drift back. It's calming and addictive. On mobile: tilt/accelerometer or touch-drag instead.

**Option C — Shape Playground:**
A cluster of geometric shapes (circles, rectangles, triangles) in --text-primary color sit around/behind the name. You can drag them, stack them, rearrange them. They're like desk toys. The name stays fixed, the shapes are the play. This is simpler to implement but still delightful.

**Below the toy, the tagline:**
```
Making things nobody asked for since '99.
```
Set in monospace italic, --text-secondary color. Fades in ~1s after page load with a subtle opacity transition. No other text. No "scroll down" arrow. No explanation. The toy and the tagline are the entire hero.

**Technical Notes:**
- Canvas-based or SVG + JS (depending on chosen concept)
- Target 60fps on desktop, graceful fallback on mobile
- On mobile: touch-drag replaces cursor. If physics-based, reduce object count.
- `prefers-reduced-motion`: letters/shapes are static, no physics. Just the name and tagline.
- The hero should feel like a fidget toy on your desk — you play with it for 5 seconds, smile, then scroll.

### 2. ABOUT (Short)

A brief grounding section after the playful hero. This is where personality meets credibility.

**Layout:** Generous whitespace. Text on one side, a Farsi watermark drifting on the other.

**Content:**
```
Software engineer with 5+ years of experience.
Builder of things that sometimes work.
Iranian-American, based in Georgia.

Currently building MaxiLev, tinkering with home servers,
and learning to read the language I already speak.
```

That last line about Farsi is the kind of personal detail that makes someone feel like they *know* you. It's specific, it's real, and it connects to the Farsi design elements throughout the site.

**Design:**
- "About" label in monospace: `about` (lowercase, no numbering — this isn't a military operation anymore)
- Body text in JetBrains Mono 300, comfortable line-height (1.7+)
- A large Farsi watermark (a fragment of your name or a Persian word) floats at 3-5% opacity behind or beside the text
- The visible grid lines run behind this section — the structure is exposed

### 3. PROJECTS

**Section label:** `projects`
**Section quip (italic):** *"Oh, you're still here? Cool. Here's what I've built."*

**Layout: Asymmetric Slabs**
Projects are displayed as large, full-width horizontal blocks — NOT a card grid. Think of it like pages in a lookbook. Each project gets breathing room.

**Each Project Slab Contains:**
- Project name (large, bold, --text-primary)
- One-line description (--text-secondary)
- Tech stack as inline text: `react / typescript / algorithms` (monospace, --text-tertiary, slash-separated — no pills, no badges)
- A project screenshot or visual — slightly muted (CSS filter: saturate(0.85)) with a subtle warm overlay
- A link: `view project →` in --accent color, underline on hover

**Layout per slab — asymmetric, alternating:**
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   DECIPHER                                              │
│   Rubik's cube timer and solve analyzer                 │
│   react / typescript / algorithms                       │
│                                                         │
│   [screenshot/visual takes up ~50% right side]          │
│                                              view →     │
│                                                         │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                                                         │
│   [screenshot/visual takes up ~50% left side]           │
│                                                         │
│                                    MAXILEV              │
│                    Interview strategy platform          │
│             react / python / fastapi / supabase         │
│                                              view →     │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

Text and image alternate sides. On mobile, everything stacks vertically (image on top, text below).

**Projects to Feature:**
1. **Decipher** — Rubik's Cube Timer & Solve Analyzer
2. **MaxiLev** — Interview Strategy Coordination Platform
3. **Habit Tracker** — Personal productivity app (self-hosted)
4. Add more later — the JSON structure makes this trivial

**Interactions:**
- Each slab fades in on scroll (translate-up 20px + opacity, staggered 100ms between elements within a slab)
- Project screenshots have a subtle scale(1.02) on slab hover — barely perceptible, just enough to feel alive
- `view →` link gets --accent color and underline on hover

### 4. PHOTOGRAPHY

**Section label:** `photography`
**Section quip (italic):** *"Sometimes I point a camera at things."*

**Layout: Horizontal Scroll Strip**
A film-strip-style horizontal scroll container. NOT a grid. This feels more editorial, more intentional — like flipping through a zine.

**Design:**
- Photos in a single horizontal row, overflowing the viewport
- Each photo is ~60-70vh tall on desktop, maintains aspect ratio
- Subtle rounded corners (4-8px) — keeps the warmth, avoids sharp brutalist edges
- Slight gap between photos (--space-md)
- On hover: photo scales very slightly (1.01) and shadow deepens
- Click: opens lightbox (cream overlay at 95% opacity, photo centered, click-outside or ESC to close)
- On mobile: natural horizontal scroll with snap points (scroll-snap-type: x mandatory)

**Photos:**
Include 4-6 of your best. Variety of subjects. These are placeholder-ready — just put dimensions and alt text in photos.json.

### 5. RÉSUMÉ

**Section label:** `experience`
**Section quip (italic):** *"The formal stuff, for the formal people."*

**Layout: Clean Blocks, Not a Timeline**
Forget vertical timelines — they're overdone and feel corporate. Instead, each role is a **clean, stacked block** with generous spacing. Think of it like reading a well-typeset book — the information hierarchy does the work.

**Each Experience Entry:**
```
SOFTWARE ENGINEER                                    2022 — 2024
Company Name

Built distributed systems, designed APIs,
led migration from monolith to microservices.

python / fastapi / postgresql / redis / docker
```

**Design:**
- Role title in bold monospace, uppercase, --text-primary
- Date range aligned right on the same line, --text-tertiary
- Company name on next line, --text-secondary
- Description paragraph in regular weight, comfortable reading width (max 65ch)
- Tech stack in --text-tertiary, slash-separated (same format as projects)
- Entries separated by a thin rule (1px --border) or generous whitespace
- Each entry fades in on scroll

**Skills Section:**
Below experience. Grouped logically, displayed as clean text clusters:

```
LANGUAGES         Python, TypeScript, JavaScript, SQL
FRAMEWORKS        React, Astro, FastAPI, Next.js
INFRASTRUCTURE    Docker, Linux, Nginx, Redis, Supabase
PRACTICES         System Design, API Architecture, CI/CD
CURRENTLY         Farsi (reading/writing), ML/AI Engineering
```

The "CURRENTLY" line with Farsi is a nice touch — it shows growth and connects to the cultural design elements.

**Download Button:**
A simple, well-designed button:
`↓ Download Resume`
Monospace, --text-primary with --border outline. On hover: fills with --accent, text goes --text-inverse. Smooth 200ms transition.

### 6. CONTACT / FOOTER

**No section label. The footer IS the contact section.**

**Layout:** Switches to --surface-inverse (dark charcoal) background. This contrast shift after all the cream signals "we're at the end" and makes it feel like a distinct space — the back of the apartment, where the real talk happens.

**Content:**
```
SIAVASH

Let's build something.
Or just say hey.

email       siavash@[domain]
github      github.com/[handle]
linkedin    linkedin.com/in/[handle]

—

You scrolled all the way down.
That either means you're interested
or you're procrastinating.
Either way — let's talk.

© 2026
```

**Design:**
- "SIAVASH" in display font, large but not hero-sized
- Links in --text-inverse with --accent underline on hover
- The closing quip in italic monospace, --text-tertiary (on dark bg, this would be a muted light tone)
- Generous padding top and bottom (--space-2xl)
- A Farsi watermark element at low opacity — the last whisper of the cultural layer

---

## Decorative & Interactive Elements

### Visible Grid Lines
Faint structural grid lines visible in the background throughout the site — like the exposed beams in a loft. These run vertically (and optionally horizontally at section breaks). Color: --grid-line. They reinforce the "brutalist bones" concept while the warm palette provides the "warmth on top."

### Farsi Watermarks
Large-scale Farsi calligraphy positioned throughout the page as slow-parallax background elements. NOT fragmented, NOT glitched — these should feel **elegant and organic**, like watermarks on expensive paper or calligraphy practice that bled through from the other side.

- Use سیاوش (your name) and/or fragments of Persian words
- Font: Vazirmatn at decorative scale (--text-farsi)
- Opacity: 3-8% — subtle enough to be atmospheric, visible enough to notice
- Positioned off-center, sometimes partially clipped by viewport edges
- Slow parallax: translate slightly on scroll (transform: translateY with a 0.1-0.2 multiplier)
- 2-3 instances throughout the full page, placed to complement section layouts

### Scroll Reveals
Content fades in as it enters the viewport. Keep it subtle — this isn't a magic show.
- Transform: translateY(20px) → translateY(0), opacity: 0 → 1
- Duration: 500ms, easing: cubic-bezier(0.25, 0.1, 0.25, 1)
- Stagger: 80ms delay between sibling elements
- Intersection Observer, threshold: 0.15
- Only triggers once (no re-animation on scroll back up)

### Hover Micro-interactions
Keep these small and warm:
- Links: color transition to --accent + underline slides in (left to right, via background-size or pseudo-element)
- Project slabs: image scale(1.02), shadow deepens
- Download button: bg fill transition
- NO glitch effects, NO RGB splits, NO cursor replacement — those belonged to the old direction

---

## Responsive Strategy

### Desktop (1200px+)
Full experience. Interactive hero toy, asymmetric project slabs, horizontal photo strip with overflow, Farsi watermarks, visible grid lines.

### Tablet (768-1199px)
Hero toy: touch-based interaction. Project slabs: less asymmetric, images may sit above text. Photo strip: horizontal scroll with scroll-snap. Farsi watermarks scale down.

### Mobile (< 768px)
- Hero toy: simplified interaction (touch-drag, or simplified physics with fewer objects). Still playful, just lighter.
- Name scales down but stays prominent
- Project slabs: fully stacked (image, then text)
- Photo strip: horizontal scroll with snap (natural mobile pattern)
- Farsi watermarks: fewer, smaller, still present
- Grid lines: hidden (too noisy at small sizes)
- All spacing reduces proportionally

### prefers-reduced-motion
- Hero toy: static arrangement, no physics/animation, still visually interesting
- Scroll reveals: instant (no transition)
- Parallax: disabled (Farsi watermarks are static)
- Hover transitions: instant
- Photo lightbox: instant open/close (no fade)

---

## Performance Notes

- **Fonts:** Preload JetBrains Mono 300/400/700, Vazirmatn, and display font (if using a separate one). `font-display: swap`.
- **Images:** Astro's built-in `<Image />` for automatic WebP/AVIF conversion and responsive sizing. Lazy load everything below hero.
- **Hero Toy:** requestAnimationFrame loop, paused when tab not visible. Keep physics calculations minimal. If using matter.js, tree-shake aggressively.
- **Target:** 95+ Lighthouse performance (light sites are inherently faster than dark ones with particles), 100 accessibility.

---

## Accessibility

Non-negotiable, even with the playful aesthetic:
- All text meets WCAG AA contrast (verify --text-secondary on --surface-primary especially)
- Farsi watermarks: `aria-hidden="true"` (purely decorative)
- Hero toy: must be keyboard-accessible OR have an aria-label describing the content. Tab past it to reach the tagline and nav.
- Photo lightbox: keyboard-navigable (ESC to close, focus trap when open)
- Visible focus indicators on all interactive elements (--accent outline, 2px offset)
- Semantic HTML: proper heading hierarchy, landmark regions, alt text on all images
- Footer links: clear, descriptive text (not just icons)

---

## Implementation Order

1. **Scaffold**: `npm create astro@latest`, directory structure, install dependencies
2. **Tokens + Global Styles**: tokens.css, reset.css, global.css, font loading
3. **BaseLayout**: meta tags, OG image, global structure, grid lines
4. **Hero**: interactive toy (start with simplest viable option — e.g., letter physics or magnetic cursor), tagline, responsive behavior
5. **About**: text block, Farsi watermark placement
6. **Projects**: slab layout, project data JSON, alternating asymmetry, scroll reveals
7. **Photography**: horizontal strip, lightbox, scroll snap
8. **Résumé**: clean blocks, skills clusters, download button
9. **Contact/Footer**: dark section, links, closing quip
10. **Polish**: responsive testing at 375/768/1024/1440px, accessibility audit, Lighthouse, reduced motion

---
