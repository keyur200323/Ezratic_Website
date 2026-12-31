'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import Marquee from '@/components/sections/Marquee';
import Stats from '@/components/sections/Stats';
import Services from '@/components/sections/Services';
import Process from '@/components/sections/Process';
import Projects from '@/components/sections/Projects';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/layout/Footer';

const BackgroundCanvas = dynamic(
  () => import('@/components/three/BackgroundCanvas'),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <BackgroundCanvas />
      <Navbar />
      <Hero />
      <main>
        <Marquee />
        <Stats />
        <Services />
        <Process />
        <Projects />
        <CTA />
      </main>
      <Footer />
    </>
  );
}