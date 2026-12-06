import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeaderProps {
  currentView: string;
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigateHome,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  // Prevent background scrolling while the full-screen mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Smart hide on scroll down (after hero section), reveal on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroEl = document.getElementById('hero-section');

      // Calculate hero threshold (bottom of hero section)
      const heroThreshold = heroEl
        ? heroEl.offsetTop + heroEl.offsetHeight - 64
        : 250;

      // When within the hero section or scrolled back to top, always show navbar
      if (currentScrollY <= heroThreshold) {
        setIsVisible(true);
      } else {
        // Once hero section is out of viewport:
        // Scrolling down -> hide navbar
        // Scrolling up -> show navbar
        const scrollDelta = currentScrollY - lastScrollY.current;
        if (scrollDelta > 6) {
          setIsVisible(false);
        } else if (scrollDelta < -6) {
          setIsVisible(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileSelect = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-[#F7F4EE]/90 backdrop-blur-md border-b border-[#DED7CB] transition-transform duration-300 ease-in-out ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Left: Single text element wordmark */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateHome();
            }}
            className="text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#282923] rounded py-1"
            aria-label="Amal Sudhakar homepage"
          >
            <span className="font-serif text-xl font-medium tracking-tight text-[#282923] group-hover:text-[#C66F4E] transition-colors whitespace-nowrap shrink-0">
              {PERSONAL_INFO.name}
            </span>
          </button>

          {/* Right: Desktop Navigation links (Work, Experience, Resume) & Mobile Hamburger */}
          <div className="flex items-center gap-7">
            {/* Desktop & Tablet Navigation */}
            <nav
              className="hidden md:flex items-center gap-7 text-sm font-medium text-[#69695F]"
              aria-label="Main Navigation"
            >
              <button
                onClick={() => onNavigateSection('work')}
                className="hover:text-[#282923] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#282923] py-1"
              >
                Work
              </button>
              <button
                onClick={() => onNavigateSection('experience')}
                className="hover:text-[#282923] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#282923] py-1"
              >
                Experience
              </button>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#282923] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#282923] py-1"
                title="Download official resume PDF"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#929288] group-hover:text-[#282923]" />
              </a>
            </nav>

            {/* Mobile Hamburger Menu Icon (Mobile Only) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 text-[#282923] hover:text-[#C66F4E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#282923] rounded cursor-pointer"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation Overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="md:hidden fixed inset-0 z-50 bg-[#F7F4EE] flex flex-col justify-between p-6 sm:p-8 animate-fadeIn"
        >
          {/* Top Bar: Wordmark on Left, Close (X) on Right */}
          <div className="flex items-center justify-between h-12 border-b border-[#DED7CB] pb-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateHome();
              }}
              className="font-serif text-xl font-medium tracking-tight text-[#282923] text-left cursor-pointer focus:outline-none"
            >
              {PERSONAL_INFO.name}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[#282923] hover:text-[#C66F4E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#282923] rounded cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links: Exactly Work, Experience, Contact, Resume */}
          <nav className="my-auto py-8 flex flex-col space-y-6" aria-label="Mobile Menu Links">
            {/* 1. Work */}
            <button
              onClick={() => handleMobileSelect('work')}
              className="group flex items-baseline justify-between text-left py-2 border-b border-[#DED7CB]/70 cursor-pointer focus:outline-none"
            >
              <span className="font-serif text-3xl sm:text-4xl text-[#282923] group-hover:text-[#C66F4E] transition-colors">
                Work
              </span>
              <span className="text-xs font-mono text-[#74785B]">01</span>
            </button>

            {/* 2. Experience */}
            <button
              onClick={() => handleMobileSelect('experience')}
              className="group flex items-baseline justify-between text-left py-2 border-b border-[#DED7CB]/70 cursor-pointer focus:outline-none"
            >
              <span className="font-serif text-3xl sm:text-4xl text-[#282923] group-hover:text-[#C66F4E] transition-colors">
                Experience
              </span>
              <span className="text-xs font-mono text-[#74785B]">02</span>
            </button>

            {/* 3. Contact */}
            <button
              onClick={() => handleMobileSelect('contact')}
              className="group flex items-baseline justify-between text-left py-2 border-b border-[#DED7CB]/70 cursor-pointer focus:outline-none"
            >
              <span className="font-serif text-3xl sm:text-4xl text-[#282923] group-hover:text-[#C66F4E] transition-colors">
                Contact
              </span>
              <span className="text-xs font-mono text-[#74785B]">03</span>
            </button>

            {/* 4. Resume */}
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="group flex items-baseline justify-between text-left py-2 border-b border-[#DED7CB]/70 cursor-pointer focus:outline-none"
            >
              <span className="font-serif text-3xl sm:text-4xl text-[#282923] group-hover:text-[#C66F4E] transition-colors">
                Resume
              </span>
              <ArrowUpRight className="w-5 h-5 text-[#74785B] group-hover:text-[#C66F4E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </nav>

          {/* Bottom Footer Info inside Overlay */}
          <div className="pt-4 border-t border-[#DED7CB] flex flex-col gap-1 text-xs font-mono text-[#74785B]">
            <div className="flex items-center justify-between">
              <span>{PERSONAL_INFO.location}</span>
              <span>Open to opportunities</span>
            </div>
            <div className="text-[#929288] truncate">
              {PERSONAL_INFO.email}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
