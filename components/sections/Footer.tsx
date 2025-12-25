'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Link } from '@/components/ui/Link';
import { SECTION_IDS, SOCIAL_LINKS, NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { scrollToSection } from '@/lib/utils';
import { 
  Instagram, 
  Twitter, 
  Youtube, 
  Facebook, 
  Linkedin,
  Mail,
  ExternalLink
} from 'lucide-react';

interface FooterProps {
  className?: string;
}

const socialIcons = {
  instagram: Instagram,
  twitter: Twitter,
  youtube: Youtube,
  facebook: Facebook,
  linkedin: Linkedin,
};

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About the Ocean', href: '#ocean-at-a-glance' },
  { label: 'Why It Matters', href: '#why-ocean-matters' },
  { label: 'Life Beneath Surface', href: '#life-beneath-surface' },
  { label: 'Threats', href: '#threats-to-ocean' },
  { label: 'What Can We Do?', href: '#what-can-we-do' },
  { label: 'Join the Movement', href: '#join-movement' },
];

const educationalResources = [
  { label: 'Articles & Research', href: '#', external: false },
  { label: 'Reports', href: '#', external: false },
  { label: 'Learning Materials', href: '#', external: false },
  { label: 'NOAA Ocean', href: 'https://www.noaa.gov/ocean', external: true },
  { label: 'WWF Oceans', href: 'https://www.worldwildlife.org/initiatives/oceans', external: true },
  { label: 'UNESCO Ocean', href: 'https://en.unesco.org/ocean-literacy', external: true },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Use', href: '#' },
  { label: 'Cookie Policy', href: '#' },
];

export default function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id={SECTION_IDS.footer}
      className={cn(
        'relative overflow-hidden section-small',
        className
      )}
    >
      {/* Background - darkest for footer */}
      <div className="absolute inset-0 bg-[#050B12]" />
      
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-light opacity-20" />
      
      {/* Grain texture overlay */}
      <div className="absolute inset-0 z-10 texture-grain opacity-15" />

      {/* Content */}
      <Container className="relative z-20 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 mb-12 md:mb-16">
          {/* Project Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <h3 className="headline-subsection mb-4 text-xl">
              Ocean Awareness
            </h3>
            <p className="body-muted mb-6">
              An educational project dedicated to ocean awareness and protection.
            </p>
            {/* Mini CTA */}
            <button
              onClick={() => scrollToSection(SECTION_IDS.joinMovement)}
              className="body-base text-[rgba(111,210,255,0.9)] hover:text-[rgba(111,210,255,1)] transition-colors flex items-center gap-2 mb-4"
            >
              <Mail className="w-4 h-4" />
              Subscribe to Newsletter
            </button>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="body-base font-semibold mb-4 text-[rgba(230,242,248,0.9)]">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith('#')) {
                        e.preventDefault();
                        scrollToSection(link.href.slice(1));
                      }
                    }}
                    className="body-muted hover:text-[rgba(111,210,255,0.9)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Educational Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="body-base font-semibold mb-4 text-[rgba(230,242,248,0.9)]">
              Resources
            </h4>
            <ul className="space-y-3">
              {educationalResources.map((resource, index) => (
                <li key={index}>
                  <a
                    href={resource.href}
                    target={resource.external ? '_blank' : undefined}
                    rel={resource.external ? 'noopener noreferrer' : undefined}
                    className="body-muted hover:text-[rgba(111,210,255,0.9)] transition-colors flex items-center gap-2"
                  >
                    {resource.label}
                    {resource.external && (
                      <ExternalLink className="w-3 h-3" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="body-base font-semibold mb-4 text-[rgba(230,242,248,0.9)]">
              Follow Us
            </h4>
            <div className="flex flex-wrap gap-4">
              {Object.entries(socialIcons).map(([key, Icon]) => (
                <a
                  key={key}
                  href={SOCIAL_LINKS[key as keyof typeof SOCIAL_LINKS]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[rgba(10,42,67,0.5)] border border-[rgba(31,111,168,0.2)] flex items-center justify-center text-[rgba(111,210,255,0.8)] hover:text-[rgba(111,210,255,1)] hover:border-[rgba(111,210,255,0.4)] transition-all"
                  aria-label={key}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Credits & Legal */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="pt-8 border-t border-[rgba(31,111,168,0.1)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Credits */}
            <div>
              <h5 className="body-sm font-semibold mb-3 text-[rgba(230,242,248,0.9)]">
                Credits & Attribution
              </h5>
              <p className="body-muted text-sm">
                Images, data, and resources from trusted sources including NOAA, WWF, UNESCO, and other ocean conservation organizations.
              </p>
            </div>

            {/* Legal Links */}
            <div>
              <h5 className="body-sm font-semibold mb-3 text-[rgba(230,242,248,0.9)]">
                Legal
              </h5>
              <ul className="flex flex-wrap gap-4">
                {legalLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="body-muted text-sm hover:text-[rgba(111,210,255,0.9)] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center pt-6 border-t border-[rgba(31,111,168,0.1)]">
            <p className="body-muted text-sm">
              © {currentYear} Ocean Awareness Project. All rights reserved.
            </p>
          </div>
        </motion.div>
      </Container>
    </footer>
  );
}

