# Footer Section
## Project Information, Links, and Credits

The Footer section provides essential site information, navigation links, educational resources, social media connections, and legal information. It serves as the final touchpoint for visitors and maintains the ocean theme throughout.

---

## Overview

**Purpose:** Provide comprehensive site navigation, resources, and project information while maintaining brand consistency and accessibility.

**Key Features:**
- Project/brand information
- Quick navigation links
- Educational resources with external links
- Social media links
- Credits and attribution
- Legal links
- Copyright information
- Responsive grid layout

---

## Visual Design

### Background

**Color:**
- Darkest background: `#050B12`
- Represents the deepest ocean
- Creates strong contrast for content

**Border:**
- Top border: Gradient light effect
- Opacity: 20%
- Subtle separation from content above

**Texture:**
- Grain overlay: 15% opacity
- Subtle, less pronounced than other sections

### Layout

**Grid System:**
- Desktop: 4 columns (lg:grid-cols-4)
- Tablet: 2 columns (md:grid-cols-2)
- Mobile: 1 column (grid-cols-1)
- Gap: 3rem (48px) desktop, 2rem (32px) tablet

---

## Content Specifications

### 1. Project / Brand Info

**Title:** "Ocean Awareness"
**Description:** "An educational project dedicated to ocean awareness and protection."

**Content:**
- Project name/logo area
- Brief mission statement
- Mini CTA: "Subscribe to Newsletter"
  - Icon: Mail (Lucide React)
  - Links to Join Movement section
  - Hover effect

**Typography:**
- Title: Subsection headline, xl size
- Description: Muted body text
- CTA: Body base, accent color

### 2. Quick Links

**Title:** "Quick Links"

**Links:**
- Home (#hero)
- About the Ocean (#ocean-at-a-glance)
- Why It Matters (#why-ocean-matters)
- Life Beneath Surface (#life-beneath-surface)
- Threats (#threats-to-ocean)
- What Can We Do? (#what-can-we-do)
- Join the Movement (#join-movement)

**Functionality:**
- Smooth scroll to sections
- Anchor link handling
- Hover effects
- Accessible navigation

**Typography:**
- Title: Body base, semibold
- Links: Muted body text
- Hover: Accent color

### 3. Educational & Resources

**Title:** "Resources"

**Internal Links:**
- Articles & Research (#)
- Reports (#)
- Learning Materials (#)

**External Links (with icon):**
- NOAA Ocean (https://www.noaa.gov/ocean)
- WWF Oceans (https://www.worldwildlife.org/initiatives/oceans)
- UNESCO Ocean (https://en.unesco.org/ocean-literacy)

**Functionality:**
- External links open in new tab
- ExternalLink icon for external links
- Proper rel attributes (noopener noreferrer)
- Hover effects

**Typography:**
- Title: Body base, semibold
- Links: Muted body text
- External indicator: Small icon

### 4. Social Links

**Title:** "Follow Us"

**Social Platforms:**
- Instagram
- X / Twitter
- YouTube
- Facebook
- LinkedIn

**Design:**
- Icon buttons in grid
- Size: w-10 h-10
- Background: Semi-transparent with border
- Hover: Border and text color change
- Accessible labels

**Icons:**
- Instagram (Lucide React)
- Twitter (Lucide React)
- Youtube (Lucide React)
- Facebook (Lucide React)
- Linkedin (Lucide React)

**Styling:**
- Rounded corners (rounded-lg)
- Border: rgba(31, 111, 168, 0.2)
- Background: rgba(10, 42, 67, 0.5)
- Hover: Accent color, enhanced border

### 5. Credits & Attribution

**Title:** "Credits & Attribution"

**Content:**
- Image credits
- Data sources
- Video/sound credits
- Trusted sources mentioned:
  - NOAA
  - WWF
  - UNESCO
  - Other ocean conservation organizations

**Typography:**
- Title: Body small, semibold
- Content: Muted body text, small size

**Purpose:**
- Important for educational projects
- Builds credibility
- Proper attribution
- Legal compliance

### 6. Legal / Meta

**Title:** "Legal"

**Links:**
- Privacy Policy (#)
- Terms of Use (#)
- Cookie Policy (#)

**Typography:**
- Title: Body small, semibold
- Links: Muted body text, small size
- Hover: Accent color

**Layout:**
- Flex wrap layout
- Gap between links
- Accessible spacing

### 7. Copyright

**Content:**
- "© {currentYear} Ocean Awareness Project. All rights reserved."

**Typography:**
- Muted body text, small size
- Centered alignment

**Styling:**
- Border-top separator
- Padding-top for spacing
- Subtle appearance

---

## Animation & Interactions

### Entrance Animations

**All Sections:**
- Initial: opacity 0, y: 20px
- Animate: opacity 1, y: 0
- Duration: 0.6s
- Delay: Staggered (0.1s per section)
- Trigger: In view (once)

**Credits & Legal:**
- Initial: opacity 0
- Animate: opacity 1
- Duration: 0.6s
- Trigger: In view (once)

### Hover Effects

**Links:**
- Color transition to accent
- Smooth, subtle effect
- Maintains readability

**Social Icons:**
- Border color change
- Text color change
- Scale effect (optional)
- Smooth transitions

**Newsletter CTA:**
- Color transition
- Icon emphasis
- Clear feedback

---

## Responsive Design

### Mobile (< 640px)

**Layout:**
- Single column
- Gap: 3rem (48px)
- Padding: py-16 (4rem vertical)
- Typography: Scaled down

**Considerations:**
- Stacked sections
- Touch-friendly spacing
- Readable text sizes

### Tablet (640px - 1024px)

**Layout:**
- Two columns
- Gap: 2rem (32px)
- Padding: py-20 (5rem vertical)
- Typography: Medium scale

### Desktop (> 1024px)

**Layout:**
- Four columns
- Gap: 3rem (48px)
- Padding: py-20 (5rem vertical)
- Typography: Full scale

---

## Technical Implementation

### Component Structure

```typescript
Footer
├── Background
├── Top Border
├── Grain Texture Overlay
└── Container
    ├── Main Grid
    │   ├── Project Info (motion.div)
    │   │   ├── Title
    │   │   ├── Description
    │   │   └── Newsletter CTA
    │   ├── Quick Links (motion.div)
    │   │   ├── Title
    │   │   └── Links List
    │   ├── Resources (motion.div)
    │   │   ├── Title
    │   │   └── Links List
    │   └── Social Links (motion.div)
    │       ├── Title
    │       └── Social Icons Grid
    └── Bottom Section
        ├── Credits & Legal (motion.div)
        │   ├── Credits
        │   └── Legal Links
        └── Copyright
```

### Key Dependencies

- **React**: Component framework
- **Framer Motion**: Animations
- **Lucide React**: Icons (Instagram, Twitter, Youtube, Facebook, Linkedin, Mail, ExternalLink)
- **Next.js**: Framework

### Props Interface

```typescript
interface FooterProps {
  className?: string;  // Additional CSS classes
}
```

### Section ID

- **ID:** `footer` (defined in `lib/constants.ts`)
- **Navigation:** Used for anchor links

### Constants

**Social Links:**
- Defined in `lib/constants.ts`
- Object with platform keys
- URLs for each platform

**Quick Links:**
- Array of link objects
- Label and href
- Section IDs for scrolling

**Educational Resources:**
- Array of resource objects
- Label, href, external flag
- Trusted external sources

**Legal Links:**
- Array of legal link objects
- Label and href
- Placeholder URLs (to be updated)

### Scroll Functionality

**Quick Links:**
- Use `scrollToSection` utility
- Handle anchor links
- Smooth scroll behavior
- Prevent default for hash links

---

## Content Guidelines

### Project Description

**Requirements:**
- Clear, concise mission statement
- One sentence maximum
- Professional tone
- Aligned with project goals

### Link Organization

**Quick Links:**
- Main site navigation
- Logical order
- Clear labels
- Accessible

**Resources:**
- Mix of internal and external
- Trusted sources only
- Clear external indicators
- Relevant to ocean conservation

### Social Media

**Platforms:**
- Major platforms only
- Active accounts preferred
- Consistent branding
- Regular updates

### Credits

**Requirements:**
- Accurate attribution
- Credible sources
- Current information
- Proper formatting

---

## Accessibility

### Keyboard Navigation

- All links keyboard accessible
- Logical tab order
- Clear focus states
- Skip links (if implemented)

### Screen Readers

- Semantic HTML structure
- Proper heading hierarchy
- Descriptive link text
- ARIA labels for icons
- External link indicators

### Link Accessibility

- Descriptive link text
- External link indicators
- Proper rel attributes
- Clear focus states
- Accessible spacing

---

## Future Enhancements

### Potential Improvements

- [ ] Add newsletter signup form in footer
- [ ] Include site map
- [ ] Add search functionality
- [ ] Include language selector
- [ ] Add accessibility statement
- [ ] Include contact information
- [ ] Add back-to-top button

### Content Enhancements

- [ ] Expand resource links
- [ ] Add blog/articles section
- [ ] Include partner organizations
- [ ] Add donation links
- [ ] Include volunteer opportunities
- [ ] Add event calendar

### Interactive Features

- [ ] Add newsletter signup inline
- [ ] Implement social share buttons
- [ ] Add feedback form
- [ ] Include live chat (optional)
- [ ] Add accessibility tools

---

## Legal Considerations

### Required Links

**Privacy Policy:**
- GDPR compliance (if applicable)
- Data collection practices
- User rights
- Contact information

**Terms of Use:**
- Usage guidelines
- Intellectual property
- Liability disclaimers
- User responsibilities

**Cookie Policy:**
- Cookie usage
- Types of cookies
- User consent
- Management options

### Attribution

**Image Credits:**
- Proper licensing
- Source attribution
- Usage rights
- Contact for removal

**Data Sources:**
- Scientific accuracy
- Source citations
- Update dates
- Verification

---

## Related Sections

- **Previous Section:** [Join the Movement](./7-Join-the-Movement-section.md)
- **Design System:** [Style Guide](../website-guidelines/STYLE_GUIDE.md)
- **Component:** `components/sections/Footer.tsx`

---

## Code Reference

The Footer section implementation can be found at:
- **Component:** `components/sections/Footer.tsx`
- **Constants:** `lib/constants.ts` (section IDs, social links, navigation)
- **Utils:** `lib/utils.ts` (scrollToSection function)

---

*Last Updated: Based on current website implementation*
*This is a living document and will be updated as the design evolves.*
