'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import OceanPanorama from '@/components/effects/OceanPanorama';
import { SECTION_IDS } from '@/lib/constants';
import { scrollToSection } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface HeroProps {
  videoUrl?: string;
  imageUrl?: string;
  depthMapUrl?: string;
  className?: string;
}

export default function Hero({ videoUrl, imageUrl, depthMapUrl, className }: HeroProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading state
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  const handleScrollToNext = () => {
    scrollToSection(SECTION_IDS.oceanAtAGlance);
  };

  return (
    <section
      id={SECTION_IDS.hero}
      className={cn(
        'relative min-h-screen flex items-center justify-center overflow-hidden section',
        className
      )}
    >
      {/* 3D Panorama Ocean Background */}
      <div className="absolute inset-0 z-0">
        <OceanPanorama 
          videoUrl={videoUrl} 
          imageUrl={imageUrl || '/textures/kandao3.jpg'} 
          depthMapUrl={depthMapUrl || '/textures/kandao3_depthmap.jpg'} 
        />
      </div>

      {/* Overlay for content readability */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-[rgba(5,11,18,0.3)] to-[rgba(5,11,18,0.7)]" />

      {/* Loading State */}
      {!isLoaded && (
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[rgba(111,210,255,0.3)] border-t-[rgba(111,210,255,1)] rounded-full animate-spin mb-4" />
            <p className="body-base text-[rgba(111,210,255,0.8)]">Loading immersive experience...</p>
          </div>
        </div>
      )}

      {/* Content */}
      <Container className="relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          {/* Headline */}
          <h1 className="headline-hero mb-6 text-glow">
            The Ocean Is Our Beginning
          </h1>

          {/* Subtitle (optional) */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="body-large mb-8 text-[rgba(230,242,248,0.9)]"
          >
            Dive into the depths of discovery and explore the wonders that lie beneath the surface
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              variant="primary"
              onClick={handleScrollToNext}
              className="min-w-[200px]"
            >
              Explore the Ocean
            </Button>
            <Button
              variant="secondary"
              onClick={handleScrollToNext}
              className="min-w-[200px]"
            >
              Discover More
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <button
            onClick={handleScrollToNext}
            className="flex flex-col items-center gap-2 text-[rgba(111,210,255,0.8)] hover:text-[rgba(111,210,255,1)] transition-colors"
            aria-label="Scroll to next section"
          >
            <span className="body-base text-sm uppercase tracking-wider">Scroll</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </button>
        </motion.div>
      </Container>
    </section>
  );
}

