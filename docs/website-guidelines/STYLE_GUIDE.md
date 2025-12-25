# Style Guide
## Single Source of Truth for Sea Website Project

> **Note:** This is a LIVING DOCUMENT. As we build sections and learn what works (or doesn't), we will update this guide to reflect our learnings.

---

## Table of Contents
1. [Color Palette](#color-palette)
2. [Typography](#typography)
3. [Component Patterns](#component-patterns)
4. [Visual Effects](#visual-effects)
5. [Spacing & Layout](#spacing--layout)
6. [Motion & Animation](#motion--animation)
7. [Changelog](#changelog)

---

## Color Palette

### CSS Variables

```css
:root {
  /* Primary Colors */
  --color-primary: #0A2A43;        /* Deep ocean blue - mysterious, depth, vastness */
  --color-secondary: #1F6FA8;      /* Ocean blue - life and movement */
  --color-accent: #6FD2FF;         /* Bright light blue - light piercing through water */
  
  /* Background Colors */
  --color-bg-primary: #050B12;     /* Almost black - deep ocean layer */
  --color-bg-secondary: #0A2A43;   /* Same as primary, for layered depth */
  --color-bg-overlay: rgba(5, 11, 18, 0.85); /* Overlay for content readability */
  
  /* Text Colors */
  --color-text-primary: #E6F2F8;   /* Primary text - light, readable */
  --color-text-secondary: #9BB6C9; /* Muted text - secondary information */
  --color-text-accent: #6FD2FF;    /* Accent text - highlights, links */
  
  /* Semantic Colors */
  --color-success: #4FD1C7;        /* Teal - positive actions */
  --color-warning: #F6AD55;        /* Warm amber - caution */
  --color-error: #FC8181;          /* Soft red - errors, warnings */
  
  /* Gradient Colors */
  --gradient-ocean: linear-gradient(180deg, #0A2A43 0%, #1F6FA8 50%, #050B12 100%);
  --gradient-light: linear-gradient(135deg, #1F6FA8 0%, #6FD2FF 100%);
  --gradient-deep: linear-gradient(180deg, #6FD2FF 0%, #0A2A43 100%);
  
  /* Glow Colors */
  --glow-accent: rgba(111, 210, 255, 0.3);
  --glow-secondary: rgba(31, 111, 168, 0.2);
  --glow-soft: rgba(111, 210, 255, 0.1);
}
```

### Usage Guidelines

- **Primary (#0A2A43)**: Use for main UI elements, cards, sections
- **Secondary (#1F6FA8)**: Use for interactive elements, hover states, secondary actions
- **Accent (#6FD2FF)**: Use sparingly for CTAs, highlights, important information
- **Background (#050B12)**: Main page background, creates depth
- **Text Primary (#E6F2F8)**: All body text, headings
- **Text Muted (#9BB6C9)**: Secondary text, captions, metadata

---

## Typography

### Font Families

```css
:root {
  /* Headlines - Elegant, emotional, storytelling */
  --font-headline: 'Playfair Display', serif;
  --font-headline-alt: 'DM Serif Display', serif; /* Modern alternative */
  
  /* Body - Readable, modern, balanced */
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  
  /* Accent - Classic, timeless, for quotes & special elements */
  --font-accent: 'Cinzel', serif;
}
```

### Font Sizes & Scale

```css
:root {
  /* Headline Scale */
  --text-6xl: 4rem;      /* 64px - Hero headlines */
  --text-5xl: 3rem;      /* 48px - Section headlines */
  --text-4xl: 2.25rem;   /* 36px - Large headlines */
  --text-3xl: 1.875rem;  /* 30px - Medium headlines */
  --text-2xl: 1.5rem;    /* 24px - Small headlines */
  --text-xl: 1.25rem;    /* 20px - Large body */
  
  /* Body Scale */
  --text-lg: 1.125rem;   /* 18px - Large body */
  --text-base: 1rem;     /* 16px - Base body */
  --text-sm: 0.875rem;   /* 14px - Small body */
  --text-xs: 0.75rem;    /* 12px - Captions, labels */
}

/* Typography Classes */
.headline-hero {
  font-family: var(--font-headline);
  font-size: var(--text-6xl);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
}

.headline-section {
  font-family: var(--font-headline);
  font-size: var(--text-5xl);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--color-text-primary);
}

.headline-subsection {
  font-family: var(--font-headline);
  font-size: var(--text-3xl);
  font-weight: 500;
  line-height: 1.3;
  color: var(--color-text-primary);
}

.body-large {
  font-family: var(--font-body);
  font-size: var(--text-lg);
  font-weight: 400;
  line-height: 1.7;
  color: var(--color-text-primary);
}

.body-base {
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 400;
  line-height: 1.6;
  color: var(--color-text-primary);
}

.body-muted {
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 400;
  line-height: 1.6;
  color: var(--color-text-secondary);
}

.accent-text {
  font-family: var(--font-accent);
  font-size: var(--text-2xl);
  font-weight: 500;
  line-height: 1.4;
  color: var(--color-text-accent);
  letter-spacing: 0.05em;
}
```

### Typography Rules

- **Headlines**: Use Playfair Display for emotional, storytelling sections. Use generous line-height (1.1-1.2) and negative letter-spacing for modern feel.
- **Body Text**: Use Inter with comfortable line-height (1.6-1.7) for readability. Maintain breathing room between paragraphs.
- **Accent Text**: Use Cinzel for quotes, large statistics, special callouts. Keep usage minimal for maximum impact.
- **Hierarchy**: Maintain clear visual hierarchy through size, weight, and spacing. Never sacrifice readability for style.

---

## Component Patterns

### Buttons

```css
/* Primary CTA Button */
.btn-primary {
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 600;
  padding: 1rem 2rem;
  background: var(--gradient-light);
  color: var(--color-bg-primary);
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  box-shadow: 0 4px 20px var(--glow-accent);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 30px var(--glow-accent);
  background: var(--gradient-ocean);
  color: var(--color-text-primary);
}

.btn-primary:active {
  transform: translateY(0);
}

/* Secondary Button */
.btn-secondary {
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 500;
  padding: 0.875rem 1.75rem;
  background: transparent;
  color: var(--color-text-primary);
  border: 2px solid var(--color-secondary);
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
}

.btn-secondary:hover {
  background: var(--color-secondary);
  box-shadow: 0 4px 20px var(--glow-secondary);
  transform: translateY(-2px);
}

/* Ghost Button */
.btn-ghost {
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: 500;
  padding: 0.875rem 1.75rem;
  background: transparent;
  color: var(--color-text-accent);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.btn-ghost:hover {
  color: var(--color-accent);
  text-decoration: none;
}
```

### Cards

```css
/* Standard Card */
.card {
  background: var(--color-primary);
  border-radius: 1rem;
  padding: 2rem;
  border: 1px solid rgba(31, 111, 168, 0.2);
  transition: all 0.3s ease-in-out;
  backdrop-filter: blur(10px);
}

.card:hover {
  transform: translateY(-4px);
  border-color: var(--color-secondary);
  box-shadow: 0 8px 40px var(--glow-secondary);
}

/* Feature Card */
.card-feature {
  background: linear-gradient(135deg, rgba(10, 42, 67, 0.8) 0%, rgba(31, 111, 168, 0.2) 100%);
  border-radius: 1.5rem;
  padding: 2.5rem;
  border: 1px solid rgba(111, 210, 255, 0.1);
  position: relative;
  overflow: hidden;
}

.card-feature::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--gradient-light);
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
}

.card-feature:hover::before {
  opacity: 1;
}

/* Image Card */
.card-image {
  position: relative;
  border-radius: 1rem;
  overflow: hidden;
  background: var(--color-bg-primary);
}

.card-image img {
  width: 100%;
  height: auto;
  transition: transform 0.5s ease-in-out;
}

.card-image:hover img {
  transform: scale(1.05);
}
```

### Input Fields

```css
.input {
  font-family: var(--font-body);
  font-size: var(--text-base);
  padding: 0.875rem 1.25rem;
  background: rgba(10, 42, 67, 0.5);
  border: 1px solid rgba(31, 111, 168, 0.3);
  border-radius: 0.5rem;
  color: var(--color-text-primary);
  transition: all 0.3s ease-in-out;
  width: 100%;
}

.input:focus {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--glow-soft);
  background: rgba(10, 42, 67, 0.8);
}

.input::placeholder {
  color: var(--color-text-secondary);
}
```

### Links

```css
.link {
  color: var(--color-text-accent);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: all 0.3s ease-in-out;
  font-weight: 500;
}

.link:hover {
  color: var(--color-accent);
  border-bottom-color: var(--color-accent);
  text-shadow: 0 0 8px var(--glow-soft);
}
```

---

## Visual Effects

### Grain / Noise Texture

```css
.texture-grain {
  position: relative;
}

.texture-grain::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.03'/%3E%3C/svg%3E");
  pointer-events: none;
  opacity: 0.4;
  mix-blend-mode: overlay;
}
```

### Gradients

```css
/* Ocean Gradient Background */
.gradient-ocean {
  background: var(--gradient-ocean);
}

/* Light Gradient (for CTAs, highlights) */
.gradient-light {
  background: var(--gradient-light);
}

/* Deep Gradient (for depth effects) */
.gradient-deep {
  background: var(--gradient-deep);
}

/* Radial Gradient (for light effects) */
.gradient-radial {
  background: radial-gradient(circle at center, rgba(111, 210, 255, 0.1) 0%, transparent 70%);
}
```

### Glows

```css
/* Accent Glow */
.glow-accent {
  box-shadow: 0 0 20px var(--glow-accent), 0 0 40px var(--glow-soft);
}

/* Secondary Glow */
.glow-secondary {
  box-shadow: 0 0 15px var(--glow-secondary);
}

/* Soft Glow (subtle) */
.glow-soft {
  box-shadow: 0 0 10px var(--glow-soft);
}

/* Text Glow */
.text-glow {
  text-shadow: 0 0 10px var(--glow-accent), 0 0 20px var(--glow-soft);
}

/* Hover Glow Effect */
.hover-glow:hover {
  box-shadow: 0 0 30px var(--glow-accent);
  transition: box-shadow 0.3s ease-in-out;
}
```

### Blur Effects

```css
/* Backdrop Blur */
.blur-backdrop {
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  background: rgba(5, 11, 18, 0.7);
}

/* Glass Morphism */
.glass {
  background: rgba(10, 42, 67, 0.3);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(111, 210, 255, 0.1);
}
```

### Parallax Depth

```css
/* Parallax Container */
.parallax-container {
  perspective: 1000px;
  overflow-x: hidden;
}

/* Parallax Layer */
.parallax-layer {
  transition: transform 0.3s ease-out;
}

.parallax-layer-1 {
  transform: translateZ(0);
}

.parallax-layer-2 {
  transform: translateZ(-100px) scale(1.1);
}

.parallax-layer-3 {
  transform: translateZ(-200px) scale(1.2);
}
```

---

## Spacing & Layout

### Spacing Scale

```css
:root {
  --space-xs: 0.25rem;   /* 4px */
  --space-sm: 0.5rem;    /* 8px */
  --space-md: 1rem;      /* 16px */
  --space-lg: 1.5rem;    /* 24px */
  --space-xl: 2rem;      /* 32px */
  --space-2xl: 3rem;     /* 48px */
  --space-3xl: 4rem;     /* 64px */
  --space-4xl: 6rem;     /* 96px */
  --space-5xl: 8rem;     /* 128px */
}
```

### Container & Grid

```css
/* Container */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-xl);
}

.container-wide {
  max-width: 1400px;
}

.container-narrow {
  max-width: 800px;
}

/* Grid System */
.grid {
  display: grid;
  gap: var(--space-xl);
}

.grid-2 {
  grid-template-columns: repeat(2, 1fr);
}

.grid-3 {
  grid-template-columns: repeat(3, 1fr);
}

.grid-4 {
  grid-template-columns: repeat(4, 1fr);
}

/* Responsive Grid */
@media (max-width: 768px) {
  .grid-2,
  .grid-3,
  .grid-4 {
    grid-template-columns: 1fr;
  }
}
```

### Section Spacing

```css
/* Section Padding */
.section {
  padding: var(--space-5xl) 0;
}

.section-large {
  padding: var(--space-5xl) 0 var(--space-4xl);
}

.section-small {
  padding: var(--space-3xl) 0;
}

/* Vertical Rhythm */
.content-block {
  margin-bottom: var(--space-2xl);
}

.content-block:last-child {
  margin-bottom: 0;
}
```

### Layout Guidelines

- **Breathing Room**: Maintain generous spacing between sections (minimum 64px on desktop, 48px on mobile)
- **Content Width**: Limit text content to max 800px for optimal readability
- **Grid Gaps**: Use consistent gaps (24px-32px) between grid items
- **Vertical Rhythm**: Use spacing scale consistently for predictable layouts

---

## Motion & Animation

### Transition Timing

```css
:root {
  --transition-fast: 0.15s ease-in-out;
  --transition-base: 0.3s ease-in-out;
  --transition-slow: 0.5s ease-in-out;
  --transition-slower: 0.8s ease-in-out;
  
  /* Ocean-inspired easing */
  --easing-fluid: cubic-bezier(0.4, 0, 0.2, 1);
  --easing-smooth: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
```

### Animation Patterns

```css
/* Fade In */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Slide Up */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Float (for subtle movement) */
@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Glow Pulse */
@keyframes glowPulse {
  0%, 100% {
    box-shadow: 0 0 20px var(--glow-accent);
  }
  50% {
    box-shadow: 0 0 40px var(--glow-accent), 0 0 60px var(--glow-soft);
  }
}
```

### Motion Guidelines

- **Smooth Transitions**: Use ease-in-out for natural, fluid motion
- **Slow & Cinematic**: Prefer slower transitions (0.3s-0.5s) for immersive feel
- **Subtle Animations**: Keep animations minimal and purposeful
- **Performance**: Use transform and opacity for animations (GPU-accelerated)
- **Reduced Motion**: Respect `prefers-reduced-motion` media query

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Responsive Breakpoints

```css
:root {
  --breakpoint-sm: 640px;   /* Mobile */
  --breakpoint-md: 768px;   /* Tablet */
  --breakpoint-lg: 1024px;  /* Desktop */
  --breakpoint-xl: 1280px;  /* Large Desktop */
  --breakpoint-2xl: 1536px; /* Extra Large */
}

/* Usage */
@media (max-width: 768px) {
  /* Mobile styles */
}

@media (min-width: 769px) and (max-width: 1023px) {
  /* Tablet styles */
}

@media (min-width: 1024px) {
  /* Desktop styles */
}
```

---

## Accessibility Guidelines

- **Color Contrast**: Ensure WCAG AA compliance (4.5:1 for normal text, 3:1 for large text)
- **Focus States**: Always provide visible focus indicators
- **Keyboard Navigation**: All interactive elements must be keyboard accessible
- **Alt Text**: Provide descriptive alt text for all images
- **Semantic HTML**: Use proper HTML5 semantic elements
- **ARIA Labels**: Use ARIA labels where appropriate for screen readers

---

## Changelog

### [Unreleased]
- Initial style guide creation based on design moodboard
- Established color palette, typography system, and component patterns
- Defined visual effects (glows, gradients, blur, parallax)
- Created spacing and layout guidelines
- Documented motion and animation principles

---

## Notes

- This guide should be referenced for all design decisions
- When inconsistencies are discovered, update this guide first
- Component patterns can be extended but should maintain consistency with core principles
- Test all styles across different devices and browsers
- Keep the ocean theme consistent: deep, immersive, calm, mysterious, premium

