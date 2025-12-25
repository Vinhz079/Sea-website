# Project Requirements

## 1. Project Overview

**What:** An immersive, educational landing page about the ocean, designed to inspire awareness and action for ocean conservation.

**Who:** Target audience includes:
- Students (15–25 years) interested in science, environment, and marine biology
- Nature lovers and ocean travelers
- Content creators, designers, developers seeking visual inspiration
- Communities concerned about climate change and environmental conservation
- Educational and non-profit organizations

**Goal:** Create an emotional, informative experience that encourages users to:
- Learn more about the ocean
- Subscribe to newsletter
- Join conservation campaigns
- Share ocean protection messages
- Support or donate (if applicable)

**Additional Requirements:**
- Fully responsive design
- Fast loading performance

---

## 2. Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework with App Router for SSR/SSG |
| **React** | UI component library |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Utility-first CSS framework |
| **Framer Motion** | Smooth animations and transitions |
| **Three.js** | 3D effects and immersive visuals (Hero section) |
| **GSAP** | Advanced animations and scroll effects |
| **React Hook Form** | Form handling (newsletter, CTAs) |

---

## 3. Dependencies

### Core
- `next@^14.0.0`
- `react@^18.0.0`
- `react-dom@^18.0.0`
- `typescript@^5.0.0`

### Styling & UI
- `tailwindcss@^3.4.0`
- `framer-motion@^10.16.0`
- `lucide-react@^0.294.0` (icons)

### Animation & Effects
- `three@^0.158.0`
- `@react-three/fiber@^8.15.0`
- `gsap@^3.12.0`

### Forms & Utilities
- `react-hook-form@^7.48.0`
- `zod@^3.22.0` (validation)

---

## 4. Design System

**Reference:** See [`STYLE_GUIDE.md`](./STYLE_GUIDE.md) for complete design specifications including:
- Color palette (CSS variables)
- Typography system (Playfair Display, Inter, Cinzel)
- Component patterns (buttons, cards, inputs, links)
- Visual effects (gradients, glows, blur, parallax)
- Spacing & layout guidelines
- Motion & animation principles

**Do NOT duplicate** – always reference the style guide for design decisions.

---

## 5. Page Sections

| # | Section | Description | Spec File |
|---|---------|-------------|-----------|
| 0 | Design Moodboard | Visual inspiration and aesthetic direction | [`website-section/0-design-moodboard.md`](../website-section/0-design-moodboard.md) |
| 1 | Hero Section | Emotional headline with fullscreen ocean video/3D effect | [`website-section/1-Hero-section.md`](../website-section/1-Hero-section.md) |
| 2 | The Ocean at a Glance | Key statistics with surface-to-depth transition | [`website-section/2-The-ocean-at-a-Glance-section.md`](../website-section/2-The-ocean-at-a-Glance-section.md) |
| 3 | Why the Ocean Matters | Storytelling about ocean's role in climate and life | [`website-section/3-Why-the-Ocean-Matters-section.md`](../website-section/3-Why-the-Ocean-Matters-section.md) |
| 4 | Life Beneath the Surface | Marine biodiversity showcase | [`website-section/4-Life-Beneath-the-Surface-section.md`](../website-section/4-Life-Beneath-the-Surface-section.md) |
| 5 | Threats to the Ocean | Environmental challenges (serious but not pessimistic tone) | [`website-section/5-Threats-to-the-Ocean-section.md`](../website-section/5-Threats-to-the-Ocean-section.md) |
| 6 | What Can We Do? | Individual actions and community involvement | [`website-section/6-What-Can-We-Do-section.md`](../website-section/6-What-Can-We-Do-section.md) |
| 7 | Join the Movement | CTA section with newsletter signup | [`website-section/7-Join-the-Movement-section.md`](../website-section/7-Join-the-Movement-section.md) |
| 8 | Footer | Project info, links, social, credits, legal | [`website-section/8-Footer-section.md`](../website-section/8-Footer-section.md) |

---

## 6. File Structure

```
/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page (sections 1-8)
│   └── globals.css        # Global styles + CSS variables
├── components/            # React components
│   ├── sections/         # Page sections (Hero, Footer, etc.)
│   ├── ui/               # Reusable UI components
│   └── effects/          # 3D/animations (Three.js, GSAP)
├── lib/                  # Utilities
│   ├── utils.ts          # Helper functions
│   └── constants.ts      # Constants & config
├── public/               # Static assets
│   ├── images/          # Images
│   ├── videos/          # Video files
│   └── fonts/           # Custom fonts (if self-hosted)
├── website-guidelines/   # Project documentation
└── website-section/      # Section specifications
```

---

## 7. Responsive Requirements

Breakpoints (from `STYLE_GUIDE.md`):

| Breakpoint | Value | Device |
|------------|-------|--------|
| `sm` | 640px | Mobile |
| `md` | 768px | Tablet |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Large Desktop |
| `2xl` | 1536px | Extra Large |

**Guidelines:**
- Mobile-first approach
- Grid layouts collapse to single column below `md`
- Section padding scales down on mobile (min 48px vertical)
- Typography scales responsively
- Images/videos optimize per breakpoint

---

## Notes

- This is an **overview document** – detailed specs are in section files and `STYLE_GUIDE.md`
- Setup steps and implementation tasks are documented separately (not in this file)
- All design decisions should reference `STYLE_GUIDE.md` for consistency
- Keep the ocean theme consistent: deep, immersive, calm, mysterious, premium

