import React from 'react';
import { Mail, Phone, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateHome,
  onNavigateSection,
}) => {
  return (
    <footer id="contact" className="bg-[#EEE8DE]/70 border-t border-[#DED7CB] pt-16 pb-12 text-[#69695F] text-sm scroll-mt-10">
      <div className="max-w-6xl mx-auto px-6 space-y-12">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#DED7CB]">
          {/* Identity & Stance (col-span-7) */}
          <div className="md:col-span-7 space-y-4">
            <button
              onClick={onNavigateHome}
              className="text-left font-serif text-xl font-medium text-[#282923] hover:text-[#C66F4E] transition-colors cursor-pointer"
            >
              {PERSONAL_INFO.name}
            </button>
            <div className="text-xs font-mono text-[#74785B]">
              Open for Product Designer & UI/UX Designer roles.
            </div>
          </div>

          {/* Direct Communication Channels (col-span-5) */}
          <div className="md:col-span-5 space-y-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#929288] block">
              Get In Touch
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-2 text-[#282923] hover:text-[#C66F4E] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#74785B]" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PERSONAL_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 text-[#282923] hover:text-[#C66F4E] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#74785B]" />
                  <span>{PERSONAL_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#282923] hover:text-[#C66F4E] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#74785B]" />
                  <span>{PERSONAL_INFO.linkedInHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Sub-row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#929288]">
          <div>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </div>
          <div>
            Made with Google AI Studio + ☕️ + a little obsession❤️
          </div>
        </div>
      </div>
    </footer>
  );
};
