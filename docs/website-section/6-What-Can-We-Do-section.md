# What Can We Do?
## Individual Actions and Community Involvement

This section empowers visitors by presenting actionable steps they can take to protect the ocean. The design uses a clear categorization system (individual, community, education) and includes strong calls-to-action to join the movement.

---

## Overview

**Purpose:** Transform awareness into action by providing clear, achievable steps that individuals and communities can take to protect the ocean.

**Key Features:**
- Six action categories in responsive grid
- Three action types: Individual, Community, Education
- Clear categorization with labels
- Icon-based visual elements
- Strong CTA section linking to Join Movement
- Scroll-triggered animations

---

## Visual Design

### Background

**Gradient:**
- Ocean gradient: `from-[#0A2A43] via-[#1F6FA8] to-[#050B12]`
- Returns to brighter, more hopeful atmosphere
- Creates positive, action-oriented feeling

**Texture:**
- Grain overlay: 20% opacity
- Maintains organic feel

### Card Grid Layout

**Desktop:**
- 3 columns (lg:grid-cols-3)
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

**Headline:** "What Can We Do?"

**Typography:**
- Font: Playfair Display (headline-section)
- Size: 3rem (48px) desktop, responsive
- Color: #E6F2F8
- Alignment: Center
- Margin: 4rem bottom (16px)

**Subtitle:**
- Text: "Every action counts. Whether you're making individual choices, joining community efforts, or spreading awareness, you can make a difference for our ocean."
- Font: Inter (body-large)
- Size: 1.25rem (20px)
- Color: rgba(230, 242, 248, 0.8)
- Max Width: 2xl container
- Alignment: Center

### Action Categories

Six actionable steps are presented in a responsive grid:

#### Individual Actions

**1. Reduce Plastic Use**
- **Icon:** Recycle (Lucide React)
- **Category:** "individual"
- **Description:** "Choose reusable alternatives, avoid single-use plastics, and support businesses committed to sustainable packaging."

**2. Make Sustainable Choices**
- **Icon:** ShoppingBag (Lucide React)
- **Category:** "individual"
- **Description:** "Support sustainable seafood, reduce your carbon footprint, and choose eco-friendly products that protect ocean health."

#### Community Actions

**3. Join Conservation Groups**
- **Icon:** Users (Lucide React)
- **Category:** "community"
- **Description:** "Connect with local and global organizations working to protect marine ecosystems and advocate for ocean policies."

**4. Participate in Cleanups**
- **Icon:** Heart (Lucide React)
- **Category:** "community"
- **Description:** "Join beach and ocean cleanup events in your area. Every piece of trash removed makes a difference."

#### Education Actions

**5. Learn and Share**
- **Icon:** BookOpen (Lucide React)
- **Category:** "education"
- **Description:** "Educate yourself about ocean issues and share knowledge with friends, family, and your community."

**6. Spread Awareness**
- **Icon:** Share2 (Lucide React)
- **Category:** "education"
- **Description:** "Use your voice and platforms to raise awareness about ocean conservation and inspire others to take action."

### Action Card Design

**Layout:**
- Variant: "feature" card
- Full height for consistency
- Padding: Standard card padding
- Background: Semi-transparent with ocean colors

**Visual Elements:**
- **Icon:**
  - Large (w-8 h-8)
  - Accent color: rgba(111, 210, 255, 0.8)
  - Position: Top of card

- **Category Label:**
  - Uppercase, tracking-wider
  - Small text, muted color
  - Position: Below icon

- **Title:**
  - Subsection headline, xl size
  - Bold, readable

- **Description:**
  - Body text
  - Clear, actionable language

### CTA Section

**Title:** "Ready to Make a Difference?"
**Content:** "Join thousands of others who are taking action to protect our ocean. Together, we can create a wave of change."

**Buttons:**
- **Primary:** "Join the Movement" (scrolls to Join Movement section)
- **Secondary:** "Subscribe to Updates" (scrolls to Join Movement section)

**Design:**
- Centered card with max-width
- Prominent buttons
- Encourages immediate action
- Links to newsletter signup

---

## Animation & Interactions

### Entrance Animations

**Section Title:**
- Initial: opacity 0, y: 30px
- Animate: opacity 1, y: 0
- Duration: 0.8s
- Trigger: In view (once)
- Viewport: -100px margin

**Action Cards:**
- Initial: opacity 0, y: 50px
- Animate: opacity 1, y: 0
- Duration: 0.6s
- Delay: Staggered (0.1s per card)
- Trigger: In view (once)

**CTA Section:**
- Initial: opacity 0, y: 30px
- Animate: opacity 1, y: 0
- Duration: 0.8s
- Trigger: In view (once)
- Viewport: 100px margin

---

## Responsive Design

### Mobile (< 640px)

**Layout:**
- Actions: Single column
- Gap: 1.5rem (24px)
- Padding: py-20 (5rem vertical)
- Typography: Scaled down
- Buttons: Stacked vertically

**Considerations:**
- Simplified animations
- Optimized performance
- Touch-friendly spacing

### Tablet (640px - 1024px)

**Layout:**
- Actions: Two columns
- Gap: 2rem (32px)
- Padding: py-32 (8rem vertical)
- Typography: Medium scale
- Buttons: Can be side-by-side

### Desktop (> 1024px)

**Layout:**
- Actions: Three columns
- Gap: 1.5-2rem (24-32px)
- Padding: py-32 (8rem vertical)
- Typography: Full scale
- Buttons: Side-by-side

---

## Technical Implementation

### Component Structure

```typescript
WhatCanWeDo
├── Background Gradient
├── Grain Texture Overlay
└── Container
    ├── Section Title (motion.div)
    ├── Actions Grid (div)
    │   └── Action Card (motion.div)
    │       └── Card (feature variant)
    │           ├── Icon
    │           ├── Category Label
    │           ├── Title
    │           └── Description
    └── CTA Section (motion.div)
        └── Card (feature variant)
            ├── Title
            ├── Content
            └── Buttons
```

### Key Dependencies

- **React**: Component framework
- **Framer Motion**: Animations
- **Lucide React**: Icons (ShoppingBag, Users, BookOpen, Share2, Recycle, Heart)
- **Next.js**: Framework

### Props Interface

```typescript
interface WhatCanWeDoProps {
  className?: string;  // Additional CSS classes
}
```

### Section ID

- **ID:** `what-can-we-do` (defined in `lib/constants.ts`)
- **Navigation:** Used for smooth scrolling

### Scroll Functionality

**CTA Buttons:**
- Use `scrollToSection` utility
- Target: `#join-movement` section
- Smooth scroll behavior
- Accessible keyboard navigation

### Data Structure

```typescript
interface Action {
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'individual' | 'community' | 'education';
}
```

---

## Content Guidelines

### Action Selection

**Criteria:**
- **Achievable**: Realistic for most people
- **Clear**: Easy to understand
- **Impactful**: Makes a real difference
- **Diverse**: Different types of actions
- **Inspiring**: Encourages engagement

### Writing Style

- **Action-oriented**: Use active verbs
- **Clear**: Simple, direct language
- **Encouraging**: Positive, empowering tone
- **Specific**: Concrete actions, not vague
- **Inclusive**: Accessible to all audiences

### Categorization

**Individual:**
- Personal choices and habits
- Daily actions
- Consumer decisions

**Community:**
- Group activities
- Local involvement
- Collective action

**Education:**
- Learning and sharing
- Awareness building
- Knowledge dissemination

---

## Accessibility

### Keyboard Navigation

- All cards are keyboard accessible
- Buttons have clear focus states
- Logical tab order
- Enter/Space activates buttons

### Screen Readers

- Semantic HTML structure
- Descriptive content
- Icon labels where needed
- Category labels announced
- Action descriptions clear

### Performance

- Optimized animations
- Efficient rendering
- Reduced motion support
- Lazy loading for below-fold content

---

## Future Enhancements

### Potential Improvements

- [ ] Add action tracking/progress indicators
- [ ] Include local action finder
- [ ] Add shareable action cards
- [ ] Implement action checklist
- [ ] Add impact calculators
- [ ] Include success stories
- [ ] Add resource links

### Content Enhancements

- [ ] Add more action categories
- [ ] Include seasonal actions
- [ ] Add difficulty levels
- [ ] Include time estimates
- [ ] Add impact metrics
- [ ] Include expert tips

### Interactive Features

- [ ] Add action commitment feature
- [ ] Implement social sharing
- [ ] Add action reminders
- [ ] Include community board
- [ ] Add action tracking

---

## Related Sections

- **Previous Section:** [Threats to the Ocean](./5-Threats-to-the-Ocean-section.md)
- **Next Section:** [Join the Movement](./7-Join-the-Movement-section.md)
- **Design System:** [Style Guide](../website-guidelines/STYLE_GUIDE.md)
- **Component:** `components/sections/WhatCanWeDo.tsx`

---

## Code Reference

The What Can We Do section implementation can be found at:
- **Component:** `components/sections/WhatCanWeDo.tsx`
- **Constants:** `lib/constants.ts` (section IDs)
- **Utils:** `lib/utils.ts` (scrollToSection function)

---

*Last Updated: Based on current website implementation*
*This is a living document and will be updated as the design evolves.*
