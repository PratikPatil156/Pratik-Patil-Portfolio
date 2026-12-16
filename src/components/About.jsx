import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function About({ onOpenAura }) {
  return (
    <section id="about" className="relative pt-16 sm:pt-28 lg:pt-32 pb-20 sm:pb-32 px-5 sm:px-14 max-w-7xl mx-auto overflow-hidden scroll-mt-24">
      
      {/* Giant Metallic Typography "Intro" (Aligned exactly with Card Starting Left Edge) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 relative z-0 mb-[-20px] sm:mb-[-30px] lg:mb-[-42px]">
        <div className="hidden lg:block lg:col-span-5"></div>
        <div className="lg:col-span-7 select-none pointer-events-none pl-1 sm:pl-2">
          <h2 className="intro-giant-title text-[16vw] sm:text-[13vw] lg:text-[11.5vw] leading-none tracking-tight text-left">
            Intro
          </h2>
        </div>
      </div>

      {/* Content Grid: Left Developer Photo + Right Card Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10 pt-4">
        
        {/* Left Column: Standing Cutout + Subtitle */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative">
            <img 
              src="pratik-cutout.webp?v=3" 
              alt="Pratik Patil - Developer & Builder" 
              className="h-[340px] sm:h-[500px] lg:h-[560px] w-auto object-contain object-bottom drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)]"
            />
          </div>
          <div className="text-[11px] font-mono tracking-[0.25em] text-neutral-400 mt-4 uppercase text-center font-semibold">
            PRATIK PATIL // AI &amp; FULL STACK ENGINEER
          </div>
        </div>

        {/* Right Column: Luxury Dark Glass Card */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-[#0f0f12]/90 border border-white/10 p-6 sm:p-10 lg:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl space-y-5">
            
            <p className="text-neutral-300 text-sm sm:text-[15px] lg:text-base leading-relaxed font-sans">
              Hey, I'm <strong className="text-white font-bold">Pratik Patil</strong> — an <strong className="text-white font-semibold">AI Developer &amp; Python Full Stack Engineer</strong> with 11 months of internship experience at <strong className="text-white font-semibold">Star Softech</strong> building production web apps and intelligent automation systems using <strong className="text-white font-semibold">Python</strong>, <strong className="text-white font-semibold">FastAPI</strong>, <strong className="text-white font-semibold">React.js</strong>, and <strong className="text-white font-semibold">MySQL</strong>.
            </p>

            <p className="text-neutral-300 text-sm sm:text-[15px] lg:text-base leading-relaxed font-sans">
              I engineer end-to-end <strong className="text-white font-semibold">Generative AI</strong> &amp; full-stack workflows — from privacy-first <strong className="text-white font-semibold">RAG pipelines</strong> (ChromaDB, FAISS, Hugging Face) and stateful <strong className="text-white font-semibold">LangGraph / LangChain</strong> multi-agent systems with SQLite persistence to LLM integrations (<strong className="text-white font-semibold">Groq, OpenAI, Claude, Gemini</strong>) and scalable REST APIs.
            </p>

            <p className="text-neutral-300 text-sm sm:text-[15px] lg:text-base leading-relaxed font-sans">
              <strong className="text-white font-semibold">Education:</strong> B.Tech in Computer Science &amp; Engineering (2026, <strong className="text-white font-semibold">CGPA: 7.8</strong>) from <strong className="text-white font-semibold">D.Y. Patil Agriculture &amp; Technical University, Kolhapur</strong>.
            </p>

            <p className="text-neutral-300 text-sm sm:text-[15px] lg:text-base leading-relaxed font-sans">
              <strong className="text-white font-semibold">Certifications:</strong> Artificial Intelligence Program &amp; Applied Data Science Program (<strong className="text-white font-semibold">SmartBridge</strong>). <strong className="text-white font-semibold">Languages:</strong> English (Professional) and Hindi (Native).
            </p>

            <p className="text-neutral-400 text-sm sm:text-[15px] lg:text-base leading-relaxed font-sans pt-1">
              Curious about my work? Meet <strong className="text-white font-semibold">AURA</strong>, your guide to my projects, technical stack, and resume.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenAura}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-[0.2em] text-[#ccff00] hover:text-[#d9ff33] transition-colors uppercase group cursor-pointer"
              >
                <span>MEET AURA</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}
