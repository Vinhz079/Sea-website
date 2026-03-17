'use client';

import { useEffect } from 'react';
import Hero from '@/components/sections/Hero';
import OceanAtAGlance from '@/components/sections/OceanAtAGlance';
import WhyOceanMatters from '@/components/sections/WhyOceanMatters';
import LifeBeneathSurface from '@/components/sections/LifeBeneathSurface';
import ThreatsToOcean from '@/components/sections/ThreatsToOcean';
import WhatCanWeDo from '@/components/sections/WhatCanWeDo';
import JoinMovement from '@/components/sections/JoinMovement';
import Footer from '@/components/sections/Footer';
import WaterDropEffect from '@/components/effects/WaterDropEffect';
import { useScrollPinning } from '@/lib/hooks/useScrollPinning';

export default function Home() {
  // Apply scroll pinning effect
  useScrollPinning();

  return (
    <main className="min-h-screen">
      <WaterDropEffect />
      <Hero />
      <OceanAtAGlance />
      <WhyOceanMatters />
      <LifeBeneathSurface />
      <ThreatsToOcean />
      <WhatCanWeDo />
      <JoinMovement />
      <Footer />
    </main>
  );
}

