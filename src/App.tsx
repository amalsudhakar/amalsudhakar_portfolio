/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationAndSkills } from './components/EducationAndSkills';
import { InteractiveDotGrid } from './components/InteractiveDotGrid';
import { useHomepageScrollAnimations } from './hooks/useHomepageScrollAnimations';
import { CaseStudyView } from './components/CaseStudyView';
import { Footer } from './components/Footer';
import { ProjectCaseStudy, PROJECTS } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  // Activate homepage scroll reveals and divider line-drawings strictly on homepage
  useHomepageScrollAnimations(!selectedProject);

  // Ensure the app always loads the homepage by default on initial mount / reload
  useEffect(() => {
    // If the browser iframe retained a leftover #project- hash from a previous session, reset to home
    if (window.location.hash && window.location.hash.startsWith('#project-')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      setSelectedProject(null);
    }

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('project-')) {
        const slug = hash.replace('project-', '');
        const found = PROJECTS.find((p) => p.slug === slug || p.id === slug);
        if (found) {
          setSelectedProject(found);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }
      if (!hash || hash === 'home' || hash === 'work' || hash === 'experience' || hash === 'education' || hash === 'about') {
        setSelectedProject(null);
        if (hash && hash !== 'home') {
          setTimeout(() => {
            const el = document.getElementById(hash);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 50);
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectProject = (project: ProjectCaseStudy) => {
    setSelectedProject(project);
    window.location.hash = `project-${project.slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (targetSlug?: string) => {
    const slugToScroll = targetSlug || selectedProject?.slug;
    setSelectedProject(null);
    window.history.replaceState(null, '', window.location.pathname);
    if (slugToScroll) {
      setTimeout(() => {
        const el = document.getElementById(`project-card-${slugToScroll}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateSection = (sectionId: string) => {
    if (selectedProject) {
      setSelectedProject(null);
      window.location.hash = sectionId;
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', `#${sectionId}`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#282923] flex flex-col font-sans selection:bg-[#EEE8DE] selection:text-[#282923]">
      {/* 1. Header on homepage only */}
      {!selectedProject && (
        <Header
          currentView="home"
          onNavigateHome={handleNavigateHome}
          onNavigateSection={handleNavigateSection}
        />
      )}

      {/* 2. Main Content Router */}
      <main className="flex-1">
        {selectedProject ? (
          <CaseStudyView
            project={selectedProject}
            onBack={handleNavigateHome}
            onSelectProject={handleSelectProject}
          />
        ) : (
          <div className="relative">
            <InteractiveDotGrid />
            <div className="relative z-10">
              <Hero onExploreWork={() => handleNavigateSection('work')} />
              <SelectedWork onSelectProject={handleSelectProject} />
              <ExperienceSection />
              <EducationAndSkills />
            </div>
          </div>
        )}
      </main>

      {/* 4. Editorial Restrained Footer */}
      <Footer
        onNavigateHome={handleNavigateHome}
        onNavigateSection={handleNavigateSection}
      />
    </div>
  );
}
