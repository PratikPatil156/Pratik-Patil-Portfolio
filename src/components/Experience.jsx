import React, { useState } from 'react';
import { Briefcase, GraduationCap, Award, Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import { experience, education, certifications } from '../data/portfolioData';

const TABS = [
  { id: 'experience', label: 'Work Experience', icon: Briefcase },
  { id: 'education', label: 'Academic Timeline', icon: GraduationCap },
  { id: 'certifications', label: 'Certifications', icon: Award },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState('experience');

  const items =
    activeTab === 'experience'
      ? experience.map((item) => ({
          title: item.role,
          org: item.company,
          period: item.period,
          meta: item.location,
          metaType: 'location',
          projects: item.projects,
          points: item.points,
        }))
      : activeTab === 'education'
      ? education.map((item) => ({
          title: item.degree,
          org: item.institution,
          period: item.period,
          meta: item.location,
          metaType: 'location',
          points: item.points,
        }))
      : certifications.map((item) => ({
          title: item.title,
          org: item.issuer,
          period: item.period,
          meta: item.badge,
          metaType: 'badge',
          desc: item.desc,
        }));

  return (
    <section
      id="experience"
      className="py-24 sm:py-32 px-6 sm:px-14 max-w-6xl mx-auto border-t border-white/5 scroll-mt-24"
    >
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
        <div className="text-[11px] font-mono tracking-[0.25em] text-[#ccff00] uppercase mb-3">
          CHRONOLOGICAL TIMELINE
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-display leading-none">
          My <span className="what-i-can-do-gradient">Journey</span>
        </h2>
        <p className="text-xs sm:text-sm text-neutral-400 font-sans leading-relaxed mt-4">
          A chronological timeline of my professional accomplishments, academic background, and official certifications.
        </p>

        {/* Interactive Tab Switcher */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#ccff00] text-[#080808] border border-[#ccff00] shadow-[0_0_24px_rgba(204,255,0,0.28)]'
                    : 'bg-[#111115] text-neutral-300 border border-white/10 hover:border-[#ccff00]/45 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Vertical Timeline List */}
      <div key={activeTab} className="relative max-w-4xl mx-auto">
        {/* Vertical Spine Line */}
        <div
          className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#ccff00]/65 via-white/15 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="space-y-6 sm:space-y-7">
          {items.map((item, idx) => (
            <div key={idx} className="relative pl-9 sm:pl-12 group">
              {/* Timeline Node Dot */}
              <div
                className="absolute left-0 top-7 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#080808] border border-white/15 group-hover:border-[#ccff00]/60 flex items-center justify-center transition-colors duration-200"
                aria-hidden="true"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#ccff00] shadow-[0_0_12px_#ccff00] group-hover:scale-125 transition-transform duration-200" />
              </div>

              {/* Timeline Card */}
              <div className="rounded-2xl sm:rounded-3xl bg-[#0e0e11]/95 border border-white/10 group-hover:border-[#ccff00]/35 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.7)] transition-all duration-300 group-hover:-translate-y-0.5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-6">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white font-display tracking-tight">
                      {item.title}
                    </h3>
                    <div className="text-xs sm:text-sm text-[#ccff00] font-mono mt-1 font-medium">
                      {item.org}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 flex-shrink-0">
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300">
                      <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                      <span>{item.period}</span>
                    </div>

                    {item.metaType === 'location' ? (
                      <div className="inline-flex items-center gap-1.5 text-xs font-sans text-neutral-400">
                        <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                        <span>{item.meta}</span>
                      </div>
                    ) : (
                      <span className="text-[11px] font-mono font-semibold text-[#34d399]">
                        {item.meta}
                      </span>
                    )}
                  </div>
                </div>

                {/* Details */}
                {item.points ? (
                  <>
                    <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans">
                      {item.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5">
                          <span className="text-[#ccff00] font-bold mt-0.5 flex-shrink-0">&bull;</span>
                          {typeof point === 'string' ? (
                            <span>{point}</span>
                          ) : (
                            <span>
                              {point.prefix}
                              {point.highlightText && (
                                <strong className="text-white font-semibold">
                                  {point.highlightText}
                                </strong>
                              )}
                              {point.linkPrefix}
                              <a
                                href={point.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-0.5 text-[#ccff00] hover:text-[#d9ff33] underline decoration-[#ccff00]/60 underline-offset-4 font-medium transition-colors cursor-pointer"
                              >
                                <span>{point.linkText}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 inline-block" />
                              </a>
                              {point.suffix}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>

                    {item.projects && item.projects.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider mr-1">
                          Projects:
                        </span>
                        {item.projects.map((proj, projIdx) =>
                          proj.url ? (
                            <a
                              key={projIdx}
                              href={proj.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono font-semibold text-black bg-[#ccff00] hover:bg-[#d9ff33] border border-[#ccff00] rounded-lg transition-all duration-150 shadow-[0_0_12px_rgba(204,255,0,0.22)]"
                            >
                              <span>{proj.name}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          ) : (
                            <span
                              key={projIdx}
                              className="px-2.5 py-1 text-[11px] font-mono font-semibold text-[#ccff00] bg-[#ccff00]/10 border border-[#ccff00]/30 rounded-lg"
                            >
                              {proj.name}
                            </span>
                          )
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <p className="mt-4 text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans">
                    {item.desc}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
