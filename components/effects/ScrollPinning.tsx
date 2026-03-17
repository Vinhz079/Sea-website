'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollPinningProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Component that applies GSAP ScrollTrigger pinning effect
 * Based on GreenSock's layered pinning pattern
 */
export default function ScrollPinning({ children, className }: ScrollPinningProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return;

    const sections = containerRef.current.querySelectorAll<HTMLElement>('.scroll-section');
    
    if (sections.length === 0) return;

    const triggers: ScrollTrigger[] = [];

    sections.forEach((section, index) => {
      // Skip footer sections
      if (section.closest('footer') || section.id.includes('footer')) {
        return;
      }

      // Create pinning trigger for each section
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=100%', // Pin for 100% of viewport height
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        // Add smooth fade-in effect
        onEnter: () => {
          gsap.fromTo(
            section,
            { opacity: 0.8 },
            { opacity: 1, duration: 0.6, ease: 'power2.out' }
          );
        },
        onLeave: () => {
          // Section unpins naturally
        },
        onEnterBack: () => {
          gsap.to(section, {
            opacity: 1,
            duration: 0.4,
            ease: 'power2.out',
          });
        },
      });

      triggers.push(trigger);
    });

    // Refresh ScrollTrigger after all triggers are created
    ScrollTrigger.refresh();

    // Cleanup
    return () => {
      triggers.forEach((trigger) => {
        if (trigger) {
          trigger.kill();
        }
      });
      ScrollTrigger.getAll().forEach((trigger) => {
        if (triggers.includes(trigger)) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

