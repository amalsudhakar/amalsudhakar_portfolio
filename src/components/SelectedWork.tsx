import React from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { ProjectCaseStudy, PROJECTS } from '../data/portfolioData';
import { CoverImageSlot } from './ScreenshotPlaceholder';

interface SelectedWorkProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onSelectProject }) => {
  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 space-y-12">
        {/* Section Header */}
        <div className="space-y-6">
          <div className="scroll-reveal flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-xs uppercase tracking-wider text-[#74785B]">
                01 / Selected Work
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#282923] tracking-tight">
                Featured Case Studies
              </h2>
            </div>
            <p className="text-sm text-[#69695F] max-w-md">
              A collection of product challenges I've worked on, from defining user flows to designing thoughtful, usable interfaces.
            </p>
          </div>
          {/* Header divider line */}
          <div className="h-[1px] w-full bg-[#DED7CB] divider-reveal" />
        </div>

        {/* Project List / Editorial Grid */}
        <div className="space-y-12">
          {PROJECTS.map((project, index) => {
            const isAlternate = index % 2 === 1;

            return (
              <article
                key={project.id}
                id={`project-card-${project.slug}`}
                onClick={() => onSelectProject(project)}
                className="scroll-reveal group cursor-pointer bg-[#FFFEFB] hover:bg-[#FAF7F0] border border-[#DED7CB] hover:border-[#C5BCAD] rounded-lg p-6 sm:p-8 transition-all duration-200 scroll-mt-24"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-stretch ${isAlternate ? 'lg:grid-flow-dense' : ''}`}>
                  {/* Text Details (col-span-7) */}
                  <div className={`space-y-6 lg:col-span-7 flex flex-col justify-between ${isAlternate ? 'lg:col-start-6' : ''}`}>
                    <div className="space-y-5">
                      {/* Unboxed Metadata Header */}
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#69695F]">
                        <span className="font-mono font-medium text-[#282923]">{project.number}</span>
                        <span aria-hidden="true" className="text-[#929288]">/</span>
                        <span className="text-[#74785B] font-medium">{project.domain}</span>
                        <span aria-hidden="true" className="text-[#929288]">·</span>
                        <span>{project.confirmedRole}</span>
                      </div>

                      <div className="space-y-2.5">
                        <h3 className="font-serif text-xl sm:text-2xl text-[#282923] group-hover:text-[#C66F4E] transition-colors leading-snug">
                          {project.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#69695F] leading-relaxed">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Grounded Key Contributions Bullet List */}
                      <div className="space-y-2 pt-2 border-t border-[#DED7CB]/60">
                        <span className="text-xs font-mono uppercase tracking-wider text-[#929288]">
                          Design Focus & Responsibilities
                        </span>
                        <ul className="text-xs sm:text-sm text-[#282923] space-y-1.5 list-disc list-inside">
                          {(project.cardBullets ?? project.myContribution).slice(0, 3).map((item, idx) => (
                            <li key={idx} className="leading-snug">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Desktop CTA Link (Left-aligned with color fill changing ONLY on button hover) */}
                    <div className="pt-2 hidden lg:flex items-center">
                      <button
                        type="button"
                        className="group/btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#282923] hover:bg-[#C66F4E] text-white font-medium text-xs sm:text-sm rounded transition-colors duration-200 shadow-2xs cursor-pointer"
                      >
                        <span>Read case study</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>

                  {/* Visual Preview Slot (col-span-5) - Height matches left content column on desktop */}
                  <div className={`lg:col-span-5 flex flex-col lg:h-full ${isAlternate ? 'lg:col-start-1' : ''}`}>
                    {project.coverImage ? (
                      <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-0 overflow-hidden rounded bg-[#EEE8DE] border border-[#DED7CB] group-hover:border-[#C5BCAD] transition-colors flex-1">
                        <CoverImageSlot
                          src={project.coverImage}
                          alt={project.coverImageAlt || project.title}
                          fileName={project.coverFileName}
                          screenId={project.coverId}
                          className="w-full h-full"
                          imgClassName={`w-full h-full object-cover ${
                            project.coverObjectPosition === 'center' ? 'object-center' : 'object-top'
                          } group-hover:scale-[1.02] transition-transform duration-500`}
                          loading="lazy"
                        />
                        {project.needsScreenshotUpload && (
                          <div className="absolute bottom-2 right-2 bg-[#282923]/80 backdrop-blur-xs text-[10px] text-white px-2 py-0.5 rounded font-mono">
                            Editorial Preview
                          </div>
                        )}
                      </div>
                    ) : (
                      /* Editorial Placeholder Frame for projects awaiting production screen uploads */
                      <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full rounded bg-[#EEE8DE]/70 border border-dashed border-[#C5BCAD] p-5 flex flex-col justify-between flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] text-[#74785B] font-medium uppercase tracking-wider">
                            0 to 1 Flow
                          </span>
                        </div>
                        <div className="space-y-1.5 text-center my-auto py-4">
                          <div className="w-8 h-8 rounded-full bg-[#DED7CB] text-[#69695F] mx-auto flex items-center justify-center font-serif text-sm">
                            03
                          </div>
                          <p className="text-xs font-medium text-[#282923]">
                            Subscription & Cart Journey
                          </p>
                          <p className="text-[11px] text-[#69695F] max-w-[220px] mx-auto">
                            End-to-end purchasing flows, direct course checkout, and multi-course cart.
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-[#929288] font-mono justify-center">
                          <AlertCircle className="w-3 h-3" />
                          <span>Screen assets to be added</span>
                        </div>
                      </div>
                    )}

                    {/* Mobile CTA: Below cover image and full width, color changes only on hover/tap */}
                    <div className="block lg:hidden mt-4 w-full">
                      <button
                        type="button"
                        className="group/mbtn w-full flex items-center justify-center gap-2 px-5 py-3 bg-[#282923] hover:bg-[#C66F4E] active:bg-[#C66F4E] text-white font-medium text-sm rounded transition-colors duration-200 shadow-2xs cursor-pointer"
                      >
                        <span>Read case study</span>
                        <ArrowRight className="w-4 h-4 group-hover/mbtn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Existing Section Divider Line (Draws horizontally left to right) */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#DED7CB] divider-reveal" />
    </section>
  );
};
