import React, { useState } from 'react';

const TECH_ITEMS = [
  'Python',
  'React.js',
  'FastAPI',
  'Tailwind CSS',
  'LangChain',
  'LangGraph',
  'LangSmith',
  'MCP',
  'Generative AI',
  'RAG Systems',
  'FAISS',
  'ChromaDB',
  'Docker',
  'MySQL',
  'PostgreSQL',
  'JavaScript',
  'REST APIs',
  'Git',
  'OpenCV',
  'Pandas'
];

export default function TechMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="w-full bg-[#080808] border-y border-white/5 py-4 sm:py-5 overflow-hidden relative select-none">
      
      {/* Left Edge Smooth Fade Gradient */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />

      {/* Right Edge Smooth Fade Gradient */}
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-[#080808] via-[#080808]/90 to-transparent z-10 pointer-events-none" />

      {/* Play / Pause Toggle Button (Matching Reference Screenshots 1 & 2) */}
      <div className="absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 z-20">
        <button
          onClick={() => setIsPaused(!isPaused)}
          aria-label={isPaused ? "Play tech stack animation" : "Pause tech stack animation"}
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none ${
            isPaused
              ? 'border-2 border-[#ccff00] bg-[#0a0a0c] text-[#ccff00] shadow-[0_0_18px_rgba(204,255,0,0.35)] scale-105'
              : 'border border-white/20 bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 hover:text-white hover:border-[#ccff00]'
          }`}
        >
          {isPaused ? (
            <svg className="w-4 h-4 ml-0.5" viewBox="0 0 24 24" fill="none" stroke="#ccff00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="6 4 19 12 6 20 6 4" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5 text-neutral-300" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="5" width="3.5" height="14" rx="1" />
              <rect x="14.5" y="5" width="3.5" height="14" rx="1" />
            </svg>
          )}
        </button>
      </div>

      {/* Infinite Scrolling Marquee Track */}
      <div className="overflow-hidden w-full flex items-center">
        <div 
          className={`marquee-track flex items-center gap-8 sm:gap-10 ${isPaused ? 'is-paused' : ''}`}
          style={{
            display: 'flex',
            width: 'max-content',
            animation: 'marqueeScroll 30s linear infinite',
            animationPlayState: isPaused ? 'paused' : 'running'
          }}
        >
          {/* Render 2 identical loops for seamless infinite scroll */}
          {[0, 1].map((setIndex) => (
            <div key={setIndex} className="flex items-center gap-8 sm:gap-10">
              {TECH_ITEMS.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-[5px] bg-[#34d399] flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(52,211,153,0.35)]">
                    <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                      <line x1="12" y1="3" x2="12" y2="21" />
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="5.64" y1="5.64" x2="18.36" y2="18.36" />
                      <line x1="18.36" y1="5.64" x2="5.64" y2="18.36" />
                    </svg>
                  </div>
                  <span className="text-sm sm:text-[15px] font-medium text-neutral-300 tracking-wide whitespace-nowrap">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
