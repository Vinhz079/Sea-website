'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { SECTION_IDS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { AlertTriangle, Thermometer, FishOff, Trash2 } from 'lucide-react';

interface Threat {
  title: string;
  description: string;
  impact: string;
  icon: React.ReactNode;
  stat?: string;
}

const threats: Threat[] = [
  {
    title: 'Plastic Pollution',
    description: 'Millions of tons of plastic enter the ocean each year, harming marine life and ecosystems. Plastic breaks down into microplastics that enter the food chain.',
    impact: 'Over 8 million tons of plastic enter oceans annually',
    icon: <Trash2 className="w-8 h-8 text-[rgba(246,173,85,0.8)]" />,
    stat: '8M+ tons/year',
  },
  {
    title: 'Climate Change',
    description: 'Rising temperatures cause coral bleaching, sea level rise, and ocean acidification. These changes threaten marine ecosystems and coastal communities worldwide.',
    impact: 'Ocean temperatures have risen by 0.7°C since 1900',
    icon: <Thermometer className="w-8 h-8 text-[rgba(246,173,85,0.8)]" />,
    stat: '+0.7°C',
  },
  {
    title: 'Overfishing',
    description: 'Unsustainable fishing practices deplete fish populations faster than they can recover, disrupting marine food webs and threatening species survival.',
    impact: 'Over 90% of large fish populations have been depleted',
    icon: <FishOff className="w-8 h-8 text-[rgba(246,173,85,0.8)]" />,
    stat: '90%+ depleted',
  },
];

interface ThreatsToOceanProps {
  className?: string;
}

export default function ThreatsToOcean({ className }: ThreatsToOceanProps) {
  return (
    <section
      id={SECTION_IDS.threatsToOcean}
      className={cn(
        'relative overflow-hidden section',
        className
      )}
    >
      {/* Background - darker, more serious tone */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050B12] via-[#0A1A2A] to-[#050B12]" />
      
      {/* Subtle warning glow effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 w-full h-full bg-gradient-radial from-[rgba(246,173,85,0.1)] to-transparent" />
      </div>
      
      {/* Grain texture overlay */}
      <div className="absolute inset-0 z-10 texture-grain opacity-25" />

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
          <AlertTriangle className="w-12 h-12 text-[rgba(246,173,85,0.8)] mx-auto mb-6" />
          <h2 className="headline-section mb-4">
            Threats to the Ocean
          </h2>
          <p className="body-large text-[rgba(230,242,248,0.8)] max-w-2xl mx-auto">
            The ocean faces unprecedented challenges. Understanding these threats is the first step toward meaningful action and protection.
          </p>
        </motion.div>

        {/* Threats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16 md:mb-24">
          {threats.map((threat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card variant="feature" className="h-full border-[rgba(246,173,85,0.2)]">
                {/* Icon and Stat */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    {threat.icon}
                  </div>
                  {threat.stat && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                      className="accent-text text-2xl font-bold text-[rgba(246,173,85,0.9)]"
                    >
                      {threat.stat}
                    </motion.div>
                  )}
                </div>

                {/* Content */}
                <h3 className="headline-subsection mb-4 text-xl">
                  {threat.title}
                </h3>
                <p className="body-base text-[rgba(230,242,248,0.9)] mb-4">
                  {threat.description}
                </p>
                <div className="pt-4 border-t border-[rgba(246,173,85,0.1)]">
                  <p className="body-muted text-sm">
                    {threat.impact}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Hope Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '100px' }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <Card variant="feature" className="max-w-3xl mx-auto border-[rgba(111,210,255,0.2)]">
            <h3 className="headline-subsection mb-4">
              The Path Forward
            </h3>
            <p className="body-large text-[rgba(230,242,248,0.9)]">
              While these challenges are significant, they are not insurmountable. Through awareness, action, and collective effort, we can protect and restore the ocean for future generations. The time to act is now.
            </p>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}

