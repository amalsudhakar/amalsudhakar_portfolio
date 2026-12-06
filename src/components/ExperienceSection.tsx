import React from 'react';
import { MapPin, Calendar, AlertCircle } from 'lucide-react';
import { WORK_EXPERIENCE } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 space-y-12">
        {/* Section Header */}
        <div className="space-y-6">
          <div className="scroll-reveal flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-wider text-[#74785B]">
                02 / Work Experience
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#282923] tracking-tight">
                Professional Experience
              </h2>
            </div>
            <p className="text-sm text-[#69695F] max-w-md">
              My journey across product design, UX, and digital experiences, working closely with product and engineering teams.
            </p>
          </div>
          {/* Header divider line */}
          <div className="h-[1px] w-full bg-[#DED7CB] divider-reveal" />
        </div>

        {/* Experience Timeline List */}
        <div className="space-y-8">
          {WORK_EXPERIENCE.map((exp, index) => (
            <div
              key={index}
              className="scroll-reveal bg-[#FFFEFB] border border-[#DED7CB] rounded-lg p-6 sm:p-8 space-y-6"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {/* Header with Logo, Role, Company, Period */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#DED7CB]/60">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded bg-[#EEE8DE] border border-[#DED7CB] overflow-hidden shrink-0 flex items-center justify-center p-1">
                    <img
                      src={exp.logoUrl}
                      alt={`${exp.company} logo`}
                      className="w-full h-full object-contain"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-[#282923]">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-medium text-[#74785B]">
                      {exp.company}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-1 text-xs text-[#69695F] font-mono shrink-0">
                  <span className="flex items-center gap-1.5 text-[#282923]">
                    <Calendar className="w-3.5 h-3.5 text-[#74785B]" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#929288]" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Summary Description */}
              <p className="text-sm text-[#69695F] leading-relaxed">
                {exp.description}
              </p>

              {/* Grounded Responsibilities List */}
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#929288]">
                  Key Responsibilities & Scope
                </span>
                <ul className="text-xs sm:text-sm text-[#282923] space-y-2 list-disc list-inside">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <li key={rIdx} className="leading-relaxed">
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>

              
            </div>
          ))}
        </div>
      </div>

      {/* Existing Section Divider Line (Draws horizontally left to right) */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#DED7CB] divider-reveal" />
    </section>
  );
};
