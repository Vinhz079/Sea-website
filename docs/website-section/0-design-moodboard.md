# General Design Moodboard
## Visual Inspiration and Aesthetic Direction

This document outlines the visual inspiration, design references, and aesthetic principles that guide the Sea Website project. All design decisions should align with these foundational concepts.

---

## Inspiration References

### Reference 1: Apple – Environment / Product Films

**URL:** https://www.apple.com/environment/

**Screenshot Reference:** Hero video featuring ocean scenes with dynamic lighting effects

**What We Liked:**
- **Fullscreen video experience**: Slow, emotional, cinematic pacing that creates an immersive atmosphere
- **Minimalist typography**: Generous whitespace and breathing room that allows content to shine
- **Deep blue color palette**: Rich ocean blues combined with reflective light effects that mimic water surface reflections
- **Premium feel**: High-quality production values that elevate the educational content

**Application in Our Design:**
- Fullscreen 3D panorama background in Hero section using Three.js
- Minimalist typography with Playfair Display for headlines
- Deep ocean color palette (#0A2A43, #1F6FA8, #6FD2FF)
- Smooth, cinematic transitions throughout

---

### Reference 2: National Geographic – Ocean

**URL:** https://www.nationalgeographic.com/environment/oceans/

**Screenshot Reference:** Deep ocean photography with rich depth and detail

**What We Liked:**
- **Strong storytelling**: Narrative-driven content that educates while inspiring
- **Authentic imagery**: Realistic, high-quality photographs with rich depth and detail
- **Respect for nature**: Tone that honors the ocean's majesty and importance
- **Educational focus**: Content that informs without overwhelming

**Application in Our Design:**
- Storytelling sections (Why the Ocean Matters, Life Beneath the Surface)
- High-quality image placeholders ready for real ocean photography
- Respectful, serious but not pessimistic tone in Threats section
- Educational content structure with clear hierarchy

---

### Reference 3: Awwwards – Immersive Web

**URL:** https://www.awwwards.com/

**Screenshot Reference:** WebGL and motion background examples

**What We Liked:**
- **Smooth transitions**: Seamless section transitions that feel natural
- **Subtle interactions**: Interactive elements that enhance without distracting
- **Depth perception**: Visual effects that create a sense of "diving deeper into the ocean"
- **Modern web technologies**: Use of Three.js, WebGL, and advanced CSS for immersive experiences

**Application in Our Design:**
- Three.js panorama effect with depth mapping in Hero section
- Parallax scrolling effects in Ocean at a Glance section
- Smooth scroll-triggered animations using Framer Motion
- Progressive depth transitions from surface to deep ocean

---

## Aesthetic Keywords

The following keywords guide all design decisions:

- **Deep Blue**: The primary color palette evokes the mysterious depths of the ocean
- **Immersive**: Fullscreen experiences that draw users into the content
- **Calm**: Peaceful, meditative pacing that reflects the ocean's tranquility
- **Mysterious**: Sense of wonder and discovery about the unknown depths
- **Premium**: High-quality production values that elevate the educational mission
- **Minimal**: Clean, uncluttered interfaces that focus attention on content
- **Fluid**: Smooth, organic motion that mimics water movement
- **Cinematic**: Film-like quality in transitions and visual storytelling
- **Organic**: Natural, flowing shapes and movements
- **Vast**: Sense of scale and immensity of the ocean

---

## Color Palette

### Theme: Dark Mode (Deep Ocean)

The color palette is designed to mimic the ocean's depth, from the sunlit surface to the abyssal darkness.

#### Primary Colors

**Primary: #0A2A43**
- Deep ocean blue – creates a sense of mystery, depth, and vastness
- Used for: Main UI elements, cards, section backgrounds, primary buttons
- Psychological effect: Calm, mysterious, profound

**Secondary: #1F6FA8**
- Ocean blue – represents life and movement
- Used for: Interactive elements, hover states, secondary actions, gradients
- Psychological effect: Active, alive, dynamic

**Accent: #6FD2FF**
- Bright light blue – like sunlight piercing through water
- Used for: CTAs, highlights, important information, icons, links
- Psychological effect: Hope, clarity, visibility

#### Background Colors

**Background Primary: #050B12**
- Almost black – simulates the deepest ocean layer
- Used for: Main page background, footer, deepest sections
- Creates contrast and makes content pop

**Background Secondary: #0A2A43**
- Same as primary color, used for layered depth effects
- Used for: Card backgrounds, section overlays, depth layers

**Background Overlay: rgba(5, 11, 18, 0.85)**
- Semi-transparent overlay for content readability
- Used for: Text overlays on video/3D backgrounds

#### Text Colors

**Text Primary: #E6F2F8**
- Light, highly readable text color
- Used for: All body text, headings, primary content
- High contrast against dark backgrounds

**Text Muted: #9BB6C9**
- Secondary text color for less important information
- Used for: Captions, metadata, secondary descriptions, labels

**Text Accent: #6FD2FF**
- Accent color for highlights and links
- Used for: Links, hover states, emphasis, interactive text

#### Semantic Colors

**Success: #4FD1C7** (Teal)
- Positive actions, success messages
- Used for: Form success states, positive indicators

**Warning: #F6AD55** (Warm Amber)
- Caution, warnings, important notices
- Used for: Threat indicators, warning messages

**Error: #FC8181** (Soft Red)
- Errors, critical warnings
- Used for: Form errors, critical alerts

#### Gradient Colors

**Ocean Gradient:** `linear-gradient(180deg, #0A2A43 0%, #1F6FA8 50%, #050B12 100%)`
- Primary section background gradient
- Mimics ocean depth from surface to deep

**Light Gradient:** `linear-gradient(135deg, #1F6FA8 0%, #6FD2FF 100%)`
- Used for: Button backgrounds, light effects, highlights

**Deep Gradient:** `linear-gradient(180deg, #6FD2FF 0%, #0A2A43 100%)`
- Used for: Depth transitions, overlay effects

#### Glow Colors

**Accent Glow: rgba(111, 210, 255, 0.3)**
- Primary glow effect for interactive elements

**Secondary Glow: rgba(31, 111, 168, 0.2)**
- Subtle glow for depth effects

**Soft Glow: rgba(111, 210, 255, 0.1)**
- Very subtle glow for ambient lighting

---

## Typography

### Font Families

**Headlines: Playfair Display**
- Elegant, emotional, perfect for storytelling about nature
- Serif font that adds sophistication and warmth
- Used for: Hero headlines, section titles, major headings
- Creates: Emotional connection, premium feel, timeless quality

**Body: Inter**
- Highly readable, modern, balanced with artistic headlines
- Sans-serif font for optimal readability
- Used for: All body text, descriptions, UI elements
- Creates: Clarity, accessibility, modern feel

**Accent: Cinzel**
- Classic, timeless, for quotes and special elements
- Serif font with historical gravitas
- Used for: Large statistics, quotes, special callouts, decorative text
- Creates: Sense of permanence, importance, classical elegance

**Alternative (Modern Option): DM Serif Display**
- If a more modern serif is desired, DM Serif Display can replace Playfair Display
- Slightly more contemporary while maintaining elegance

### Typography Scale

The typography system uses a consistent scale for hierarchy:

- **Hero Headlines**: 4rem (64px) – Playfair Display, bold
- **Section Headlines**: 3rem (48px) – Playfair Display, bold
- **Subsection Headlines**: 1.875rem (30px) – Playfair Display, semibold
- **Large Body**: 1.25rem (20px) – Inter, regular
- **Base Body**: 1rem (16px) – Inter, regular
- **Small Body**: 0.875rem (14px) – Inter, regular
- **Accent Text**: Variable – Cinzel, for statistics and special elements

### Typography Guidelines

- **Line Height**: 1.6 for body text, 1.2 for headlines
- **Letter Spacing**: Normal for body, slightly increased for uppercase labels
- **Font Weight**: Regular (400) for body, Bold (700) for headlines
- **Text Alignment**: Center for hero/section titles, left for body content

---

## Visual Effects & Textures

### Subtle Grain / Noise

**Purpose:** Create a natural, organic feel that prevents the design from feeling too "digital"

**Implementation:**
- CSS texture overlay with low opacity (20-30%)
- Applied to section backgrounds
- Creates: Film-like quality, natural texture, depth

**Usage:**
- Applied via `.texture-grain` class
- Opacity varies by section (20-30% typically)
- Does not interfere with readability

### Soft Gradients (Blue → Teal → Black)

**Purpose:** Mimic how light fades and disperses in water

**Implementation:**
- Multi-stop gradients using ocean color palette
- Direction: Top to bottom (surface to depth)
- Creates: Sense of depth, natural light behavior, smooth transitions

**Usage:**
- Section backgrounds
- Card backgrounds
- Overlay effects
- Button backgrounds

### Light Glow (Low Opacity)

**Purpose:** Simulate bioluminescent marine life and light rays in water

**Implementation:**
- Subtle glow effects using accent color (#6FD2FF)
- Low opacity (10-30%) to avoid overwhelming
- Applied to: CTAs, icons, interactive elements, decorative light rays

**Usage:**
- Button hover states
- Icon highlights
- Decorative light ray effects in backgrounds
- Interactive element feedback

### Parallax Depth

**Purpose:** Create a sense of diving deeper into the ocean as users scroll

**Implementation:**
- Multiple layers moving at different speeds
- Surface layer fades out, depth layer fades in
- Scroll-triggered opacity and position transforms
- Creates: Immersive depth perception, sense of movement

**Usage:**
- Ocean at a Glance section (surface to depth transition)
- Background layers in various sections
- Scroll-triggered animations using Framer Motion

### Smooth Motion (ease-in-out)

**Purpose:** Mimic the slow, flowing movement of water

**Implementation:**
- All animations use ease-in-out timing functions
- Slow, deliberate pacing (0.6-0.8s typical duration)
- Creates: Calm, meditative feel, natural movement

**Usage:**
- Page transitions
- Scroll-triggered animations
- Hover effects
- Component entrance animations

---

## Design Principles

### 1. Depth-First Design
Every section should create a sense of depth, from the sunlit surface to the abyssal depths. Use gradients, parallax, and layering to achieve this.

### 2. Content Hierarchy
Important information should be immediately visible. Use typography scale, color contrast, and spacing to guide the eye.

### 3. Emotional Storytelling
The design should evoke emotion and wonder. Use imagery, motion, and typography to tell the ocean's story.

### 4. Accessibility First
Beautiful design must be accessible. Ensure sufficient contrast, readable fonts, and keyboard navigation.

### 5. Performance Conscious
Immersive experiences should not sacrifice performance. Optimize images, lazy load content, and use efficient animations.

### 6. Mobile Responsive
The ocean's beauty should be accessible on all devices. Design mobile-first, then enhance for larger screens.

---

## Implementation Notes

### Current Implementation Status

- ✅ Color palette defined in CSS variables (`app/globals.css`)
- ✅ Typography system implemented with Google Fonts
- ✅ Texture grain effect via CSS
- ✅ Gradient backgrounds in all sections
- ✅ Parallax effects using Framer Motion
- ✅ Three.js panorama with depth mapping in Hero
- ✅ Smooth animations throughout

### Future Enhancements

- [ ] Add more realistic ocean imagery
- [ ] Enhance depth effects with additional parallax layers
- [ ] Add more bioluminescent glow effects
- [ ] Implement particle effects for depth perception
- [ ] Add sound design for full immersion

---

## References & Resources

- **Three.js Documentation**: https://threejs.org/
- **Framer Motion**: https://www.framer.com/motion/
- **Google Fonts**: Playfair Display, Inter, Cinzel
- **Color Contrast Checker**: https://webaim.org/resources/contrastchecker/
- **Ocean Photography**: Consider Unsplash, Pexels, or National Geographic

---

*Last Updated: Based on current website implementation*
*This is a living document and will be updated as the design evolves.*
