'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import HireModal from '@/components/HireModal';

export default function Home() {
  const [isHireOpen, setIsHireOpen] = useState(false);

  return (
    <>
      <Navbar onOpenHire={() => setIsHireOpen(true)} />
      <main>
        <Hero onOpenHire={() => setIsHireOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact onOpenHire={() => setIsHireOpen(true)} />
      </main>
      <Footer />
      <HireModal isOpen={isHireOpen} onClose={() => setIsHireOpen(false)} />
    </>
  );
}
