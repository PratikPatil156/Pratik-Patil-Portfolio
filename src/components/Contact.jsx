import React, { useState, useEffect, useRef } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Github, Mail } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const canvasRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const mailto = `mailto:${personalInfo.email}?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message + '\n\nFrom: ' + form.name + ' (' + form.email + ')')}`;
    window.location.href = mailto;
    setTimeout(() => setSubmitted(false), 4000);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Simplified Continent Polygon bounds
    const polys = [
      [[-168, 65], [-165, 71], [-141, 70], [-141, 60], [-153, 58], [-164, 60], [-168, 65]],
      [[-141, 60], [-141, 70], [-125, 70], [-110, 68], [-95, 70], [-85, 65], [-80, 52], [-75, 52], [-80, 60], [-65, 60], [-55, 50], [-60, 45], [-65, 44], [-70, 42], [-75, 35], [-80, 25], [-82, 30], [-88, 30], [-97, 26], [-97, 20], [-90, 20], [-87, 21], [-88, 15], [-77, 8], [-82, 8], [-92, 15], [-100, 18], [-105, 22], [-110, 24], [-115, 32], [-124, 48], [-130, 55], [-141, 60]],
      [[-55, 60], [-40, 60], [-20, 70], [-20, 82], [-45, 83], [-60, 80], [-72, 76], [-55, 60]],
      [[-77, 8], [-72, 11], [-60, 8], [-50, 0], [-35, -5], [-35, -8], [-38, -13], [-40, -22], [-48, -28], [-53, -33], [-60, -40], [-65, -45], [-67, -54], [-73, -53], [-75, -45], [-72, -35], [-70, -25], [-75, -15], [-80, -5], [-80, 2], [-77, 8]],
      [[-9, 36], [-9, 43], [-2, 43], [3, 47], [7, 54], [10, 54], [12, 45], [15, 40], [22, 37], [25, 35], [28, 41], [30, 46], [38, 46], [42, 55], [40, 65], [30, 68], [15, 56], [10, 54], [5, 50], [0, 45], [-5, 43], [-9, 36]],
      [[5, 58], [10, 58], [15, 56], [25, 60], [30, 70], [20, 71], [12, 65], [5, 62], [5, 58]],
      [[-10, 50], [-2, 50], [2, 53], [0, 58], [-5, 58], [-10, 54], [-10, 50]],
      [[-17, 15], [-17, 22], [-12, 28], [-5, 36], [10, 37], [25, 32], [32, 31], [34, 28], [43, 12], [51, 10], [45, -5], [40, -15], [35, -25], [28, -34], [18, -34], [12, -20], [10, -5], [8, 4], [2, 6], [-8, 5], [-14, 11], [-17, 15]],
      [[44, -12], [50, -13], [50, -25], [44, -25], [44, -12]],
      [[35, 28], [45, 30], [55, 25], [58, 22], [55, 16], [45, 13], [43, 12], [35, 28]],
      [[68, 24], [73, 22], [77, 10], [80, 8], [82, 13], [88, 22], [80, 26], [72, 28], [68, 24]],
      [[40, 45], [50, 48], [60, 48], [68, 24], [88, 22], [92, 22], [98, 10], [104, 1], [108, 12], [108, 22], [118, 22], [122, 30], [122, 40], [130, 42], [140, 50], [145, 60], [170, 62], [180, 68], [170, 72], [100, 76], [60, 70], [45, 55], [40, 45]],
      [[130, 32], [135, 34], [142, 42], [140, 45], [138, 38], [130, 32]],
      [[95, 5], [105, 5], [115, -2], [125, -2], [140, -3], [140, -8], [115, -8], [105, -5], [95, -5], [95, 5]],
      [[114, -22], [115, -34], [130, -32], [135, -35], [145, -38], [150, -25], [145, -15], [135, -12], [120, -15], [114, -22]]
    ];

    function inPoly(x, y, p) {
      let inside = false;
      let p1x = p[0][0], p1y = p[0][1];
      for (let i = 0; i <= p.length; i++) {
        let p2x = p[i % p.length][0], p2y = p[i % p.length][1];
        if (y > Math.min(p1y, p2y) && y <= Math.max(p1y, p2y) && x <= Math.max(p1x, p2x)) {
          let xinters = (p1y !== p2y) ? (y - p1y) * (p2x - p1x) / (p2y - p1y) + p1x : p1x;
          if (p1x === p2x || x <= xinters) inside = !inside;
        }
        p1x = p2x; p1y = p2y;
      }
      return inside;
    }

    const points = [];
    for (let lat = -68; lat <= 78; lat += 2) {
      for (let lon = -180; lon < 180; lon += 3) {
        for (let j = 0; j < polys.length; j++) {
          if (inPoly(lon, lat, polys[j])) {
            points.push({ lat: lat * Math.PI / 180, lon: lon * Math.PI / 180 });
            break;
          }
        }
      }
    }

    let rotation = -0.7;
    let animId = null;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.resetTransform ? ctx.resetTransform() : ctx.setTransform(1,0,0,1,0,0);
      ctx.scale(dpr, dpr);
    }

    resize();
    window.addEventListener('resize', resize);

    const rotSpeed = 0.0011;

    function render() {
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const R = Math.min(w, h) * 0.44;

      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      const latAngles = [-50, -25, 0, 25, 50];
      latAngles.forEach(deg => {
        const latR = deg * Math.PI / 180;
        const rRing = R * Math.cos(latR);
        const yRing = cy - R * Math.sin(latR);
        ctx.beginPath();
        ctx.ellipse(cx, yRing, rRing, rRing * 0.2, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
        ctx.setLineDash([2, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const curLon = p.lon + rotation;
        const x = R * Math.cos(p.lat) * Math.sin(curLon);
        const y = -R * Math.sin(p.lat);
        const z = R * Math.cos(p.lat) * Math.cos(curLon);

        if (z > 0) {
          const sx = cx + x;
          const sy = cy + y;
          const depth = z / R;
          const alpha = 0.06 + 0.26 * Math.pow(depth, 0.85);
          const radius = 0.85 + 0.25 * depth;

          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
      rotation += rotSpeed;
      animId = requestAnimationFrame(render);
    }

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section id="contact" className="py-20 sm:py-32 px-5 sm:px-14 max-w-7xl mx-auto border-t border-white/5 scroll-mt-24 relative select-none overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        
        {/* Left Column: Rotating Dotted 3D Globe + Typography */}
        <div className="lg:col-span-6 relative flex flex-col justify-between min-h-0 lg:min-h-[480px]">
          <div className="absolute -top-6 sm:-top-10 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-4 lg:left-8 w-[320px] h-[320px] sm:w-[520px] sm:h-[520px] pointer-events-none select-none z-0">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          <div className="relative z-10 space-y-6 pt-2">
            <div className="text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase">
              LET'S COLLABORATE
            </div>

            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-display leading-[1.05]">
              Get in touch.
            </h2>

            <p className="text-sm sm:text-base text-neutral-400 font-sans leading-relaxed max-w-md pt-1">
              Have an idea in mind?<br />
              Let's make something that matters.
            </p>

            <div className="pt-6 sm:pt-8 space-y-1.5">
              <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                Email
              </div>
              <div>
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-1.5 text-base sm:text-lg font-medium text-white hover:text-[#ccff00] transition-colors group break-all sm:break-normal"
                >
                  <span>{personalInfo.email}</span>
                  <span className="text-sm font-sans transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </a>
              </div>
            </div>

            <div className="pt-6 space-y-2.5">
              <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
                Find me online
              </div>
              <div className="flex items-center gap-3">
                <a 
                  href="https://github.com/PratikPatil156" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-full border border-white/10 bg-neutral-900/60 hover:bg-neutral-800 hover:border-white/30 hover:text-white flex items-center justify-center text-neutral-400 transition-all duration-200"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a 
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email"
                  className="w-10 h-10 rounded-full border border-white/10 bg-neutral-900/60 hover:bg-neutral-800 hover:border-white/30 hover:text-white flex items-center justify-center text-neutral-400 transition-all duration-200"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Clean Luxury Form */}
        <div className="lg:col-span-6 relative z-10 w-full pt-2 lg:pt-6">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-neutral-300 font-sans mb-2">Your name</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Your name" 
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-[#121215] border border-white/5 rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-300 font-sans mb-2">Email address</label>
                <input 
                  type="email" 
                  required 
                  placeholder="you@example.com" 
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-[#121215] border border-white/5 rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-white/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-neutral-300 font-sans mb-2">Message</label>
              <textarea 
                required 
                placeholder="Tell me a little about your idea..." 
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-[#121215] border border-white/5 rounded-xl px-4 py-3.5 text-sm text-white placeholder-neutral-600 h-44 resize-none focus:outline-none focus:border-white/20 transition-all"
              />
            </div>

            <button 
              type="submit" 
              className="w-full py-4 rounded-xl bg-white hover:bg-neutral-200 text-black font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 mt-4 shadow-xl active:scale-[0.99] cursor-pointer"
            >
              <span>Send message</span>
              <span className="text-sm font-bold">↗</span>
            </button>

            <p className="text-xs text-neutral-400 font-sans text-center mt-3">
              A good conversation is where great work begins.
            </p>
          </form>
        </div>

      </div>
    </section>
  );
}
