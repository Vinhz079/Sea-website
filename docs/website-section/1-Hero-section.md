# Hero Section
## Fullscreen Immersive Ocean Experience

The Hero section is the first impression of the website, featuring a fullscreen 3D ocean panorama with an emotional headline and clear call-to-action buttons. This section sets the tone for the entire experience.

---

## Overview

**Purpose:** Create an immediate, immersive connection with the ocean through a stunning visual experience and compelling messaging.

**Key Features:**
- Fullscreen 3D panorama background using Three.js
- Emotional headline that captures the ocean's importance
- Primary and secondary CTA buttons
- Smooth scroll indicator to guide users
- Loading state for optimal user experience
- Responsive design for all devices

---

## Content Specifications

### Headline

**Text:** "The Ocean Is Our Beginning"

**Typography:**
- Font: Playfair Display (headline-hero class)
- Size: 4rem (64px) on desktop, responsive on mobile
- Weight: Bold
- Color: #E6F2F8 with text-glow effect
- Alignment: Center

**Purpose:** Create an emotional connection and set the narrative tone for the entire website.

### Subtitle (Optional)

**Text:** "Dive into the depths of discovery and explore the wonders that lie beneath the surface"

**Typography:**
- Font: Inter (body-large class)
- Size: 1.25rem (20px)
- Color: rgba(230, 242, 248, 0.9)
- Alignment: Center
- Max Width: 4xl container

**Purpose:** Provide context and invite exploration.

### Call-to-Action Buttons

**Primary CTA:**
- Text: "Explore the Ocean"
- Variant: Primary button
- Action: Smooth scroll to next section (Ocean at a Glance)
- Min Width: 200px

**Secondary CTA:**
- Text: "Discover More"
- Variant: Secondary button
- Action: Smooth scroll to next section
- Min Width: 200px

**Layout:**
- Stacked on mobile (flex-col)
- Side-by-side on desktop (flex-row)
- Centered alignment
- Gap: 1rem (16px)

### Scroll Indicator

**Visual:**
- ChevronDown icon (Lucide React)
- Animated bounce effect
- "Scroll" text label
- Position: Bottom center of section

**Styling:**
- Color: rgba(111, 210, 255, 0.8) with hover state
- Text: Uppercase, tracking-wider, small size
- Interactive: Clickable, scrolls to next section

---

## Visual Design

### Background: 3D Ocean Panorama

**Technology:** Three.js with React Three Fiber

**Component:** `OceanPanorama` (`components/effects/OceanPanorama.tsx`)

**Features:**
- 360-degree panoramic sphere
- Supports both video and image textures
- Optional depth map for 3D displacement effect
- Mouse parallax interaction
- Auto-rotation for dynamic feel
- Fallback gradient if assets fail to load

**Implementation Details:**
- Sphere radius: 200 (configurable)
- Camera FOV: 75 degrees
- Material: MeshStandardMaterial with depth map, or MeshBasicMaterial without
- Rotation speed: 0.002 (configurable)
- Parallax sensitivity: Mouse movement affects rotation

**Assets:**
- Primary image: `/textures/kandao3.jpg` (panoramic ocean image)
- Depth map: `/textures/kandao3_depthmap.jpg` (for 3D effect)
- Video support: Optional video URL for animated background

**Fallback:**
- If assets fail to load, generates a canvas-based gradient panorama
- Sky gradient (top third): Light blue to ocean blue
- Ocean surface (middle third): Ocean blue with wave patterns
- Deep ocean (bottom third): Dark blue to near-black with depth particles

### Overlay

**Purpose:** Ensure content readability over the 3D background

**Implementation:**
- Gradient overlay from transparent to dark
- `bg-gradient-to-b from-transparent via-[rgba(5,11,18,0.3)] to-[rgba(5,11,18,0.7)]`
- Creates depth while maintaining background visibility

### Loading State

**Visual:**
- Spinning loader with ocean accent color
- Text: "Loading immersive experience..."
- Centered on screen
- Fades out when content is ready

**Timing:**
- Simulated 500ms delay for smooth transition
- Can be adjusted based on actual asset loading

---

## Animation & Interactions

### Entrance Animations

**Headline:**
- Initial: opacity 0, y: 30px
- Animate: opacity 1, y: 0
- Duration: 0.8s
- Delay: 0.3s
- Easing: Default (ease-in-out)

**Subtitle:**
- Initial: opacity 0, y: 20px
- Animate: opacity 1, y: 0
- Duration: 0.8s
- Delay: 0.5s

**CTA Buttons:**
- Initial: opacity 0, y: 20px
- Animate: opacity 1, y: 0
- Duration: 0.8s
- Delay: 0.7s

**Scroll Indicator:**
- Initial: opacity 0
- Animate: opacity 1
- Duration: 0.8s
- Delay: 1s

### Background Animation

**3D Panorama:**
- Continuous slow rotation (0.0005 per frame)
- Mouse parallax effect (rotation follows cursor)
- Subtle position animation (sinusoidal movement)
- Smooth, organic motion

### Scroll Behavior

**Smooth Scrolling:**
- Uses `scrollToSection` utility function
- Targets: `#ocean-at-a-glance` section
- Behavior: Smooth scroll with offset
- Accessible: Keyboard navigation supported

---

## Responsive Design

### Mobile (< 640px)

**Layout:**
- Fullscreen height maintained
- Content padding: Standard container padding
- Buttons: Stacked vertically
- Typography: Scaled down proportionally
- 3D background: Optimized performance

**Considerations:**
- Touch interactions for parallax
- Reduced animation complexity if needed
- Optimized asset loading

### Tablet (640px - 1024px)

**Layout:**
- Fullscreen height maintained
- Buttons: Can be side-by-side or stacked
- Typography: Medium scale
- 3D background: Full quality

### Desktop (> 1024px)

**Layout:**
- Fullscreen height maintained
- Maximum content width: 4xl (56rem)
- Buttons: Side-by-side
- Typography: Full scale
- 3D background: Full quality with enhanced effects

---

## Technical Implementation

### Component Structure

```typescript
Hero
├── OceanPanorama (3D background)
│   ├── Canvas (React Three Fiber)
│   └── PanoramaSphere (Three.js sphere)
├── Overlay (gradient for readability)
├── Loading State (conditional)
└── Container (content)
    ├── Headline (motion.div)
    ├── Subtitle (motion.div)
    ├── CTA Buttons (motion.div)
    └── Scroll Indicator (motion.div)
```

### Key Dependencies

- **React**: Component framework
- **Framer Motion**: Animation library
- **Three.js**: 3D graphics
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Three.js helpers
- **Lucide React**: Icons
- **Next.js**: Framework and routing

### Props Interface

```typescript
interface HeroProps {
  videoUrl?: string;      // Optional video for background
  imageUrl?: string;      // Panoramic image URL
  depthMapUrl?: string;   // Depth map for 3D effect
  className?: string;     // Additional CSS classes
}
```

### Section ID

- **ID:** `hero` (defined in `lib/constants.ts`)
- **Navigation:** Used for smooth scrolling and anchor links

---

## Accessibility

### Keyboard Navigation

- All interactive elements are keyboard accessible
- Tab order: Headline → Buttons → Scroll Indicator
- Enter/Space activates buttons
- Focus states clearly visible

### Screen Readers

- Semantic HTML structure (`<section>`)
- ARIA labels on interactive elements
- Alt text for background (handled by Three.js)
- Loading state announced

### Performance

- Lazy loading for 3D assets
- Suspense boundaries for React Three Fiber
- Optimized texture loading
- Fallback for slow connections

---

## Content Guidelines

### Headline Writing

- **Emotional**: Should evoke feeling and connection
- **Concise**: Maximum 6-8 words
- **Action-oriented**: Invites exploration
- **Universal**: Relatable to all audiences

### CTA Button Text

- **Clear**: Obvious what action will occur
- **Action verbs**: "Explore", "Discover", "Join"
- **Benefit-focused**: What user gains
- **Consistent**: Matches site-wide CTAs

### Subtitle Writing

- **Descriptive**: Explains what the site offers
- **Inviting**: Encourages further exploration
- **Concise**: 1-2 sentences maximum
- **Tone**: Matches headline emotion

---

## Future Enhancements

### Potential Improvements

- [ ] Add video background option with controls
- [ ] Implement sound design (optional, user-controlled)
- [ ] Add more interactive elements (particle effects)
- [ ] Create multiple panorama options
- [ ] Add seasonal/theme variations
- [ ] Implement A/B testing for headlines
- [ ] Add analytics tracking for CTA clicks

### Performance Optimizations

- [ ] Implement progressive image loading
- [ ] Add WebP/AVIF format support
- [ ] Optimize Three.js rendering for mobile
- [ ] Add service worker for offline fallback
- [ ] Implement lazy loading for below-fold content

---

## Related Sections

- **Next Section:** [Ocean at a Glance](./2-The-ocean-at-a-Glance-section.md)
- **Design System:** [Style Guide](../website-guidelines/STYLE_GUIDE.md)
- **Component:** `components/sections/Hero.tsx`
- **Effect Component:** `components/effects/OceanPanorama.tsx`

---

## Code Reference

The Hero section implementation can be found at:
- **Component:** `components/sections/Hero.tsx`
- **3D Effect:** `components/effects/OceanPanorama.tsx`
- **Constants:** `lib/constants.ts` (section IDs)
- **Utils:** `lib/utils.ts` (scrollToSection function)

---

*Last Updated: Based on current website implementation*
*This is a living document and will be updated as the design evolves.*
