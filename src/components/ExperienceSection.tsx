'use client';

import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  CheckCircle2,
  Briefcase,
  ChevronDown,
  ChevronsUpDown,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { DotMatrix, EditorialHeading, SparkDoodle } from './StudioMotifs';

/**
 * ExperienceSection Component - Multi-Color Accordion Cards (ref2)
 *
 * Cards start collapsed by default to keep vertical scroll compact while
 * displaying company, role, period, and location on color-blocked headers.
 */
export const ExperienceSection: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const cardThemes = [
    {
      cardBg: 'bg-butter/30 border border-mustard/50 text-ink',
      headerBg: 'bg-terracotta text-paper',
      badgeBg: 'bg-ink text-mustard',
      metaBg: 'bg-paper/20 text-paper',
      toggleClosed: 'bg-paper/20 border-paper/30 text-paper',
      toggleOpen: 'bg-ink border-ink text-mustard rotate-180',
      descColor: 'text-ink-soft',
      achColor: 'text-ink',
      checkColor: 'text-terracotta',
      tagBg: 'bg-paper text-ink border border-ink/10',
    },
    {
      cardBg: 'bg-ink text-paper border border-ink',
      headerBg: 'bg-mustard text-ink',
      badgeBg: 'bg-ink text-paper',
      metaBg: 'bg-ink/12 text-ink',
      toggleClosed: 'bg-ink/10 border-ink/20 text-ink',
      toggleOpen: 'bg-ink border-ink text-mustard rotate-180',
      descColor: 'text-stone',
      achColor: 'text-paper/90',
      checkColor: 'text-mustard',
      tagBg: 'bg-white/10 text-butter border border-paper/15',
    },
    {
      cardBg: 'bg-terracotta/12 border border-terracotta/25 text-ink',
      headerBg: 'bg-ink text-paper',
      badgeBg: 'bg-terracotta text-paper',
      metaBg: 'bg-paper/15 text-paper',
      toggleClosed: 'bg-paper/15 border-paper/25 text-paper',
      toggleOpen: 'bg-mustard border-mustard text-ink rotate-180',
      descColor: 'text-ink-soft',
      achColor: 'text-ink',
      checkColor: 'text-terracotta',
      tagBg: 'bg-mustard text-ink',
    },
  ];

  const allIds = portfolioData.experience.map((exp, idx) => exp.id || String(idx));
  const allExpanded =
    allIds.length > 0 && allIds.every((id) => expandedIds.includes(id));

  const toggleCard = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setExpandedIds(allExpanded ? [] : allIds);
  };

  return (
    <section
      id="experience"
      className="bg-paper text-ink py-14 sm:py-24 border-b border-ink/10 relative overflow-x-clip"
    >
      {/* Subtle zero-space background color accents */}
      <div
        className="absolute top-12 -right-20 w-56 h-56 rounded-full bg-mustard/18 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 -left-16 w-48 h-48 rounded-full bg-terracotta/10 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header Rail + Colorful Studio Summary Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <EditorialHeading
              kicker="WORK HISTORY"
              lead="Where I've"
              italicWord="shipped"
              squiggleColor="terracotta"
              surface="light"
            />
            <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
              Software engineering internships spanning full-stack web portals, cross-platform mobile apps, cloud CI/CD pipelines, and client web delivery.
            </p>

            {/* Colorful Mustard Highlight Card on Left Rail */}
            <div className="rounded-2xl bg-mustard text-ink p-5 sm:p-6 space-y-4 relative overflow-hidden shadow-xs">
              <div className="flex items-center justify-between">
                <div className="p-2 rounded-xl bg-ink text-mustard">
                  <Briefcase className="w-4 h-4" />
                </div>
                <SparkDoodle className="w-9 h-9 text-terracotta" />
              </div>
              <div className="space-y-1">
                <div className="font-serif text-2xl font-bold leading-tight">
                  {portfolioData.experience.length} Internships
                </div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink/80">
                  Cloud • MERN • React Native • WordPress
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={toggleAll}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink hover:bg-terracotta text-paper font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <ChevronsUpDown className="w-3.5 h-3.5 text-mustard" />
                  <span>{allExpanded ? 'Collapse All' : 'Expand All'}</span>
                </button>
                <DotMatrix className="scale-75 origin-right opacity-70" />
              </div>
            </div>
          </div>

          {/* Right Multi-Color Accordion Experience Cards */}
          <div className="lg:col-span-8 space-y-4">
            {portfolioData.experience.map((exp, idx) => {
              const cardId = exp.id || String(idx);
              const panelId = `experience-panel-${cardId}`;
              const isOpen = expandedIds.includes(cardId);
              const theme = cardThemes[idx % cardThemes.length];

              return (
                <article
                  key={cardId}
                  className={`rounded-2xl overflow-hidden shadow-sm transition-colors ${theme.cardBg}`}
                >
                  {/* Accordion Header Trigger */}
                  <button
                    type="button"
                    onClick={() => toggleCard(cardId)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={`w-full px-4 sm:px-6 py-4 sm:py-5 text-left cursor-pointer focus:outline-none flex items-start sm:items-center justify-between gap-3 ${theme.headerBg}`}
                  >
                    <div className="space-y-2 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold ${theme.badgeBg}`}
                        >
                          0{exp.order}
                        </span>
                        <span className="font-display text-lg sm:text-2xl tracking-wide uppercase">
                          {exp.company}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider ${theme.metaBg}`}
                        >
                          {exp.type}
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h3 className="font-serif text-lg sm:text-xl font-bold leading-snug break-words">
                          {exp.role}
                        </h3>

                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] sm:text-[11px] font-mono font-semibold">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${theme.metaBg}`}
                          >
                            <Calendar className="w-3 h-3 shrink-0" />
                            <span>{exp.period}</span>
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${theme.metaBg}`}
                          >
                            <MapPin className="w-3 h-3 shrink-0" />
                            <span>{exp.location}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 transition-all duration-300 ${
                        isOpen ? theme.toggleOpen : theme.toggleClosed
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Smooth Expandable Details */}
                  <div
                    id={panelId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="p-5 sm:p-6 space-y-4">
                        <p className={`text-xs sm:text-sm leading-relaxed ${theme.descColor}`}>
                          {exp.description}
                        </p>

                        <div className="space-y-2 pt-0.5">
                          {exp.achievements.map((ach, achIdx) => (
                            <div
                              key={achIdx}
                              className={`flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed ${theme.achColor}`}
                            >
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 mt-0.5 ${theme.checkColor}`}
                              />
                              <span>{ach}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold ${theme.tagBg}`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
