'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { SECTION_IDS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Droplets, Wind, Heart, Waves } from 'lucide-react';

interface StoryBlock {
  title: string;
  description: string;
  icon: React.ReactNode;
  imagePosition?: 'left' | 'right';
}

const storyBlocks: StoryBlock[] = [
  {
    title: 'Climate Regulator',
    description: 'The ocean absorbs about 30% of the carbon dioxide we produce, acting as a massive carbon sink. It also regulates global temperatures by distributing heat around the planet through ocean currents, making life on Earth possible.',
    icon: <Wind className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    imagePosition: 'left',
  },
  {
    title: 'Life Support System',
    description: 'Over 50% of the world\'s oxygen comes from marine life, particularly phytoplankton. The ocean provides food, medicine, and livelihoods for billions of people worldwide, making it essential for human survival.',
    icon: <Heart className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    imagePosition: 'right',
  },
  {
    title: 'Biodiversity Haven',
    description: 'The ocean is home to an estimated 2.2 million species, though scientists believe millions more remain undiscovered. From the tiniest plankton to the largest whales, marine ecosystems support incredible diversity.',
    icon: <Waves className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    imagePosition: 'left',
  },
];

interface WhyOceanMattersProps {
  className?: string;
}

export default function WhyOceanMatters({ className }: WhyOceanMattersProps) {
  return (
    <section
      id={SECTION_IDS.whyOceanMatters}
      className={cn(
        'relative overflow-hidden section',
        className
      )}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-ocean" />
      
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
            Why the Ocean Matters
          </h2>
          <p className="body-large text-[rgba(230,242,248,0.8)] max-w-2xl mx-auto">
            The ocean is not just a vast body of water—it's the foundation of life on Earth, regulating our climate, producing our oxygen, and supporting countless species.
          </p>
        </motion.div>

        {/* Story Blocks */}
        <div className="space-y-16 md:space-y-24">
          {storyBlocks.map((block, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={cn(
                'grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center',
                block.imagePosition === 'right' && 'md:grid-flow-dense'
              )}
            >
              {/* Image Placeholder */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 + 0.2 }}
                className={cn(
                  'order-2 md:order-1',
                  block.imagePosition === 'right' && 'md:order-2'
                )}
              >
                <Card variant="image" className="aspect-[4/3] overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-[rgba(31,111,168,0.3)] to-[rgba(10,42,67,0.5)] flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="mb-4 flex justify-center">
                        {block.icon}
                      </div>
                      <p className="body-muted text-sm">
                        Image placeholder: {block.title}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: block.imagePosition === 'right' ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                className={cn(
                  'order-1 md:order-2',
                  block.imagePosition === 'right' && 'md:order-1'
                )}
              >
                <Card variant="feature" className="h-full">
                  <div className="mb-4">
                    {block.icon}
                  </div>
                  <h3 className="headline-subsection mb-4">
                    {block.title}
                  </h3>
                  <p className="body-base text-[rgba(230,242,248,0.9)]">
                    {block.description}
                  </p>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '100px' }}
          transition={{ duration: 0.8 }}
          className="mt-20 md:mt-32 text-center"
        >
          <Card variant="feature" className="max-w-3xl mx-auto">
            <Droplets className="w-12 h-12 text-[rgba(111,210,255,0.8)] mx-auto mb-6" />
            <h3 className="headline-subsection mb-4">
              The Ocean Connects Us All
            </h3>
            <p className="body-large text-[rgba(230,242,248,0.9)]">
              Every breath we take, every drop of water we drink, every climate pattern we experience—they all trace back to the ocean. Understanding and protecting this vital ecosystem is not just important, it's essential for our future.
            </p>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}

