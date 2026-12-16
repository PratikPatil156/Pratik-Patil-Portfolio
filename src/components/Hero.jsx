import React from 'react';
import { ArrowDownLeft, ArrowDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="relative h-[100dvh] min-h-[640px] sm:h-screen sm:min-h-[680px] w-full bg-[#080808] flex items-center justify-center overflow-hidden select-none">
      
      {/* 1. Radar Concentric Rings in Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 hero-rings-entrance">
        <div className="radar-circle w-[260px] h-[260px] sm:w-[420px] sm:h-[420px]"></div>
        <div className="radar-circle w-[440px] h-[440px] sm:w-[720px] sm:h-[720px]"></div>
        <div className="radar-circle w-[640px] h-[640px] sm:w-[1040px] sm:h-[1040px]"></div>
        <div className="radar-circle w-[860px] h-[860px] sm:w-[1380px] sm:h-[1380px]"></div>
        <div className="radar-circle w-[1100px] h-[1100px] sm:w-[1750px] sm:h-[1750px]"></div>

        {/* Orbiting Green Satellite Dot revolving 360 degrees around the galaxy ring */}
        <div className="orbit-satellite-track w-[640px] h-[640px] sm:w-[1040px] sm:h-[1040px]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
            <div className="absolute w-5 h-5 rounded-full bg-[#ccff00]/25 animate-ping"></div>
            <div className="absolute w-3.5 h-3.5 rounded-full bg-[#ccff00] blur-[2px]"></div>
            <div className="relative w-2.5 h-2.5 rounded-full bg-[#ccff00] shadow-[0_0_12px_#ccff00,0_0_24px_rgba(204,255,0,0.85)] border border-white/60"></div>
          </div>
        </div>
      </div>

      {/* 2. Giant Typography: PORTFOLIO */}
      <div className="absolute top-[42%] sm:top-[53%] left-0 right-0 -translate-y-1/2 flex items-center justify-center pointer-events-none z-10 px-4 sm:px-8">
        <h1 className="portfolio-giant-title text-[13.5vw] sm:text-[12.6vw] text-center hero-title-entrance">
          PORTFOLIO
        </h1>
      </div>

      {/* 3. Center Subject: Pratik Patil Transparent Cutout */}
      <div className="absolute inset-0 z-20 flex items-end justify-center pointer-events-none pb-12 sm:pb-0">
        <img 
          src="pratik-cutout.webp?v=3" 
          alt="Pratik Patil - AI Engineer & Software Developer" 
          className="h-[64vh] sm:h-[86vh] max-h-[850px] w-auto object-contain object-bottom drop-shadow-[0_20px_60px_rgba(0,0,0,0.95)] hero-cutout-entrance"
        />
      </div>

      {/* Subtle Bottom Scrim for Mobile Text Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-60 sm:h-40 bg-gradient-to-t from-[#080808] via-[#080808]/85 to-transparent sm:via-[#080808]/40 z-[25] pointer-events-none"
      />

      {/* 4. Bottom Controls & Typography */}
      <div className="absolute bottom-6 sm:bottom-12 left-0 right-0 px-5 sm:px-14 z-30 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 pointer-events-auto hero-bottom-entrance">
        
        {/* Left */}
        <div className="flex flex-col space-y-1 sm:space-y-1.5">
          <div className="text-[28px] sm:text-4xl lg:text-5xl tracking-tight text-white flex flex-wrap items-baseline leading-tight">
            <span className="font-sans font-extrabold">AI</span>
            <span className="font-serif italic font-normal text-neutral-300 ml-2 sm:ml-2.5">Engineer</span>
          </div>

          <div className="flex items-center gap-2 pt-0.5 sm:pt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] shadow-[0_0_8px_#ccff00] flex-shrink-0"></span>
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] sm:tracking-[0.2em] text-neutral-400 uppercase font-mono">
              {personalInfo.statusBadge}
            </span>
          </div>

          <div className="text-xs sm:text-sm font-medium text-neutral-400 tracking-wider font-sans">
            &amp; Software Developer
          </div>
        </div>

        {/* Center */}
        <a 
          href="#about"
          className="hidden md:flex flex-col items-center gap-1 text-[10px] font-semibold tracking-[0.2em] text-neutral-500 hover:text-white transition-colors duration-300 pb-1"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-neutral-400" />
        </a>

        {/* Right: Buttons + Selected Work */}
        <div className="flex flex-col items-start sm:items-end">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <a 
              href="#projects" 
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/20 bg-neutral-900/75 hover:bg-neutral-800 hover:border-white/40 flex items-center justify-center text-white transition-all duration-300 group shadow-lg"
              title="Explore Projects"
              aria-label="Explore Projects"
            >
              <ArrowDownLeft className="w-4 h-4 group-hover:-translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <a 
              href="#contact" 
              className="px-5 py-2 sm:px-6 sm:py-2.5 rounded-full border border-white/20 bg-neutral-900/75 hover:bg-neutral-800 hover:border-white/40 text-sm font-serif italic text-white transition-all duration-300 shadow-lg tracking-wide"
            >
              Contact
            </a>
          </div>

          <a 
            href="#projects"
            className="text-[10px] font-mono tracking-widest text-neutral-400 hover:text-white transition-colors flex items-center gap-1 mt-2 sm:mt-2.5 uppercase"
          >
            <span>SELECTED WORK</span>
            <span className="text-xs">↗</span>
          </a>
        </div>

      </div>

    </section>
  );
}
