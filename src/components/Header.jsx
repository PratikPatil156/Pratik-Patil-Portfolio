import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateActiveNav = () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollY = window.pageYOffset;
      setIsScrolled(scrollY > 24);
      let currentId = 'home';

      sections.forEach((section) => {
        const top = section.offsetTop - 180;
        const height = section.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          currentId = section.getAttribute('id') || 'home';
        }
      });
      setActiveSection(currentId);
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
    return () => window.removeEventListener('scroll', updateActiveNav);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-5 sm:px-14 py-4 sm:py-6 flex items-center justify-between transition-colors duration-300 hero-header-entrance ${
          isScrolled || mobileOpen
            ? 'bg-[#080808]/85 backdrop-blur-xl border-b border-white/10'
            : 'pointer-events-none'
        }`}
      >
        {/* Brand: Geometric AI Vector Emblem + PRATIK. */}
        <a href="#home" onClick={() => setMobileOpen(false)} className="pointer-events-auto flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#111115] border border-[#ccff00]/45 shadow-[0_0_14px_rgba(204,255,0,0.16)] group-hover:border-[#ccff00] group-hover:shadow-[0_0_18px_rgba(204,255,0,0.3)] group-hover:scale-105 transition-all duration-200">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="#ccff00" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="2.6" fill="#ccff00" />
              <path d="M12 5V9M12 15V19M6 8.5L9.5 10.5M14.5 13.5L18 15.5" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </div>
          <div className="font-bold text-sm tracking-normal text-white flex items-center">
            <span>{personalInfo.name}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] ml-1 inline-block" />
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="pointer-events-auto hidden md:flex items-center gap-9 text-[11px] font-semibold tracking-[0.2em]">
          {personalInfo.navLinks.map((link, idx) => {
            const targetId = link.href.replace('#', '');
            const isActive = activeSection === targetId;
            return (
              <a
                key={idx}
                href={link.href}
                className={`transition-colors duration-200 ${
                  isActive ? 'text-[#ccff00]' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="pointer-events-auto md:hidden p-2 rounded-lg text-neutral-200 hover:text-white hover:bg-white/10 focus:outline-none transition-colors"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 bg-[#080808]/95 backdrop-blur-2xl z-[45] pt-24 px-6 pb-8 flex flex-col justify-between overflow-y-auto">
          <nav className="space-y-2 text-base font-semibold tracking-[0.18em]">
            {personalInfo.navLinks.map((link, idx) => {
              const targetId = link.href.replace('#', '');
              const isActive = activeSection === targetId;
              return (
                <a
                  key={idx}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-3.5 border-b border-white/10 transition-colors ${
                    isActive ? 'text-[#ccff00]' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] shadow-[0_0_8px_#ccff00]" />}
                </a>
              );
            })}
          </nav>

          <div className="pt-8 text-xs font-mono text-neutral-500">
            <div>{personalInfo.email}</div>
          </div>
        </div>
      )}
    </>
  );
}
