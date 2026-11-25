'use client';

import React from 'react';
import { PlayfulBackground } from './PlayfulBackground';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { SkillsSection } from './SkillsSection';
import { ProjectsSection } from './ProjectsSection';
import { HighlightsBand } from './HighlightsBand';
import { ExperienceSection } from './ExperienceSection';
import { EducationSection } from './EducationSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';

/**
 * ClientShell Component
 *
 * Full-bleed warm analog studio flow (ref2) alternating across cream paper,
 * deep charcoal, vermilion terracotta, and golden mustard section bands.
 */
export const ClientShell: React.FC = () => {
  return (
    <div className="min-h-screen bg-paper text-ink relative font-sans selection:bg-mustard selection:text-ink">
      <PlayfulBackground />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <SkillsSection />
        <ProjectsSection />
        <HighlightsBand />
        <ExperienceSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};
