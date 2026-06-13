# Backend Nexus — Portfolio of Muhammad Farhan

Cinematic, dark-mode-only portfolio for a UK-based Senior Backend Engineer.
Built with Next.js 15 (App Router, Turbopack), TypeScript, Tailwind CSS v4,
Framer Motion and Lenis smooth scrolling. Fully static export-friendly —
no server runtime required.

## Getting started

Requires Node ≥ 18.18 (developed on Node 22):

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```

> Don't run `npm run build` while the dev server is running — both write to
> `.next/` and the dev server will start returning 500s. If that happens:
> stop the dev server, `rm -rf .next`, and start it again.

## Docker

Multi-stage build producing a ~337 MB image that runs the standalone Next.js
server as a non-root user with a container healthcheck:

```bash
docker compose up --build   # or: docker build -t backend-nexus . && docker run -p 3000:3000 backend-nexus
```

> **CV download:** drop your CV at `public/Muhammad-Farhan-CV.pdf`
> (the path is configured in `constants/data.ts` → `PROFILE.cvPath`).

## Architecture

```
app/                  App Router entry: layout (fonts, SEO, JSON-LD), page, theme CSS
components/
  providers/          SmoothScroll (Lenis)
  effects/            ParticleField (mouse-reactive canvas), CursorGlow, Ambient orbs
  diagrams/           Shared animated-SVG primitives + playground scenes
  ui/                 Reveal, TiltCard, MagneticButton, Counter, SectionHeading
sections/             One component per page section (Hero … Contact)
hooks/                usePrefersReducedMotion
constants/data.ts     All content — profile, projects, timeline, stack, testimonials
types/                Shared TypeScript interfaces
utils/                Terminal command interpreter
```

All copy and data live in `constants/data.ts` — edit content without touching
components.

## Design system

- **Palette:** deep navy `#030712`/`#0a0f1f`, violet `#a78bfa`, electric blue
  `#60a5fa`, cyan `#22d3ee` — defined as Tailwind v4 `@theme` tokens.
- **Type:** Space Grotesk (display), Inter (body), JetBrains Mono (code),
  self-hosted via `next/font`.
- **Motion:** scroll-driven reveals, parallax hero, 3D tilt cards, magnetic
  buttons, orbiting tech galaxy, animated SVG request flows. Everything
  respects `prefers-reduced-motion`.

### Brand

The logo (`public/logo.svg`, also the favicon via `app/icon.svg`) is a
terminal-prompt mark (`>_`) on a rounded gradient tile.

- **Primary gradient:** indigo `#6366F1` → `#4F8DF9` → cyan `#22D3EE` at 135°
- **Mark ink:** `#F8FAFF` (near-white)
- **Support accent:** violet `#A78BFA`
- **Anchors:** dark `#030712`, light `#F5F6FB`
- **Monochrome fallbacks:** `#E7ECF6` on dark surfaces, `#19213D` on light
- Minimum size 16px; the chevron + cursor must stay legible — don't add detail
  inside the tile.

## Performance & accessibility

- Static prerender, ~187 kB first-load JS, zero runtime data fetching.
- Canvas effects cap device-pixel-ratio at 2 and pause for reduced motion.
- Semantic landmarks, skip link, focus-visible states, `aria-label`s on all
  diagrams, keyboard-accessible galaxy and terminal.
- SEO: Open Graph + Twitter cards, `Person` JSON-LD, en-GB locale.
