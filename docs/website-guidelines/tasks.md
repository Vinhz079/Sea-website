# Project Tasks

> **Reference:** See [`PROJECT_REQUIREMENTS.md`](./PROJECT_REQUIREMENTS.md) for project overview and [`STYLE_GUIDE.md`](./STYLE_GUIDE.md) for design specifications.

---

## Phase 1: Project Setup

### Initialization
- [x] Initialize Next.js 14 project with TypeScript
- [x] Configure ESLint and Prettier
- [x] Set up Git repository and `.gitignore`

### Dependencies
- [x] Install core dependencies (`next`, `react`, `react-dom`, `typescript`)
- [x] Install styling dependencies (`tailwindcss`, `framer-motion`, `lucide-react`)
- [x] Install animation dependencies (`three`, `@react-three/fiber`, `gsap`)
- [x] Install form dependencies (`react-hook-form`, `zod`)

### Project Structure
- [x] Create `app/` directory structure (`layout.tsx`, `page.tsx`, `globals.css`)
- [x] Create `components/` directory structure (`sections/`, `ui/`, `effects/`)
- [x] Create `lib/` directory (`utils.ts`, `constants.ts`)
- [x] Create `public/` directory structure (`images/`, `videos/`, `fonts/`)

### Configuration Files
- [x] Configure `tailwind.config.js` with custom theme (colors, fonts, breakpoints)
- [x] Configure `tsconfig.json` with strict mode
- [x] Set up `next.config.js` for image optimization and performance
- [ ] Create `.env.local` template (if needed for API keys)

### Global Styles & Design System
- [x] Set up CSS variables in `globals.css` (colors, typography, spacing from `STYLE_GUIDE.md`)
- [x] Import Google Fonts (Playfair Display, Inter, Cinzel)
- [x] Create base typography classes (headline-hero, headline-section, body-base, etc.)
- [x] Create utility classes for gradients, glows, blur effects
- [x] Set up responsive breakpoints in Tailwind config
- [x] Add `prefers-reduced-motion` media query support

### Base Components
- [x] Create `Button` component (primary, secondary, ghost variants)
- [x] Create `Card` component (standard, feature, image variants)
- [x] Create `Input` component for forms
- [x] Create `Link` component with hover effects
- [x] Create `Container` component with responsive max-widths

### Utilities & Helpers
- [x] Set up utility functions in `lib/utils.ts` (cn, formatDate, etc.)
- [x] Create constants file (`lib/constants.ts`) for section IDs, navigation links
- [ ] Set up animation utilities/hooks (if needed)

### Root Layout
- [x] Configure `app/layout.tsx` with metadata, fonts, and global providers
- [x] Add smooth scrolling behavior
- [x] Set up proper HTML structure and accessibility attributes

---

## Phase 2: Build Sections

### Section 1: Hero Section
**Spec:** [`website-section/1-Hero-section.md`](../website-section/1-Hero-section.md)

- [x] Create `components/sections/Hero.tsx`
- [x] Implement fullscreen video/3D background (Three.js panorama effect)
- [x] Add emotional headline ("The Ocean Is Our Beginning")
- [x] Create primary CTA button ("Explore the Ocean" / "Discover More")
- [x] Add smooth scroll-to-next-section functionality
- [x] Implement responsive design (mobile, tablet, desktop)
- [x] Add loading states and fallback for video/3D

### Section 2: The Ocean at a Glance
**Spec:** [`website-section/2-The-ocean-at-a-Glance-section.md`](../website-section/2-The-ocean-at-a-Glance-section.md)

- [x] Create `components/sections/OceanAtAGlance.tsx`
- [x] Implement surface-to-depth visual transition effect
- [x] Display key statistics (area, depth, oxygen production)
- [x] Create animated infographic or motion graphics
- [x] Add parallax scrolling effect
- [x] Ensure responsive layout for statistics display

### Section 3: Why the Ocean Matters
**Spec:** [`website-section/3-Why-the-Ocean-Matters-section.md`](../website-section/3-Why-the-Ocean-Matters-section.md)

- [x] Create `components/sections/WhyOceanMatters.tsx`
- [x] Build storytelling layout with images and text
- [x] Highlight ocean's role in climate, human life, marine life
- [x] Add scroll-triggered animations (fade-in, slide-up)
- [x] Create engaging visual hierarchy
- [x] Implement responsive image gallery or carousel

### Section 4: Life Beneath the Surface
**Spec:** [`website-section/4-Life-Beneath-the-Surface-section.md`](../website-section/4-Life-Beneath-the-Surface-section.md)

- [x] Create `components/sections/LifeBeneathSurface.tsx`
- [x] Showcase marine biodiversity (whales, coral, bioluminescent creatures)
- [x] Create interactive card grid or carousel
- [x] Add hover effects and image transitions
- [x] Implement lazy loading for images
- [x] Ensure accessible image descriptions

### Section 5: Threats to the Ocean
**Spec:** [`website-section/5-Threats-to-the-Ocean-section.md`](../website-section/5-Threats-to-the-Ocean-section.md)

- [x] Create `components/sections/ThreatsToOcean.tsx`
- [x] Present threats (plastic pollution, climate change, overfishing)
- [x] Maintain serious but not pessimistic tone
- [x] Use visual storytelling with data visualization
- [x] Add subtle animations for emphasis
- [x] Create responsive layout for threat cards

### Section 6: What Can We Do?
**Spec:** [`website-section/6-What-Can-We-Do-section.md`](../website-section/6-What-Can-We-Do-section.md)

- [x] Create `components/sections/WhatCanWeDo.tsx`
- [x] List individual actions users can take
- [x] Highlight community involvement opportunities
- [x] Add education and awareness spreading content
- [x] Create action cards with icons/illustrations
- [x] Implement call-to-action buttons

### Section 7: Join the Movement
**Spec:** [`website-section/7-Join-the-Movement-section.md`](../website-section/7-Join-the-Movement-section.md)

- [x] Create `components/sections/JoinMovement.tsx`
- [x] Build newsletter signup form (React Hook Form + Zod validation)
- [x] Add "Subscribe" / "Join the Movement" / "Protect the Ocean" CTAs
- [x] Implement form submission handling
- [x] Add success/error states and feedback
- [x] Create visually prominent CTA section
- [x] Ensure form accessibility (labels, ARIA attributes)

### Section 8: Footer
**Spec:** [`website-section/8-Footer-section.md`](../website-section/8-Footer-section.md)

- [x] Create `components/sections/Footer.tsx`
- [x] Add project/brand info and logo
- [x] Create quick links navigation
- [x] Add educational resources section
- [x] Implement mini CTA (newsletter, get involved)
- [x] Add social media links with icons
- [x] Include credits and attribution section
- [x] Add legal links (Privacy Policy, Terms, etc.)
- [x] Add copyright notice

---

## Phase 3: Integration & Polish

### Page Assembly
- [x] Assemble all sections in `app/page.tsx`
- [x] Add smooth scroll navigation between sections
- [ ] Implement scroll spy for navigation highlighting (if needed)
- [ ] Test section order and flow

### Performance Optimization
- [ ] Optimize images (WebP format, lazy loading, responsive sizes)
- [ ] Optimize video files (compression, formats)
- [ ] Implement code splitting for heavy components (Three.js, GSAP)
- [ ] Add loading states and skeletons
- [ ] Test Core Web Vitals (LCP, FID, CLS)

### Responsive Testing
- [ ] Test all sections on mobile (640px)
- [ ] Test all sections on tablet (768px)
- [ ] Test all sections on desktop (1024px+)
- [ ] Verify typography scales correctly
- [ ] Check grid layouts collapse properly
- [ ] Test touch interactions on mobile

### Accessibility
- [ ] Add semantic HTML throughout
- [ ] Ensure proper heading hierarchy
- [ ] Add ARIA labels where needed
- [ ] Test keyboard navigation
- [ ] Verify color contrast (WCAG AA)
- [ ] Test with screen reader
- [ ] Add skip-to-content link

### Browser Testing
- [ ] Test in Chrome/Edge
- [ ] Test in Firefox
- [ ] Test in Safari
- [ ] Test in mobile browsers (iOS Safari, Chrome Mobile)
- [ ] Fix any cross-browser issues

### Final Polish
- [ ] Review all animations and transitions
- [ ] Ensure consistent spacing throughout
- [ ] Verify all links work correctly
- [ ] Test form submissions
- [ ] Add error boundaries
- [ ] Review console for warnings/errors
- [ ] Optimize bundle size

---

## Notes

- Check off tasks as you complete them
- Reference section spec files for detailed requirements
- Always follow `STYLE_GUIDE.md` for design consistency
- Test responsive design at each breakpoint
- Prioritize performance and accessibility throughout development

