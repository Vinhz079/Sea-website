# The Ocean at a Glance
## Surface-to-Depth Statistics Section

This section presents key ocean statistics with a unique visual transition effect that simulates diving from the ocean surface into the depths. The design uses parallax scrolling to create an immersive depth perception experience.

---

## Overview

**Purpose:** Present critical ocean statistics in an engaging, visually compelling way while creating a sense of depth and scale.

**Key Features:**
- Surface-to-depth visual transition as user scrolls
- Three key ocean statistics with animated counters
- Parallax scrolling effects for depth perception
- Animated infographic-style cards
- Scroll indicator encouraging further exploration

---

## Visual Design

### Surface-to-Depth Transition

**Concept:** The section begins at the ocean surface and transitions to deeper waters as the user scrolls.

**Implementation:**
- **Surface Layer** (Top of section):
  - Gradient: `from-[#1F6FA8] via-[#0A2A43] to-[#050B12]`
  - Surface texture effect with light blue glow
  - Opacity: Fades from 1 to 0 as user scrolls (0-30% scroll progress)

- **Deep Ocean Layer** (Transitions in):
  - Gradient: `from-[#0A2A43] via-[#050B12] to-[#050B12]`
  - Depth light rays effect (subtle vertical lines)
  - Opacity: Fades from 0 to 1 as user scrolls (20-60% scroll progress)

**Parallax Effect:**
- Uses Framer Motion's `useScroll` and `useTransform` hooks
- Surface opacity: `[0, 0.3]` → `[1, 0]`
- Depth opacity: `[0.2, 0.6]` → `[0, 1]`
- Statistics position: `[0.2, 0.8]` → `[100px, 0px]` (slide up effect)

### Background Effects

**Grain Texture:**
- Subtle texture overlay for organic feel
- Opacity: 30%
- Applied via `.texture-grain` class

**Light Rays:**
- Vertical gradient lines simulating light penetration
- Position: Scattered across section
- Color: `rgba(111, 210, 255, 0.2-0.3)`
- Blur effect for soft appearance
- Opacity: 20%

---

## Content Specifications

### Section Title

**Headline:** "The Ocean at a Glance"

**Typography:**
- Font: Playfair Display (headline-section)
- Size: 3rem (48px) desktop, responsive
- Color: #E6F2F8
- Alignment: Center
- Margin: 4rem bottom (16px)

**Subtitle:**
- Text: "From the sunlit surface to the mysterious depths, discover the staggering scale and importance of our world's oceans"
- Font: Inter (body-large)
- Size: 1.25rem (20px)
- Color: rgba(230, 242, 248, 0.8)
- Max Width: 2xl container
- Alignment: Center

### Statistics

Three key statistics are presented in a responsive grid:

#### Statistic 1: Ocean Area

**Value:** "361"
**Label:** "Million"
**Unit:** "km²"
**Description:** "Total ocean area covering our planet"

**Visual:**
- Large number: Accent text, 5xl-6xl size, bold
- Unit: Smaller, muted text
- Label: Accent text, xl-2xl size
- Description: Body text, readable

#### Statistic 2: Average Depth

**Value:** "3,700"
**Label:** "Meters"
**Unit:** "deep"
**Description:** "Average depth of the world ocean"

**Visual:**
- Same styling as Statistic 1
- Emphasizes the incredible depth

#### Statistic 3: Oxygen Production

**Value:** "50-70"
**Label:** "Percent"
**Description:** "Of Earth's oxygen is produced by ocean life"

**Visual:**
- Same styling as Statistic 1
- Highlights ocean's critical role in life support

### Statistics Card Design

**Layout:**
- Card variant: "feature"
- Full height for consistency
- Centered text alignment
- Padding: Standard card padding

**Visual Elements:**
- Decorative line: Gradient line below statistic
- Width: 60px, centered
- Animation: Expands from 0 to full width
- Color: Gradient light effect

**Animation:**
- Value: Scale from 0.8 to 1, fade in
- Delay: Staggered (0.2s per card)
- Type: Spring animation for natural feel
- Description: Fade in after value animation

---

## Animation & Interactions

### Entrance Animations

**Section Title:**
- Initial: opacity 0, y: 30px
- Animate: opacity 1, y: 0
- Duration: 0.8s
- Trigger: In view (once)
- Viewport: -100px margin

**Statistics Cards:**
- Initial: opacity 0, y: 50px
- Animate: opacity 1, y: 0
- Duration: 0.6s
- Delay: Staggered (0.2s per card)
- Trigger: In view (once)

**Statistic Values:**
- Initial: scale 0.8, opacity 0
- Animate: scale 1, opacity 1
- Duration: 0.8s
- Delay: Card delay + 0.3s
- Type: Spring animation

**Decorative Lines:**
- Initial: width 0
- Animate: width 100% (max 60px)
- Duration: 0.8s
- Delay: Card delay + 0.4s

### Scroll-Triggered Effects

**Surface-to-Depth Transition:**
- Surface layer fades out as user scrolls
- Deep layer fades in simultaneously
- Statistics slide up from below
- Creates immersive "diving" effect

**Statistics Position:**
- Transform: y from 100px to 0
- Opacity: 0 to 1
- Scroll range: 20-80% of section
- Smooth easing

### Scroll Indicator

**Visual:**
- Animated scroll indicator at bottom
- Mouse icon with bouncing dot
- Text: "Scroll to dive deeper"
- Position: Centered, below statistics

**Animation:**
- Continuous bounce animation
- Duration: 3s, infinite
- Ease: ease-in-out
- Encourages further scrolling

---

## Responsive Design

### Mobile (< 640px)

**Layout:**
- Statistics: Single column (grid-cols-1)
- Gap: 2rem (32px)
- Typography: Scaled down proportionally
- Padding: py-20 (5rem vertical)

**Considerations:**
- Reduced parallax intensity for performance
- Simplified animations
- Touch-friendly spacing

### Tablet (640px - 1024px)

**Layout:**
- Statistics: Three columns (grid-cols-3)
- Gap: 3rem (48px)
- Typography: Medium scale
- Padding: py-32 (8rem vertical)

### Desktop (> 1024px)

**Layout:**
- Statistics: Three columns (grid-cols-3)
- Gap: 3rem (48px)
- Typography: Full scale
- Padding: py-32 (8rem vertical)
- Full parallax effects

---

## Technical Implementation

### Component Structure

```typescript
OceanAtAGlance
├── Surface Layer (motion.div)
│   └── Gradient background
├── Deep Ocean Layer (motion.div)
│   ├── Gradient background
│   └── Light rays effect
├── Grain Texture Overlay
└── Container
    ├── Section Title (motion.div)
    ├── Statistics Grid (motion.div)
    │   └── Statistic Cards (motion.div)
    │       ├── Value (motion.div)
    │       ├── Label
    │       ├── Description
    │       └── Decorative Line (motion.div)
    └── Scroll Indicator (motion.div)
```

### Key Dependencies

- **React**: Component framework
- **Framer Motion**: Animation and scroll effects
- **Lucide React**: Icons (if needed)
- **Next.js**: Framework

### Props Interface

```typescript
interface OceanAtAGlanceProps {
  className?: string;  // Additional CSS classes
}
```

### Section ID

- **ID:** `ocean-at-a-glance` (defined in `lib/constants.ts`)
- **Navigation:** Used for smooth scrolling from Hero section

### Scroll Tracking

**Implementation:**
- Uses `useRef` for section reference
- `useScroll` hook tracks scroll progress
- `useTransform` creates parallax values
- Scroll range: `['start end', 'end start']`

---

## Content Guidelines

### Statistics Selection

**Criteria:**
- **Impactful**: Numbers that convey scale and importance
- **Accurate**: Scientifically verified data
- **Memorable**: Easy to understand and remember
- **Relevant**: Directly related to ocean importance

### Statistic Presentation

**Format:**
- Large, bold numbers for immediate impact
- Clear labels and units
- Descriptive text explaining significance
- Visual hierarchy guides eye flow

### Writing Style

- **Clear**: Simple, direct language
- **Accurate**: Scientifically precise
- **Engaging**: Interesting and memorable
- **Educational**: Informative without overwhelming

---

## Data Sources

### Recommended Sources

- **NOAA** (National Oceanic and Atmospheric Administration)
- **UNESCO** Ocean Literacy
- **WWF** (World Wildlife Fund) Ocean Reports
- **NASA** Oceanography Data
- **Scientific Journals**: Peer-reviewed research

### Current Statistics

**Ocean Area:**
- Source: Based on standard oceanographic data
- Value: 361 million km² (approximately 71% of Earth's surface)

**Average Depth:**
- Source: Oceanographic measurements
- Value: ~3,700 meters (12,100 feet)

**Oxygen Production:**
- Source: Marine biology research
- Value: 50-70% of Earth's oxygen from ocean life
- Note: Primarily from phytoplankton

---

## Accessibility

### Keyboard Navigation

- All content is keyboard accessible
- Statistics are in logical reading order
- Focus states visible

### Screen Readers

- Semantic HTML structure
- Statistics announced clearly
- Descriptive text for context
- ARIA labels where needed

### Performance

- Optimized parallax calculations
- Reduced motion support (prefers-reduced-motion)
- Efficient scroll tracking
- Lazy loading for below-fold content

---

## Future Enhancements

### Potential Improvements

- [ ] Add animated number counters
- [ ] Include more statistics with expandable sections
- [ ] Add interactive data visualizations
- [ ] Include comparison graphics (e.g., ocean vs. land)
- [ ] Add tooltips with additional context
- [ ] Implement data source citations
- [ ] Add seasonal/updated statistics

### Visual Enhancements

- [ ] Add particle effects for depth
- [ ] Include subtle marine life silhouettes
- [ ] Add depth markers (meters/feet)
- [ ] Create more complex parallax layers
- [ ] Add sound design (optional)

---

## Related Sections

- **Previous Section:** [Hero Section](./1-Hero-section.md)
- **Next Section:** [Why the Ocean Matters](./3-Why-the-Ocean-Matters-section.md)
- **Design System:** [Style Guide](../website-guidelines/STYLE_GUIDE.md)
- **Component:** `components/sections/OceanAtAGlance.tsx`

---

## Code Reference

The Ocean at a Glance section implementation can be found at:
- **Component:** `components/sections/OceanAtAGlance.tsx`
- **Constants:** `lib/constants.ts` (section IDs, statistics data)
- **Utils:** `lib/utils.ts` (utility functions)

---

*Last Updated: Based on current website implementation*
*This is a living document and will be updated as the design evolves.*
