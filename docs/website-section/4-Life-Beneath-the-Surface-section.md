# Life Beneath the Surface
## Marine Biodiversity Showcase

This section showcases the incredible diversity of marine life, from majestic whales to microscopic plankton. The design uses an interactive card grid with hover effects to engage users and highlight different ocean habitats.

---

## Overview

**Purpose:** Inspire wonder and appreciation for marine biodiversity by showcasing different types of ocean life and their habitats.

**Key Features:**
- Four marine life categories in responsive grid
- Interactive hover effects on cards
- Habitat labels for each category
- Image placeholders ready for real photography
- Engaging descriptions of marine life
- Scroll-triggered animations

---

## Visual Design

### Background

**Gradient:**
- Deep ocean gradient: `from-[#050B12] via-[#0A2A43] to-[#050B12]`
- Represents the deeper ocean where diverse life thrives
- Creates sense of depth and mystery

**Light Rays:**
- Subtle vertical light rays effect
- Opacity: 10%
- Simulates light penetration in deep water
- Position: Scattered across section

**Texture:**
- Grain overlay: 20% opacity
- Adds organic, natural feel

### Card Grid Layout

**Desktop:**
- 4 columns (lg:grid-cols-4)
- Equal height cards
- Gap: 1.5-2rem (24-32px)

**Tablet:**
- 2 columns (md:grid-cols-2)
- Gap: 2rem (32px)

**Mobile:**
- 1 column (grid-cols-1)
- Gap: 1.5rem (24px)

---

## Content Specifications

### Section Title

**Headline:** "Life Beneath the Surface"

**Typography:**
- Font: Playfair Display (headline-section)
- Size: 3rem (48px) desktop, responsive
- Color: #E6F2F8
- Alignment: Center
- Margin: 4rem bottom (16px)

**Subtitle:**
- Text: "From the sunlit shallows to the abyssal depths, the ocean teems with life in forms both familiar and fantastical."
- Font: Inter (body-large)
- Size: 1.25rem (20px)
- Color: rgba(230, 242, 248, 0.8)
- Max Width: 2xl container
- Alignment: Center

### Marine Life Categories

Four categories showcase different aspects of marine biodiversity:

#### Category 1: Majestic Whales

**Title:** "Majestic Whales"
**Icon:** Waves (Lucide React)
**Habitat:** "Deep Ocean"
**Description:** "The largest animals on Earth, whales play crucial roles in ocean ecosystems. Their migrations span thousands of miles, and their songs echo through the depths."

**Key Points:**
- Largest animals on Earth
- Crucial ecosystem roles
- Long-distance migrations
- Complex communication

#### Category 2: Coral Reefs

**Title:** "Coral Reefs"
**Icon:** Fish (Lucide React)
**Habitat:** "Tropical Waters"
**Description:** "Often called the 'rainforests of the sea,' coral reefs support 25% of all marine species despite covering less than 1% of the ocean floor."

**Key Points:**
- "Rainforests of the sea"
- Support 25% of marine species
- Cover <1% of ocean floor
- Incredible biodiversity

#### Category 3: Bioluminescent Creatures

**Title:** "Bioluminescent Creatures"
**Icon:** Sparkles (Lucide React)
**Habitat:** "Deep Sea"
**Description:** "In the darkest depths, life creates its own light. From jellyfish to deep-sea fish, bioluminescence illuminates the mysterious world below."

**Key Points:**
- Light in darkness
- Various bioluminescent species
- Deep sea adaptation
- Mysterious and beautiful

#### Category 4: Microscopic Plankton

**Title:** "Microscopic Plankton"
**Icon:** Eye (Lucide React)
**Habitat:** "Surface Waters"
**Description:** "The foundation of ocean food webs, these tiny organisms produce most of Earth's oxygen and form the base of marine ecosystems."

**Key Points:**
- Foundation of food webs
- Produce most Earth's oxygen
- Base of marine ecosystems
- Tiny but essential

### Card Design

**Layout:**
- Variant: "feature" card
- Full height for consistency
- Padding: Standard card padding
- Background: Semi-transparent with ocean colors

**Visual Elements:**
- **Image Placeholder:** 
  - Aspect ratio: 4:3
  - Gradient background with icon
  - Rounded corners
  - Overflow hidden
  - Hover: Scale effect (1.1x)

- **Habitat Label:**
  - Uppercase, tracking-wider
  - Small text, muted color
  - Position: Above title

- **Title:**
  - Subsection headline, xl size
  - Bold, readable

- **Description:**
  - Body text
  - Clear, engaging language

**Hover Effects:**
- Card: Scale up slightly (1.05x)
- Image: Scale up (1.1x)
- Smooth transitions (0.3s)
- Maintains readability

### Bottom Message

**Text:** "Scientists estimate that over 90% of ocean species remain undiscovered. Each dive reveals new wonders, reminding us how much we have yet to learn about our planet's greatest frontier."

**Purpose:**
- Emphasizes ocean's mystery
- Encourages continued exploration
- Highlights scientific discovery
- Creates sense of wonder

---

## Animation & Interactions

### Entrance Animations

**Section Title:**
- Initial: opacity 0, y: 30px
- Animate: opacity 1, y: 0
- Duration: 0.8s
- Trigger: In view (once)
- Viewport: -100px margin

**Marine Life Cards:**
- Initial: opacity 0, y: 50px
- Animate: opacity 1, y: 0
- Duration: 0.6s
- Delay: Staggered (0.1s per card)
- Trigger: In view (once)

**Image Placeholders:**
- Hover: Scale from 1 to 1.1
- Duration: 0.3s
- Smooth easing

**Bottom Message:**
- Initial: opacity 0, y: 30px
- Animate: opacity 1, y: 0
- Duration: 0.8s
- Trigger: In view (once)
- Viewport: 100px margin

### Hover Interactions

**Card Hover:**
- Scale: 1 to 1.05
- Smooth transition
- Maintains card spacing
- Visual feedback

**Image Hover:**
- Scale: 1 to 1.1
- Smooth transition
- Creates depth effect

---

## Responsive Design

### Mobile (< 640px)

**Layout:**
- Cards: Single column
- Gap: 1.5rem (24px)
- Padding: py-20 (5rem vertical)
- Typography: Scaled down
- Hover: Touch-friendly

**Considerations:**
- Simplified animations
- Optimized performance
- Touch interactions

### Tablet (640px - 1024px)

**Layout:**
- Cards: Two columns
- Gap: 2rem (32px)
- Padding: py-32 (8rem vertical)
- Typography: Medium scale

### Desktop (> 1024px)

**Layout:**
- Cards: Four columns
- Gap: 1.5-2rem (24-32px)
- Padding: py-32 (8rem vertical)
- Typography: Full scale
- Full hover effects

---

## Technical Implementation

### Component Structure

```typescript
LifeBeneathSurface
├── Background Gradient
├── Light Rays Effect
├── Grain Texture Overlay
└── Container
    ├── Section Title (motion.div)
    ├── Marine Life Grid (div)
    │   └── Marine Life Card (motion.div)
    │       └── Card (feature variant)
    │           ├── Image Placeholder (motion.div)
    │           ├── Habitat Label
    │           ├── Title
    │           └── Description
    └── Bottom Message (motion.div)
```

### Key Dependencies

- **React**: Component framework
- **Framer Motion**: Animations
- **Lucide React**: Icons (Fish, Waves, Sparkles, Eye)
- **Next.js**: Framework

### Props Interface

```typescript
interface LifeBeneathSurfaceProps {
  className?: string;  // Additional CSS classes
}
```

### Section ID

- **ID:** `life-beneath-surface` (defined in `lib/constants.ts`)
- **Navigation:** Used for smooth scrolling

### State Management

**Hover State:**
- Tracks which card is hovered
- Used for scale animations
- State: `hoveredIndex: number | null`

### Data Structure

```typescript
interface MarineLife {
  title: string;
  description: string;
  icon: React.ReactNode;
  habitat: string;
}
```

---

## Content Guidelines

### Content Selection

**Criteria:**
- **Diverse**: Different types of marine life
- **Representative**: Various ocean habitats
- **Engaging**: Interesting and memorable
- **Educational**: Informative content
- **Accurate**: Scientifically verified

### Writing Style

- **Clear**: Simple, direct language
- **Engaging**: Compelling descriptions
- **Accurate**: Scientifically precise
- **Wonder**: Evokes sense of discovery
- **Accessible**: Understandable to all audiences

### Image Guidelines

**Recommended Images:**
- Whales: Breaching, migration, social behavior
- Coral Reefs: Colorful reefs, diverse fish, healthy ecosystems
- Bioluminescence: Glowing creatures, deep sea scenes
- Plankton: Microscopic views, blooms, food web

**Image Quality:**
- High resolution (minimum 1920px width)
- Professional photography preferred
- Proper licensing/attribution
- Ocean-themed, relevant to category

---

## Accessibility

### Keyboard Navigation

- All cards are keyboard accessible
- Logical tab order
- Focus states visible
- Enter/Space activates interactions

### Screen Readers

- Semantic HTML structure
- Descriptive alt text for images
- Icon labels where needed
- Content announced clearly
- Habitat and description read together

### Performance

- Optimized image loading
- Lazy loading for below-fold content
- Efficient animations
- Reduced motion support
- Touch-friendly interactions

---

## Future Enhancements

### Potential Improvements

- [ ] Replace image placeholders with real photography
- [ ] Add expandable detail sections
- [ ] Include video content
- [ ] Add interactive 3D models
- [ ] Implement species search/filter
- [ ] Add comparison features
- [ ] Include sound design (whale songs, etc.)

### Content Enhancements

- [ ] Add more marine life categories
- [ ] Include habitat maps
- [ ] Add conservation status
- [ ] Include fun facts
- [ ] Add links to detailed pages
- [ ] Include scientific names

### Interactive Features

- [ ] Add lightbox for images
- [ ] Implement card flip animations
- [ ] Add filter by habitat
- [ ] Include size comparisons
- [ ] Add interactive food web

---

## Related Sections

- **Previous Section:** [Why the Ocean Matters](./3-Why-the-Ocean-Matters-section.md)
- **Next Section:** [Threats to the Ocean](./5-Threats-to-the-Ocean-section.md)
- **Design System:** [Style Guide](../website-guidelines/STYLE_GUIDE.md)
- **Component:** `components/sections/LifeBeneathSurface.tsx`

---

## Code Reference

The Life Beneath the Surface section implementation can be found at:
- **Component:** `components/sections/LifeBeneathSurface.tsx`
- **Constants:** `lib/constants.ts` (section IDs)
- **Utils:** `lib/utils.ts` (utility functions)

---

*Last Updated: Based on current website implementation*
*This is a living document and will be updated as the design evolves.*
