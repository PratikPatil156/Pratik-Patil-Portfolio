import React, { useEffect, useRef, useState } from 'react';

export default function IntroCurtain() {
  const [percent, setPercent] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);
  const finishedRef = useRef(false);

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setHidden(true);
    document.body.classList.add('page-loaded');
    setTimeout(() => setRemoved(true), 950);
  };

  useEffect(() => {
    const duration = 800;
    const startTime = performance.now();
    let rafId;

    const step = (now) => {
      if (finishedRef.current) return;
      const elapsed = now - startTime;
      const p = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setPercent(p);
      if (p < 100) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(finishIntro, 120);
      }
    };

    rafId = requestAnimationFrame(step);
    const fallback = setTimeout(finishIntro, 2500);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(fallback);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      id="intro-curtain"
      onClick={finishIntro}
      className={`fixed inset-0 z-[100] bg-[#070707] flex flex-col justify-between p-6 sm:p-12 select-none ${
        hidden ? 'hide-curtain' : ''
      }`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono tracking-widest text-neutral-400">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse shadow-[0_0_8px_#ccff00]" />
          <span className="text-white font-bold tracking-wider">PRATIK PATIL</span>
        </div>
        <div className="text-neutral-500">PORTFOLIO &copy; 2026</div>
      </div>

      <div className="flex flex-col items-center justify-center my-auto">
        <div className="relative flex items-baseline select-none">
          <span className="text-7xl sm:text-9xl font-black tracking-tight text-white font-mono">
            {percent < 10 ? `0${percent}` : percent}
          </span>
          <span className="text-2xl sm:text-3xl font-bold text-[#ccff00] ml-2">%</span>
        </div>
        <div className="w-48 sm:w-64 h-[2px] bg-neutral-800 rounded-full mt-6 overflow-hidden relative">
          <div
            className="h-full bg-gradient-to-r from-white via-[#ccff00] to-[#ccff00] transition-all duration-75"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="mt-4 text-[11px] font-mono tracking-[0.25em] text-neutral-500 uppercase flex items-center gap-2">
          <span>INITIALIZING EXPERIENCE</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono tracking-widest text-neutral-500">
        <span>AI ENGINEER &bull; FULL STACK</span>
        <span>HUBLI, IN</span>
      </div>
    </div>
  );
}
