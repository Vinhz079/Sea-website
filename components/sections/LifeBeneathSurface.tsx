'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { SECTION_IDS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Fish, Waves, Sparkles, Eye } from 'lucide-react';

interface MarineLife {
  title: string;
  description: string;
  icon: React.ReactNode;
  habitat: string;
}

const marineLife: MarineLife[] = [
  {
    title: 'Majestic Whales',
    description: 'The largest animals on Earth, whales play crucial roles in ocean ecosystems. Their migrations span thousands of miles, and their songs echo through the depths.',
    icon: <Waves className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    habitat: 'Deep Ocean',
  },
  {
    title: 'Coral Reefs',
    description: 'Often called the "rainforests of the sea," coral reefs support 25% of all marine species despite covering less than 1% of the ocean floor.',
    icon: <Fish className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    habitat: 'Tropical Waters',
  },
  {
    title: 'Bioluminescent Creatures',
    description: 'In the darkest depths, life creates its own light. From jellyfish to deep-sea fish, bioluminescence illuminates the mysterious world below.',
    icon: <Sparkles className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    habitat: 'Deep Sea',
  },
  {
    title: 'Microscopic Plankton',
    description: 'The foundation of ocean food webs, these tiny organisms produce most of Earth\'s oxygen and form the base of marine ecosystems.',
    icon: <Eye className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    habitat: 'Surface Waters',
  },
];

interface LifeBeneathSurfaceProps {
  className?: string;
}

export default function LifeBeneathSurface({ className }: LifeBeneathSurfaceProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id={SECTION_IDS.lifeBeneathSurface}
      className={cn(
        'relative overflow-hidden section',
        className
      )}
    >
      {/* Background gradient - deeper ocean */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050B12] via-[#0A2A43] to-[#050B12]" />
      
      {/* Subtle light rays effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[rgba(111,210,255,0.3)] to-transparent blur-sm" />
        <div className="absolute top-1/3 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[rgba(111,210,255,0.2)] to-transparent blur-sm" />
      </div>
      
      {/* Grain texture overlay */}
      <div className="absolute inset-0 z-10 texture-grain opacity-20" />

      {/* Content */}
      <Container className="relative z-20 py-20 md:py-32">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="headline-section mb-4">
            Life Beneath the Surface
          </h2>
          <p className="body-large text-[rgba(230,242,248,0.8)] max-w-2xl mx-auto">
            From the sunlit shallows to the abyssal depths, the ocean teems with life in forms both familiar and fantastical.
          </p>
        </motion.div>

        {/* Marine Life Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {marineLife.map((life, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <Card 
                variant="feature" 
                className={cn(
                  'h-full cursor-pointer transition-all duration-300',
                  hoveredIndex === index && 'transform scale-105'
                )}
              >
                {/* Image Placeholder */}
                <div className="mb-6 aspect-[4/3] overflow-hidden rounded-lg bg-gradient-to-br from-[rgba(31,111,168,0.3)] to-[rgba(10,42,67,0.5)] flex items-center justify-center">
                  <motion.div
                    animate={hoveredIndex === index ? { scale: 1.1 } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="text-center p-4"
                  >
                    {life.icon}
                  </motion.div>
                </div>

                {/* Content */}
                <div className="mb-2">
                  <span className="body-muted text-xs uppercase tracking-wider">
                    {life.habitat}
                  </span>
                </div>
                <h3 className="headline-subsection mb-3 text-xl">
                  {life.title}
                </h3>
                <p className="body-base text-[rgba(230,242,248,0.9)]">
                  {life.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '100px' }}
          transition={{ duration: 0.8 }}
          className="mt-20 md:mt-32 text-center"
        >
          <p className="body-large text-[rgba(230,242,248,0.8)] max-w-2xl mx-auto">
            Scientists estimate that over 90% of ocean species remain undiscovered. Each dive reveals new wonders, reminding us how much we have yet to learn about our planet's greatest frontier.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

