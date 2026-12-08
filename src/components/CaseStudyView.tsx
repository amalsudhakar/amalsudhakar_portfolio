import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { ProjectCaseStudy, PROJECTS } from '../data/portfolioData';
import { ScreenshotPlaceholder, CoverImageSlot } from './ScreenshotPlaceholder';
import { PROJECT_SCREENSHOTS } from '../data/caseStudyScreenshots';

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  onBack: (slug?: string) => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const CaseStudyView: React.FC<CaseStudyViewProps> = ({
  project,
  onBack,
  onSelectProject,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id]);

  // Find next project in circular order
  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  // Retrieve screenshot placeholder configuration for this project
  const screenshots = PROJECT_SCREENSHOTS[project.slug] || PROJECT_SCREENSHOTS[project.id] || {};

  return (
    <article className="min-h-screen bg-[#F7F4EE] pb-24">
      {/* Top Breadcrumb Navigation */}
      <div className="sticky top-0 z-30 bg-[#F7F4EE]/95 backdrop-blur-md border-b border-[#DED7CB] py-3 px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={() => onBack(project.slug)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#282923] hover:text-[#C66F4E] transition-colors cursor-pointer py-1"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to home</span>
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-12 space-y-16">
        {/* Case Study Header & Metadata */}
        <header className="space-y-6 border-b border-[#DED7CB] pb-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#69695F]">
            <span className="font-mono font-medium text-[#282923]">{project.number}</span>
            <span aria-hidden="true" className="text-[#929288]">/</span>
            <span className="text-[#74785B] font-medium">{project.domain}</span>
            <span aria-hidden="true" className="text-[#929288]">·</span>
            <span>{project.confirmedRole}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#282923] leading-[1.18] tracking-tight">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#69695F] leading-relaxed">
            {project.tagline}
          </p>
        </header>

        {/* 1. Hero Visual (Kept as the primary project visual) */}
        <div className="space-y-3">
          {project.coverImage ? (
            <CoverImageSlot
              src={project.coverImage}
              alt={project.coverImageAlt || project.title}
              fileName={project.coverFileName}
              screenId={project.coverId}
              className="aspect-[16/10] rounded-lg border border-[#DED7CB]"
              imgClassName={`w-full h-full object-cover ${
                project.coverObjectPosition === 'center' ? 'object-center' : 'object-top'
              }`}
              loading="eager"
            />
          ) : (
            <div className="aspect-[16/9] rounded-lg bg-[#EEE8DE] border border-dashed border-[#C5BCAD] p-8 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#DED7CB] flex items-center justify-center font-serif text-[#282923]">
                {project.number}
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-medium text-[#282923]">
                  Primary Project Cover
                </h4>
                <p className="text-xs text-[#69695F] max-w-md">
                  {project.missingAssetNote || 'Production cover asset ready to be dropped into this slot.'}
                </p>
              </div>
            </div>
          )}

          
        </div>

        {/* 2. Overview */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl text-[#282923]">Project Overview</h2>
          <div className="space-y-4">
            {project.overview.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-base sm:text-lg text-[#282923] leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* 3. The Challenge */}
        <section className="space-y-6 bg-[#FFFEFB] border border-[#DED7CB] rounded-lg p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-[#282923]">The Core Challenge</h2>
          <p className="text-sm sm:text-base text-[#69695F] leading-relaxed">
            {project.theChallenge}
          </p>

          {project.constraintsAndContext && (
            <div className="pt-4 border-t border-[#DED7CB]/60 space-y-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#929288]">
                Key Constraints & Bounded Realities
              </span>
              <ul className="text-xs sm:text-sm text-[#282923] space-y-2 list-disc list-inside">
                {project.constraintsAndContext.map((c, i) => (
                  <li key={i} className="leading-relaxed">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Screenshot Placeholders: Positioned alongside Challenge section */}
          {screenshots.challengeScreens && screenshots.challengeScreens.length > 0 && (
            <div className="pt-6 border-t border-[#DED7CB]/60">
              {screenshots.challengeScreens.length === 1 ? (
                <div className="flex justify-center">
                  <div className="w-full md:w-[calc(50%-0.75rem)]">
                    <ScreenshotPlaceholder
                      key={screenshots.challengeScreens[0].id}
                      {...screenshots.challengeScreens[0]}
                      preFramed={screenshots.challengeScreens[0].preFramed ?? true}
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {screenshots.challengeScreens.map((screen) => (
                    <ScreenshotPlaceholder
                      key={screen.id}
                      {...screen}
                      preFramed={screen.preFramed ?? true}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* 4. My Contribution */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl text-[#282923]">My Contribution & Ownership</h2>
          <div className="bg-[#FFFEFB] border border-[#DED7CB] rounded-lg p-6 sm:p-8 space-y-6">
            <ul className="space-y-3 text-sm sm:text-base text-[#282923]">
              {project.myContribution.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#74785B] shrink-0 mt-1" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            {/* Screenshot Placeholders: Positioned alongside Contribution section */}
            {screenshots.contributionScreens && screenshots.contributionScreens.length > 0 && (
              <div className="pt-6 border-t border-[#DED7CB]/60">
                {screenshots.contributionLayout === 'four-grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4">
                    {screenshots.contributionScreens.map((screen) => (
                      <ScreenshotPlaceholder
                        key={screen.id}
                        {...screen}
                        preFramed={screen.preFramed ?? true}
                      />
                    ))}
                  </div>
                ) : screenshots.contributionLayout === 'two-column' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {screenshots.contributionScreens.map((screen) => (
                      <ScreenshotPlaceholder
                        key={screen.id}
                        {...screen}
                        preFramed={screen.preFramed ?? true}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5">
                    {screenshots.contributionScreens.map((screen) => (
                      <ScreenshotPlaceholder
                        key={screen.id}
                        {...screen}
                        preFramed={screen.preFramed ?? true}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* 5. Key Design Decisions */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl text-[#282923]">Key Design Decisions</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.keyDesignDecisions.map((decision, dIdx) => {
              const isOddLastCard =
                project.keyDesignDecisions.length % 2 === 1 &&
                dIdx === project.keyDesignDecisions.length - 1;

              return (
                <div
                  key={dIdx}
                  className={`bg-[#FFFEFB] border border-[#DED7CB] rounded-lg p-6 space-y-2.5 shadow-2xs ${
                    isOddLastCard ? 'md:col-span-2' : ''
                  }`}
                >
                  <h3 className="font-serif text-lg font-medium text-[#282923]">
                    {decision.title}
                  </h3>
                  <p className="text-sm text-[#69695F] leading-relaxed">
                    {decision.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Screenshot Placeholders: Positioned alongside Key Decisions */}
          {screenshots.decisionScreens && screenshots.decisionScreens.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {screenshots.decisionScreens.map((screen) => (
                <ScreenshotPlaceholder
                  key={screen.id}
                  {...screen}
                  preFramed={screen.preFramed ?? true}
                />
              ))}
            </div>
          )}
        </section>

        {/* 6. Outcome & Reflection */}
        <section className="space-y-6 bg-[#EEE8DE]/40 border border-[#DED7CB] rounded-lg p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-[#282923]">Outcome & Reflection</h2>

          <div className="space-y-4">
            <div>
              <span className="text-xs font-mono uppercase text-[#929288] block mb-1">Production Delivery</span>
              <p className="text-sm sm:text-base text-[#282923] font-medium leading-relaxed">
                {project.outcome}
              </p>
            </div>

            {project.whatIdMeasure && (
              <div className="pt-3 border-t border-[#DED7CB]/60">
                <span className="text-xs font-mono uppercase text-[#929288] block mb-1">What I&apos;d Measure</span>
                <p className="text-sm text-[#69695F] leading-relaxed">
                  {project.whatIdMeasure}
                </p>
              </div>
            )}

            <div className="pt-3 border-t border-[#DED7CB]/60">
              <span className="text-xs font-mono uppercase text-[#929288] block mb-1">Key Takeaway</span>
              <p className="text-sm text-[#69695F] leading-relaxed italic">
                "{project.reflection}"
              </p>
            </div>
          </div>
        </section>

        {/* 7. Large Full-Width Showcase Image (End-to-End Production Experience) */}
        {screenshots.showcaseScreen && (
          <section>
            <ScreenshotPlaceholder {...screenshots.showcaseScreen} />
          </section>
        )}

        {/* Confidentiality Notice */}
        <div className="flex items-start gap-3 p-4 bg-[#FFFEFB] border border-[#DED7CB] rounded-lg text-xs text-[#69695F]">
          <ShieldCheck className="w-4 h-4 text-[#74785B] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-[#282923]">Confidentiality:</strong> {project.confidentialityNote}
          </p>
        </div>

        {/* Next Project Footer Card */}
        <section className="pt-8 border-t border-[#DED7CB] space-y-3">
          <div className="text-xs font-mono text-[#74785B]">
            <span className="uppercase tracking-wider">Up Next</span>
          </div>

          <div
            onClick={() => onSelectProject(nextProject)}
            className="group cursor-pointer bg-[#FFFEFB] hover:bg-[#FAF7F0] border border-[#DED7CB] hover:border-[#C5BCAD] rounded-lg p-6 sm:p-8 transition-all duration-200 shadow-2xs"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              {/* Text metadata, title, and primary button */}
              <div className="md:col-span-7 space-y-4 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#74785B]">
                    <span className="font-medium text-[#282923]">{nextProject.number}</span>
                    <span aria-hidden="true" className="text-[#929288]">/</span>
                    <span>{nextProject.domain}</span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl text-[#282923] group-hover:text-[#C66F4E] transition-colors leading-snug">
                    {nextProject.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#69695F] leading-relaxed line-clamp-2">
                    {nextProject.tagline}
                  </p>
                </div>

                {/* Primary Button (color changes strictly on button hover) */}
                <div className="pt-2">
                  <button
                    type="button"
                    className="group/btn inline-flex items-center gap-2 px-5 py-2.5 bg-[#282923] hover:bg-[#C66F4E] text-white font-medium text-xs sm:text-sm rounded transition-colors duration-200 shadow-2xs cursor-pointer w-full sm:w-auto justify-center"
                  >
                    <span>View next case study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Prominent Next Project Cover Image */}
              <div className="md:col-span-5 order-first md:order-last">
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#EEE8DE] border border-[#DED7CB] group-hover:border-[#C5BCAD] transition-colors shadow-2xs">
                  <CoverImageSlot
                    src={nextProject.coverImage || '/assets/placeholder.svg'}
                    alt={nextProject.coverImageAlt || nextProject.title}
                    fileName={nextProject.coverFileName}
                    screenId={nextProject.coverId}
                    className="w-full h-full"
                    imgClassName={`w-full h-full object-cover ${
                      nextProject.coverObjectPosition === 'center' ? 'object-center' : 'object-top'
                    } group-hover:scale-[1.03] transition-transform duration-500`}
                    loading="lazy"
                  />
                  <div className="absolute bottom-2 right-2 bg-[#282923]/80 backdrop-blur-xs text-[10px] text-white px-2 py-0.5 rounded font-mono">
                    Next Story
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
};
