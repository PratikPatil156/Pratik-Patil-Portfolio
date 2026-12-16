import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowUpRight, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="at-footer">
      {/* Exact Aurora Gradient & Curved Rotating Horizon Dome */}
      <div className="at-footer-aurora" aria-hidden="true" />

      {/* Main Footer Content Shell */}
      <div className="max-w-7xl mx-auto px-6 sm:px-14 relative z-10">
        
        {/* Top Section: Email & Navigation on Left, Invitation CTA on Right */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          
          {/* Connect / Big Email / Nav Links */}
          <div className="min-w-0">
            <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">Connect with me</p>
            <a 
              href={`mailto:${personalInfo.email}`}
              className="at-footer-bigEmail font-display group"
            >
              <span>{personalInfo.email}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            
            <nav className="flex flex-wrap items-center gap-6 mt-7 text-xs font-mono text-neutral-400" aria-label="Footer navigation">
              <a href="#home" className="hover:text-[#c5ff00] transition-colors">Home</a>
              <a href="#about" className="hover:text-[#c5ff00] transition-colors">About</a>
              <a href="#services" className="hover:text-[#c5ff00] transition-colors">Services</a>
              <a href="#experience" className="hover:text-[#c5ff00] transition-colors">Experience</a>
              <a href="#projects" className="hover:text-[#c5ff00] transition-colors">Projects</a>
              <a href="#contact" className="hover:text-[#c5ff00] transition-colors">Contact</a>
            </nav>
          </div>

          {/* Invitation & Pill CTA */}
          <div className="md:text-right flex-shrink-0">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white font-display">
              Let's build something.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 mt-2 leading-relaxed">
              Open to opportunities<br />and thoughtful collaborations.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center gap-3 mt-5 px-5 py-3 rounded-full bg-[#f6f6f6] hover:bg-[#c5ff00] text-[#101010] text-xs font-semibold transition-all duration-200"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Socials Strip */}
        <div className="at-footer-socials font-mono">
          <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer">
            <span>GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a href={`mailto:${personalInfo.email}`} target="_blank" rel="noopener noreferrer">
            <span>Gmail</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Bottom Row: Copyright & Back to Top (Clean & Professional) */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-sans text-[#a7b69a] mt-12 pt-6 pb-14 sm:pb-0 border-t border-white/5">
          <p>&copy; 2026 {personalInfo.fullName}. All rights reserved.</p>
          <a href="#home" className="inline-flex items-center gap-1.5 text-[#d4ddcc] hover:text-[#c5ff00] transition-colors">
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
