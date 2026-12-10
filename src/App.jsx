import React, { useState } from 'react';
import IntroCurtain from './components/IntroCurtain';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import TechMarquee from './components/TechMarquee';
import Services from './components/Services';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AuraChatModal from './components/AuraChatModal';

export default function App() {
  const [auraOpen, setAuraOpen] = useState(false);

  return (
    <div className="bg-[#080808] text-[#f3f3f3] min-h-screen selection:bg-[#ccff00] selection:text-black antialiased">
      <IntroCurtain />
      <Header />
      <main>
        <Hero />
        <About onOpenAura={() => setAuraOpen(true)} />
        <TechMarquee />
        <Services />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <AuraChatModal isOpen={auraOpen} setIsOpen={setAuraOpen} />
    </div>
  );
}
