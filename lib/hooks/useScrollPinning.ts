'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Hook to apply GSAP ScrollTrigger pinning effect to sections
 * Based on GreenSock's layered pinning pattern from CodePen VwbywPd
 * Creates smooth pinning effect where sections pin as user scrolls
 */
export function useScrollPinning() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Wait for DOM to be ready
    const initScrollPinning = () => {
      // Select all sections (excluding footer)
      const sections = gsap.utils.toArray<HTMLElement>('section.section');
      
      if (sections.length === 0) {
        console.warn('No sections with class "section" found');
        return;
      }

      const triggers: ScrollTrigger[] = [];

      // Create ScrollTrigger for each section
      sections.forEach((section, index) => {
        // Skip footer
        if (section.closest('footer') || section.id.includes('footer')) {
          return;
        }

        // Create pinning trigger with smooth transitions
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: '+=100%', // Pin for 100% of viewport height
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          // Optional: Add markers for debugging (set to true to see pin points)
          markers: false,
          // Add smooth fade effect when pinning
          onEnter: () => {
            gsap.to(section, {
              opacity: 1,
              duration: 0.5,
              ease: 'power2.out',
            });
          },
          onLeave: () => {
            // Section unpins naturally
          },
          onEnterBack: () => {
            gsap.to(section, {
              opacity: 1,
              duration: 0.3,
              ease: 'power2.out',
            });
          },
        });

        triggers.push(trigger);
      });

      // Refresh ScrollTrigger after all triggers are created
      ScrollTrigger.refresh();

      return triggers;
    };

    // Initialize immediately
    const triggers = initScrollPinning();

    // Also initialize on window load to ensure everything is ready
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('load', handleLoad);

    // Cleanup function
    return () => {
      if (triggers) {
        triggers.forEach((trigger) => {
          if (trigger) {
            trigger.kill();
          }
        });
      }
      window.removeEventListener('load', handleLoad);
      // Kill all ScrollTriggers to prevent memory leaks
      ScrollTrigger.getAll().forEach((trigger) => {
        trigger.kill();
      });
    };
  }, []);
}

