'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { SECTION_IDS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface Statistic {
  value: string;
  label: string;
  unit?: string;
  description: string;
}

const statistics: Statistic[] = [
  {
    value: '361',
    label: 'Million',
    unit: 'km²',
    description: 'Total ocean area covering our planet',
  },
  {
    value: '3,700',
    label: 'Meters',
    unit: 'deep',
    description: 'Average depth of the world ocean',
  },
  {
    value: '50-70',
    label: 'Percent',
    description: 'Of Earth\'s oxygen is produced by ocean life',
  },
];

interface OceanAtAGlanceProps {
  className?: string;
}

export default function OceanAtAGlance({ className }: OceanAtAGlanceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax transforms for depth effect
  const surfaceOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const depthOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 1]);
  const statisticsY = useTransform(scrollYProgress, [0.2, 0.8], [100, 0]);
  const statisticsOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 1]);

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.oceanAtAGlance}
      className={cn(
        'relative min-h-screen overflow-hidden section',
        className
      )}
    >
      {/* Ocean Surface Layer - Top of section */}
      <motion.div
        style={{ opacity: surfaceOpacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1F6FA8] via-[#0A2A43] to-[#050B12]" />
        {/* Surface texture effect */}
        <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-[rgba(111,210,255,0.2)] to-transparent" />
      </motion.div>

      {/* Deep Ocean Layer - Transitions in as user scrolls */}
      <motion.div
        style={{ opacity: depthOpacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A2A43] via-[#050B12] to-[#050B12]" />
        {/* Depth light rays effect */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-1 h-full bg-gradient-to-b from-transparent via-[rgba(111,210,255,0.3)] to-transparent blur-sm" />
          <div className="absolute top-1/3 right-1/4 w-1 h-full bg-gradient-to-b from-transparent via-[rgba(111,210,255,0.2)] to-transparent blur-sm" />
          <div className="absolute top-1/2 left-1/2 w-1 h-full bg-gradient-to-b from-transparent via-[rgba(111,210,255,0.15)] to-transparent blur-sm" />
        </div>
      </motion.div>

      {/* Grain texture overlay */}
      <div className="absolute inset-0 z-10 texture-grain opacity-30" />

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
            The Ocean at a Glance
          </h2>
          <p className="body-large text-[rgba(230,242,248,0.8)] max-w-2xl mx-auto">
            From the sunlit surface to the mysterious depths, discover the staggering scale and importance of our world's oceans
          </p>
        </motion.div>

        {/* Statistics Grid */}
        <motion.div
          style={{ y: statisticsY, opacity: statisticsOpacity }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
        >
          {statistics.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card variant="feature" className="text-center h-full">
                {/* Statistic Value */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 + 0.3, type: 'spring' }}
                  className="mb-4"
                >
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="accent-text text-5xl md:text-6xl font-bold">
                      {stat.value}
                    </span>
                    {stat.unit && (
                      <span className="body-base text-[rgba(155,182,201,0.8)]">
                        {stat.unit}
                      </span>
                    )}
                  </div>
                  <div className="accent-text text-xl md:text-2xl mt-2">
                    {stat.label}
                  </div>
                </motion.div>

                {/* Statistic Description */}
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.5 }}
                  className="body-base text-[rgba(230,242,248,0.9)]"
                >
                  {stat.description}
                </motion.p>

                {/* Decorative line */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 + 0.4 }}
                  className="h-0.5 bg-gradient-light mt-6 mx-auto"
                  style={{ maxWidth: '60px' }}
                />
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Visual Transition Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '100px' }}
          transition={{ duration: 1 }}
          className="mt-20 md:mt-32 text-center"
        >
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="inline-block"
          >
            <div className="w-8 h-12 border-2 border-[rgba(111,210,255,0.5)] rounded-full flex items-start justify-center p-2">
              <motion.div
                animate={{
                  y: [0, 16, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-2 h-2 bg-[rgba(111,210,255,0.8)] rounded-full"
              />
            </div>
            <p className="body-muted mt-4 text-sm">
              Scroll to dive deeper
            </p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

