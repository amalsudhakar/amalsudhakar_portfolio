import React from 'react';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export const EducationAndSkills: React.FC = () => {
  return (
    <section id="education" className="relative py-20 md:py-28 bg-[#EEE8DE]/20">
      <div className="max-w-6xl mx-auto px-6 space-y-12">
        {/* Section Header */}
        <div className="space-y-6">
          <div className="scroll-reveal flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-wider text-[#74785B]">
                03 / Education
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#282923] tracking-tight">
                Academic Background
              </h2>
            </div>
            <p className="text-sm text-[#69695F] max-w-md">
              A foundation in computer applications, complemented by hands-on experience designing digital products.
            </p>
          </div>
          {/* Header divider line */}
          <div className="h-[1px] w-full bg-[#DED7CB] divider-reveal" />
        </div>

        {/* 2-Column Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION.map((edu, eIdx) => (
            <div
              key={eIdx}
              className="scroll-reveal bg-[#FFFEFB] border border-[#DED7CB] rounded-lg p-6 sm:p-7 space-y-4 shadow-2xs"
              style={{ transitionDelay: `${eIdx * 90}ms` }}
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#DED7CB]/60">
                <div className="w-10 h-10 rounded bg-[#EEE8DE] text-[#74785B] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-[#74785B] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {edu.period}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-serif text-lg sm:text-xl font-medium text-[#282923]">
                  {edu.degree}
                </h3>
                <p className="text-sm font-medium text-[#69695F]">
                  {edu.institution}
                </p>
              </div>

              <div className="pt-2 text-xs font-mono text-[#929288] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{edu.location}</span>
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
