import React from 'react';
import { ArrowDown, Mail, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork }) => {
  return (
    <section id="hero-section" className="relative pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Editorial Statement (col-span-8) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.18] text-[#282923] tracking-tight text-balance">
                <span className="block overflow-hidden py-1">
                  <span className="hero-mask-line-1 block">
                    Self-taught product designer, turning messy requirements into clear, crafted products.
                  </span>
                </span>
                <span className="block overflow-hidden py-1">
                  <span className="hero-mask-line-2 block">
                    
                  </span>
                </span>
              </h1>
            </div>

            <p className="hero-enter-paragraph text-base sm:text-lg text-[#69695F] leading-relaxed max-w-2xl font-normal">
              {PERSONAL_INFO.heroSubheading}
            </p>

            {/* Action buttons with clear, conventional labels - full width on mobile */}
            <div className="hero-enter-cta pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                onClick={onExploreWork}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#282923] hover:bg-[#C66F4E] text-white font-medium text-sm rounded cursor-pointer transition-colors duration-200 active:scale-[0.98] shadow-2xs"
              >
                <span>View selected work</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#FFFEFB] hover:bg-[#EEE8DE] text-[#282923] border border-[#DED7CB] hover:border-[#C5BCAD] font-medium text-sm rounded transition-all shadow-2xs"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#69695F]" />
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[#69695F] hover:text-[#C66F4E] hover:bg-[#EEE8DE]/60 font-medium text-sm rounded transition-all cursor-pointer"
              >
                <span>Get in touch</span>
                <Mail className="w-4 h-4 text-[#74785B] group-hover:text-[#C66F4E] group-hover:translate-x-0.5 transition-all" />
              </a>
            </div>
          </div>

          {/* Portrait & Context Card (col-span-4) */}
          <div className="hero-enter-portrait lg:col-span-4">
            <div className="bg-[#FFFEFB] border border-[#DED7CB] rounded-lg p-3.5 space-y-3 shadow-xs">
              <div className="relative aspect-[4/5] overflow-hidden rounded bg-[#EEE8DE]">
                <img
                  src={PERSONAL_INFO.portraitUrl}
                  alt="Portrait photo of Amal Sudhakar"
                  className="w-full h-full object-cover object-center md:grayscale md:hover:grayscale-0 transition-all duration-500"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="pt-1 space-y-1">
                <div className="flex items-baseline justify-between">
                  <span className="font-serif font-medium text-[#282923] text-sm">Amal Sudhakar</span>
                  <span className="text-[11px] text-[#74785B] font-mono">Bengaluru, IN</span>
                </div>
                <p className="text-xs text-[#69695F] leading-snug">
                  UI/UX Designer @ Infinity Learn
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Existing Section Divider Line (Draws horizontally left to right) */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#DED7CB] divider-reveal" />
    </section>
  );
};
