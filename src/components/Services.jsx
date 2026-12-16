import React, { useState, useRef, useLayoutEffect, useEffect } from 'react';

const CAPABILITIES = [
  {
    number: '01',
    title: 'FULL STACK DEVELOPMENT',
    desc: 'Building complete production applications with Python, React.js, FastAPI, and MySQL.',
    tags: ['Python', 'React.js', 'FastAPI', 'Tailwind CSS', 'MySQL', 'REST APIs']
  },
  {
    number: '02',
    title: 'FRONTEND & REAL-TIME EXPERIENCES',
    desc: 'Crafting responsive, high-performance web interfaces with React.js, Tailwind CSS, Vite, and UI/UX.',
    tags: ['React.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'Vite', 'UI/UX']
  },
  {
    number: '03',
    title: 'BACKEND & API DEVELOPMENT',
    desc: 'Engineering secure, asynchronous REST microservices with FastAPI, JWT auth, Bcrypt, and Pytest.',
    tags: ['Python', 'FastAPI', 'REST APIs', 'JWT Auth', 'Bcrypt', 'Pytest']
  },
  {
    number: '04',
    title: 'AI & AUTOMATION',
    desc: 'Architecting multi-agent workflows with LangGraph & MCP, vector search with FAISS & ChromaDB, and LangSmith observability.',
    tags: ['Generative AI', 'RAG', 'LangChain', 'LangGraph', 'LangSmith', 'MCP', 'FAISS', 'ChromaDB', 'Groq API']
  },
  {
    number: '05',
    title: 'DATA & DEPLOYMENT',
    desc: 'Designing relational schemas in MySQL & PostgreSQL, data pipelines with Pandas & NumPy, and Docker.',
    tags: ['MySQL', 'PostgreSQL', 'Docker', 'Pandas', 'NumPy', 'OpenCV']
  },
  {
    number: '06',
    title: 'TOOLS & WORKFLOW',
    desc: 'Collaborative development using Git, GitHub version control, API testing, debugging, and Linux.',
    tags: ['Git', 'GitHub', 'Postman', 'VS Code', 'Linux']
  }
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [indicator, setIndicator] = useState({ top: 0, height: 0, ready: false });
  const containerRef = useRef(null);
  const rowRefs = useRef([]);

  const updateIndicator = () => {
    const activeRow = rowRefs.current[activeIndex];
    if (!activeRow) return;
    setIndicator({
      top: activeRow.offsetTop,
      height: activeRow.offsetHeight,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    updateIndicator();
  }, [activeIndex]);

  useEffect(() => {
    const handleResize = () => updateIndicator();
    window.addEventListener('resize', handleResize);
    const observer = new ResizeObserver(() => updateIndicator());
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => {
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, [activeIndex]);

  return (
    <section id="services" className="py-20 sm:py-28 px-5 sm:px-14 max-w-7xl mx-auto border-t border-white/5 scroll-mt-24 select-none">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
        
        {/* Left Subtitle */}
        <div className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase pb-2">
          THE TOOLKIT / WHAT I BUILD
        </div>

        {/* Right Giant Metallic Typography */}
        <div className="text-left sm:text-right select-none">
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-normal sm:tracking-tight [word-spacing:0.08em] text-white font-display leading-[0.88] uppercase">
            WHAT I
          </h2>
          <div className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-normal sm:tracking-tight [word-spacing:0.08em] font-display leading-[0.88] uppercase what-i-can-do-gradient">
            CAN DO
          </div>
        </div>

      </div>

      {/* GLIDING YELLOW BOX CAPABILITIES LIST */}
      <div
        ref={containerRef}
        id="services-accordion"
        className="relative border-t border-white/10 w-full overflow-hidden"
      >
        {/* Sliding Yellow Highlight Box (Moves smoothly up & down on hover) */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 bg-[#ccff00] pointer-events-none z-0 transition-[top,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_12px_40px_rgba(204,255,0,0.16)]"
          style={{
            top: `${indicator.top}px`,
            height: `${indicator.height}px`,
            opacity: indicator.ready ? 1 : 0,
          }}
        />

        {CAPABILITIES.map((item, idx) => {
          const isActive = activeIndex === idx;

          return (
            <div
              key={idx}
              ref={(el) => (rowRefs.current[idx] = el)}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              className={`relative z-10 w-full cursor-pointer border-b px-4 sm:px-10 py-5 sm:py-7 transition-colors duration-200 ${
                isActive ? 'border-black/20' : 'border-white/10'
              }`}
            >
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                
                {/* Number */}
                <span
                  className={`text-sm sm:text-base font-mono w-7 sm:w-16 flex-shrink-0 pt-0.5 transition-colors duration-200 ${
                    isActive ? 'text-black font-bold' : 'text-neutral-500 font-medium'
                  }`}
                >
                  {item.number}
                </span>

                {/* Main Content Area */}
                <div className="flex-1 min-w-0">
                  <h3
                    className={`text-base sm:text-xl lg:text-2xl font-black tracking-tight uppercase font-display transition-colors duration-200 ${
                      isActive ? 'text-black' : 'text-white'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <div className="mt-3 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <p
                      className={`text-xs sm:text-sm font-sans max-w-lg leading-relaxed transition-colors duration-200 ${
                        isActive ? 'text-black/85 font-medium' : 'text-neutral-400'
                      }`}
                    >
                      {item.desc}
                    </p>

                    <div className="flex flex-wrap lg:justify-end items-center gap-2 lg:max-w-[50%]">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className={`px-2.5 py-1 text-[11px] sm:text-xs font-mono font-semibold rounded border transition-colors duration-200 whitespace-nowrap cursor-default ${
                            isActive
                              ? 'border-black/30 bg-black/5 text-black hover:bg-black hover:text-[#ccff00]'
                              : 'border-white/10 bg-white/[0.03] text-neutral-300'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Arrow Top Right */}
                <div className="pt-0.5 flex-shrink-0">
                  <span
                    className={`text-xl sm:text-2xl font-bold inline-block transition-all duration-200 ${
                      isActive ? 'text-black translate-x-1 -translate-y-1' : 'text-[#ccff00]'
                    }`}
                  >
                    ↗
                  </span>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
