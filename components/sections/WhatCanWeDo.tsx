'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SECTION_IDS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { scrollToSection } from '@/lib/utils';
import { 
  ShoppingBag, 
  Users, 
  BookOpen, 
  Share2, 
  Recycle, 
  Heart 
} from 'lucide-react';

interface Action {
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'individual' | 'community' | 'education';
}

const actions: Action[] = [
  {
    title: 'Reduce Plastic Use',
    description: 'Choose reusable alternatives, avoid single-use plastics, and support businesses committed to sustainable packaging.',
    icon: <Recycle className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    category: 'individual',
  },
  {
    title: 'Make Sustainable Choices',
    description: 'Support sustainable seafood, reduce your carbon footprint, and choose eco-friendly products that protect ocean health.',
    icon: <ShoppingBag className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    category: 'individual',
  },
  {
    title: 'Join Conservation Groups',
    description: 'Connect with local and global organizations working to protect marine ecosystems and advocate for ocean policies.',
    icon: <Users className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    category: 'community',
  },
  {
    title: 'Participate in Cleanups',
    description: 'Join beach and ocean cleanup events in your area. Every piece of trash removed makes a difference.',
    icon: <Heart className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    category: 'community',
  },
  {
    title: 'Learn and Share',
    description: 'Educate yourself about ocean issues and share knowledge with friends, family, and your community.',
    icon: <BookOpen className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    category: 'education',
  },
  {
    title: 'Spread Awareness',
    description: 'Use your voice and platforms to raise awareness about ocean conservation and inspire others to take action.',
    icon: <Share2 className="w-8 h-8 text-[rgba(111,210,255,0.8)]" />,
    category: 'education',
  },
];

interface WhatCanWeDoProps {
  className?: string;
}

export default function WhatCanWeDo({ className }: WhatCanWeDoProps) {
  const handleJoinClick = () => {
    scrollToSection(SECTION_IDS.joinMovement);
  };

  return (
    <section
      id={SECTION_IDS.whatCanWeDo}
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
            What Can We Do?
          </h2>
          <p className="body-large text-[rgba(230,242,248,0.8)] max-w-2xl mx-auto">
            Every action counts. Whether you're making individual choices, joining community efforts, or spreading awareness, you can make a difference for our ocean.
          </p>
        </motion.div>

        {/* Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-24">
          {actions.map((action, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card variant="feature" className="h-full">
                <div className="mb-4">
                  {action.icon}
                </div>
                <div className="mb-2">
                  <span className="body-muted text-xs uppercase tracking-wider">
                    {action.category}
                  </span>
                </div>
                <h3 className="headline-subsection mb-3 text-xl">
                  {action.title}
                </h3>
                <p className="body-base text-[rgba(230,242,248,0.9)]">
                  {action.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '100px' }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <Card variant="feature" className="max-w-3xl mx-auto">
            <h3 className="headline-subsection mb-4">
              Ready to Make a Difference?
            </h3>
            <p className="body-large text-[rgba(230,242,248,0.9)] mb-8">
              Join thousands of others who are taking action to protect our ocean. Together, we can create a wave of change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
                onClick={handleJoinClick}
                className="min-w-[200px]"
              >
                Join the Movement
              </Button>
              <Button
                variant="secondary"
                onClick={handleJoinClick}
                className="min-w-[200px]"
              >
                Subscribe to Updates
              </Button>
            </div>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}

