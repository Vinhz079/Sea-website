// Section IDs for navigation
export const SECTION_IDS = {
  hero: 'hero',
  oceanAtAGlance: 'ocean-at-a-glance',
  whyOceanMatters: 'why-ocean-matters',
  lifeBeneathSurface: 'life-beneath-surface',
  threatsToOcean: 'threats-to-ocean',
  whatCanWeDo: 'what-can-we-do',
  joinMovement: 'join-movement',
  footer: 'footer',
} as const;

// Navigation links
export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'The Ocean at a Glance', href: `#${SECTION_IDS.oceanAtAGlance}` },
  { label: 'Why the Ocean Matters', href: `#${SECTION_IDS.whyOceanMatters}` },
  { label: 'Life Beneath the Surface', href: `#${SECTION_IDS.lifeBeneathSurface}` },
  { label: 'Threats to the Ocean', href: `#${SECTION_IDS.threatsToOcean}` },
  { label: 'What Can We Do?', href: `#${SECTION_IDS.whatCanWeDo}` },
  { label: 'Join the Movement', href: `#${SECTION_IDS.joinMovement}` },
] as const;

// Social media links
export const SOCIAL_LINKS = {
  instagram: '#',
  twitter: '#',
  youtube: '#',
  facebook: '#',
  linkedin: '#',
} as const;

