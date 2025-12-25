# Threats to the Ocean
## Environmental Challenges Section

This section presents the major threats facing the ocean in a serious but not pessimistic tone. The design uses warning colors and clear statistics to inform without overwhelming, while maintaining hope for the future.

---

## Overview

**Purpose:** Educate visitors about critical threats to ocean health while maintaining a balanced, actionable perspective that encourages engagement rather than despair.

**Key Features:**
- Three major threats presented clearly
- Warning color accents (amber/orange)
- Impact statistics for each threat
- Serious but hopeful tone
- Path forward message
- Scroll-triggered animations

---

## Visual Design

### Background

**Gradient:**
- Darker gradient: `from-[#050B12] via-[#0A1A2A] to-[#050B12]`
- Creates more serious, urgent atmosphere
- Darker than previous sections

**Warning Glow:**
- Subtle radial gradient: `from-[rgba(246,173,85,0.1)] to-transparent`
- Opacity: 5%
- Creates subtle warning atmosphere
- Position: Center of section

**Texture:**
- Grain overlay: 25% opacity
- Slightly more pronounced for serious tone

### Color Scheme

**Warning Colors:**
- Primary: `#F6AD55` (Warm Amber)
- Used for: Icons, statistics, borders
- Opacity variations: 0.8-0.9 for icons, 0.2 for borders

**Purpose:**
- Draws attention to threats
- Creates sense of urgency
- Maintains readability
- Not alarmist or overwhelming

---

## Content Specifications

### Section Title

**Headline:** "Threats to the Ocean"

**Typography:**
- Font: Playfair Display (headline-section)
- Size: 3rem (48px) desktop, responsive
- Color: #E6F2F8
- Alignment: Center
- Margin: 4rem bottom (16px)

**Icon:**
- AlertTriangle (Lucide React)
- Size: w-12 h-12
- Color: rgba(246, 173, 85, 0.8)
- Position: Above headline, centered

**Subtitle:**
- Text: "The ocean faces unprecedented challenges. Understanding these threats is the first step toward meaningful action and protection."
- Font: Inter (body-large)
- Size: 1.25rem (20px)
- Color: rgba(230, 242, 248, 0.8)
- Max Width: 2xl container
- Alignment: Center

### Threat Categories

Three major threats are presented in a responsive grid:

#### Threat 1: Plastic Pollution

**Title:** "Plastic Pollution"
**Icon:** Trash2 (Lucide React)
**Statistic:** "8M+ tons/year"
**Description:** "Millions of tons of plastic enter the ocean each year, harming marine life and ecosystems. Plastic breaks down into microplastics that enter the food chain."
**Impact:** "Over 8 million tons of plastic enter oceans annually"

**Key Points:**
- Millions of tons annually
- Harms marine life
- Breaks into microplastics
- Enters food chain

#### Threat 2: Climate Change

**Title:** "Climate Change"
**Icon:** Thermometer (Lucide React)
**Statistic:** "+0.7°C"
**Description:** "Rising temperatures cause coral bleaching, sea level rise, and ocean acidification. These changes threaten marine ecosystems and coastal communities worldwide."
**Impact:** "Ocean temperatures have risen by 0.7°C since 1900"

**Key Points:**
- Temperature rise
- Coral bleaching
- Sea level rise
- Ocean acidification

#### Threat 3: Overfishing

**Title:** "Overfishing"
**Icon:** FishOff (Lucide React)
**Statistic:** "90%+ depleted"
**Description:** "Unsustainable fishing practices deplete fish populations faster than they can recover, disrupting marine food webs and threatening species survival."
**Impact:** "Over 90% of large fish populations have been depleted"

**Key Points:**
- Unsustainable practices
- Population depletion
- Food web disruption
- Species survival threat

### Threat Card Design

**Layout:**
- Variant: "feature" card
- Full height for consistency
- Border: Warning color (rgba(246, 173, 85, 0.2))
- Padding: Standard card padding

**Visual Elements:**
- **Icon & Statistic:**
  - Flex layout: Icon left, statistic right
  - Icon: w-8 h-8, warning color
  - Statistic: Large, bold, warning color
  - Animation: Statistic scales in

- **Title:**
  - Subsection headline, xl size
  - Bold, readable

- **Description:**
  - Body text
  - Clear, factual language

- **Impact Statement:**
  - Separated by border-top
  - Muted text, smaller size
  - Provides context

### Hope Message

**Title:** "The Path Forward"
**Content:** "While these challenges are significant, they are not insurmountable. Through awareness, action, and collective effort, we can protect and restore the ocean for future generations. The time to act is now."

**Design:**
- Centered card with max-width
- Border: Accent color (rgba(111, 210, 255, 0.2))
- Emphasizes hope and action
- Transitions to next section

---

## Animation & Interactions

### Entrance Animations

**Section Title:**
- Initial: opacity 0, y: 30px
- Animate: opacity 1, y: 0
- Duration: 0.8s
- Trigger: In view (once)
- Viewport: -100px margin

**Threat Cards:**
- Initial: opacity 0, y: 50px
- Animate: opacity 1, y: 0
- Duration: 0.6s
- Delay: Staggered (0.2s per card)
- Trigger: In view (once)

**Statistics:**
- Initial: opacity 0, scale: 0.8
- Animate: opacity 1, scale: 1
- Duration: 0.6s
- Delay: Card delay + 0.3s

**Hope Message:**
- Initial: opacity 0, y: 30px
- Animate: opacity 1, y: 0
- Duration: 0.8s
- Trigger: In view (once)
- Viewport: 100px margin

---

## Responsive Design

### Mobile (< 640px)

**Layout:**
- Threats: Single column
- Gap: 2rem (32px)
- Padding: py-20 (5rem vertical)
- Typography: Scaled down

**Considerations:**
- Simplified animations
- Optimized performance
- Touch-friendly spacing

### Tablet (640px - 1024px)

**Layout:**
- Threats: Three columns
- Gap: 2-3rem (32-48px)
- Padding: py-32 (8rem vertical)
- Typography: Medium scale

### Desktop (> 1024px)

**Layout:**
- Threats: Three columns
- Gap: 3rem (48px)
- Padding: py-32 (8rem vertical)
- Typography: Full scale

---

## Technical Implementation

### Component Structure

```typescript
ThreatsToOcean
├── Background Gradient
├── Warning Glow Effect
├── Grain Texture Overlay
└── Container
    ├── Section Title (motion.div)
    │   ├── Alert Icon
    │   ├── Headline
    │   └── Subtitle
    ├── Threats Grid (div)
    │   └── Threat Card (motion.div)
    │       └── Card (feature variant)
    │           ├── Icon & Statistic (motion.div)
    │           ├── Title
    │           ├── Description
    │           └── Impact (border-top)
    └── Hope Message (motion.div)
        └── Card (feature variant)
```

### Key Dependencies

- **React**: Component framework
- **Framer Motion**: Animations
- **Lucide React**: Icons (AlertTriangle, Thermometer, FishOff, Trash2)
- **Next.js**: Framework

### Props Interface

```typescript
interface ThreatsToOceanProps {
  className?: string;  // Additional CSS classes
}
```

### Section ID

- **ID:** `threats-to-ocean` (defined in `lib/constants.ts`)
- **Navigation:** Used for smooth scrolling

### Data Structure

```typescript
interface Threat {
  title: string;
  description: string;
  impact: string;
  icon: React.ReactNode;
  stat?: string;
}
```

---

## Content Guidelines

### Tone & Messaging

**Principles:**
- **Serious**: Acknowledge severity of threats
- **Factual**: Use accurate, verified data
- **Hopeful**: Emphasize solutions and action
- **Balanced**: Not alarmist or pessimistic
- **Actionable**: Encourage engagement

**Avoid:**
- Overwhelming statistics
- Doom-and-gloom messaging
- Blame or guilt-tripping
- Unverifiable claims

### Content Accuracy

**Requirements:**
- All statistics must be scientifically verified
- Sources should be credible (NOAA, WWF, UNESCO, etc.)
- Data should be current and accurate
- Claims should be supportable

### Writing Style

- **Clear**: Simple, direct language
- **Factual**: Evidence-based
- **Engaging**: Compelling without being sensational
- **Educational**: Informative
- **Empowering**: Encourages action

---

## Accessibility

### Keyboard Navigation

- All content is keyboard accessible
- Logical reading order
- Focus states visible

### Screen Readers

- Semantic HTML structure
- Descriptive content
- Icon labels where needed
- Statistics announced clearly
- Impact statements read together

### Performance

- Optimized animations
- Efficient rendering
- Reduced motion support
- Lazy loading for below-fold content

---

## Future Enhancements

### Potential Improvements

- [ ] Add interactive data visualizations
- [ ] Include timeline of threat progression
- [ ] Add comparison graphics (before/after)
- [ ] Include regional threat maps
- [ ] Add expandable detail sections
- [ ] Implement solution links
- [ ] Add video content

### Content Enhancements

- [ ] Add more threat categories
- [ ] Include success stories
- [ ] Add progress indicators
- [ ] Include expert quotes
- [ ] Add citation links
- [ ] Include downloadable resources

### Interactive Features

- [ ] Add threat severity indicators
- [ ] Implement interactive maps
- [ ] Add comparison tools
- [ ] Include action calculators
- [ ] Add share functionality

---

## Related Sections

- **Previous Section:** [Life Beneath the Surface](./4-Life-Beneath-the-Surface-section.md)
- **Next Section:** [What Can We Do?](./6-What-Can-We-Do-section.md)
- **Design System:** [Style Guide](../website-guidelines/STYLE_GUIDE.md)
- **Component:** `components/sections/ThreatsToOcean.tsx`

---

## Code Reference

The Threats to the Ocean section implementation can be found at:
- **Component:** `components/sections/ThreatsToOcean.tsx`
- **Constants:** `lib/constants.ts` (section IDs)
- **Utils:** `lib/utils.ts` (utility functions)

---

*Last Updated: Based on current website implementation*
*This is a living document and will be updated as the design evolves.*
