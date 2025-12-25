import Hero from '@/components/sections/Hero';
import OceanAtAGlance from '@/components/sections/OceanAtAGlance';
import WhyOceanMatters from '@/components/sections/WhyOceanMatters';
import LifeBeneathSurface from '@/components/sections/LifeBeneathSurface';
import ThreatsToOcean from '@/components/sections/ThreatsToOcean';
import WhatCanWeDo from '@/components/sections/WhatCanWeDo';
import JoinMovement from '@/components/sections/JoinMovement';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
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

