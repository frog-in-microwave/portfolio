'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  GraduationCap,
  Award,
  Calendar,
  MapPin,
  ExternalLink,
  FileText,
  Maximize2,
  X,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { portfolioData, Course } from '../data/portfolioData';
import { CardImage } from './CardImage';
import {
  CrownDoodle,
  DotMatrix,
  EditorialHeading,
  StarburstMark,
} from './StudioMotifs';

/**
 * EducationSection Component - Multi-Color Academic & Certificate Studio Cards
 */
export const EducationSection: React.FC = () => {
  const [activeCert, setActiveCert] = useState<Course | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCert]);

  useEffect(() => {
    if (activeCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeCert]);

  const certPalettes = [
    {
      cardBg: 'bg-mustard/25 border border-mustard/55 text-ink',
      frameBg: 'bg-terracotta',
      badgeBg: 'bg-ink text-mustard',
      eyebrowColor: 'text-terracotta-deep',
      subColor: 'text-ink-soft',
      titleHover: 'group-hover/card:text-terracotta',
      btnBg: 'bg-ink hover:bg-terracotta text-paper',
      chipBg: 'bg-paper text-ink',
    },
    {
      cardBg: 'bg-ink text-paper border border-ink',
      frameBg: 'bg-mustard',
      badgeBg: 'bg-terracotta text-paper',
      eyebrowColor: 'text-mustard',
      subColor: 'text-stone',
      titleHover: 'group-hover/card:text-mustard',
      btnBg: 'bg-mustard hover:bg-mustard-rich text-ink',
      chipBg: 'bg-white/10 text-butter',
    },
    {
      cardBg: 'bg-terracotta/14 border border-terracotta/30 text-ink',
      frameBg: 'bg-ink',
      badgeBg: 'bg-mustard text-ink',
      eyebrowColor: 'text-terracotta',
      subColor: 'text-ink-soft',
      titleHover: 'group-hover/card:text-terracotta',
      btnBg: 'bg-terracotta hover:bg-ink text-paper',
      chipBg: 'bg-butter/60 text-ink',
    },
  ];

  return (
    <section id="education" className="bg-paper text-ink py-14 sm:py-24 relative overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-10 sm:space-y-14">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <EditorialHeading
            kicker="EDUCATION & CREDENTIALS"
            lead="Academic &"
            italicWord="certifications"
            squiggleColor="terracotta"
            surface="light"
          />

          <a
            href={portfolioData.profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-mustard hover:bg-mustard-rich text-ink text-xs font-mono font-bold uppercase tracking-wider transition-colors w-fit shrink-0 shadow-xs"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Official Resume</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 1. Split Charcoal + Mustard Academic Degree Showcase */}
        {portfolioData.education.map((edu, idx) => (
          <div
            key={idx}
            className="rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Dark Charcoal Academic Core */}
            <div className="lg:col-span-8 bg-ink text-paper p-6 sm:p-8 space-y-4 relative overflow-hidden">
              <div
                className="absolute -bottom-16 -right-12 w-44 h-44 rounded-full bg-terracotta/20 pointer-events-none"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center gap-2 relative z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-mustard text-ink font-mono text-[10px] font-bold uppercase tracking-wider">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Bachelor of Science</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-terracotta text-paper font-mono text-[10px] font-bold uppercase tracking-wider">
                  Expected 2028
                </span>
              </div>

              <div className="relative z-10">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-paper leading-tight">
                  {edu.degree}
                </h3>
                <p className="font-mono text-sm font-bold text-butter mt-1">
                  {edu.institution}
                </p>
              </div>

              {edu.description && (
                <p className="text-xs sm:text-sm text-stone leading-relaxed max-w-2xl relative z-10">
                  {edu.description}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono text-paper/85 relative z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] border border-paper/15">
                  <Calendar className="w-3.5 h-3.5 text-mustard" />
                  <span>{edu.period}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] border border-paper/15">
                  <MapPin className="w-3.5 h-3.5 text-terracotta" />
                  <span>{edu.location}</span>
                </span>
              </div>
            </div>

            {/* Golden Mustard Credential Action Cell */}
            <div className="lg:col-span-4 bg-mustard text-ink p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
              <div className="flex items-start justify-between gap-2">
                <CrownDoodle className="w-10 h-8 text-ink -rotate-6" />
                <StarburstMark className="w-6 h-6 text-terracotta" />
              </div>

              <div className="space-y-3">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/75">
                  ACADEMIC RECORD
                </div>
                <p className="font-serif italic text-xl font-bold leading-snug">
                  Foundations in systems, algorithms &amp; computer architecture.
                </p>
              </div>

              <div className="flex items-center justify-between gap-3">
                <a
                  href={portfolioData.profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink hover:bg-terracotta text-paper text-xs font-mono font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Full CV</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <DotMatrix className="scale-75 origin-right opacity-65" />
              </div>
            </div>
          </div>
        ))}

        {/* 2. 3-Column Multi-Color Certificate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {portfolioData.courses.map((course, idx) => {
            const palette = certPalettes[idx % certPalettes.length];

            return (
              <article
                key={course.id}
                className={`rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-4 shadow-sm transition-transform duration-300 hover:-translate-y-1 group/card ${palette.cardBg}`}
              >
                <div className="space-y-4">
                  {/* Color-Matted Clickable Certificate Image */}
                  <div
                    onClick={() => setActiveCert(course)}
                    className={`p-2.5 rounded-xl ${palette.frameBg} cursor-zoom-in group/img`}
                    title="Click to inspect full certificate"
                  >
                    <div className="relative aspect-[16/10] w-full rounded-lg bg-sand overflow-hidden">
                      <CardImage
                        src={course.certificateImage}
                        alt={`${course.title} Certificate`}
                        className="group-hover/img:scale-105"
                      />

                      <div className="absolute top-2 left-2 pointer-events-none">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider ${palette.badgeBg}`}
                        >
                          0{idx + 1} • {course.period}
                        </span>
                      </div>

                      <div className="absolute bottom-2 right-2 sm:hidden pointer-events-none">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-paper/95 text-[10px] font-mono font-bold uppercase text-ink shadow-xs">
                          <Maximize2 className="w-3 h-3 text-terracotta" />
                          <span>Tap</span>
                        </span>
                      </div>

                      <div className="hidden sm:flex absolute inset-0 bg-ink/65 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 items-center justify-center p-4">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mustard text-ink text-xs font-mono font-bold uppercase tracking-wider shadow-md">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Inspect Certificate</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Editorial Certificate Copy */}
                  <div className="space-y-2">
                    <div className={`flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.12em] ${palette.eyebrowColor}`}>
                      <Award className="w-3.5 h-3.5" />
                      <span>{course.badge || 'Verified Credential'}</span>
                    </div>

                    <h3 className={`font-serif text-xl font-bold leading-snug transition-colors ${palette.titleHover}`}>
                      {course.title}
                    </h3>

                    <p className={`font-mono text-xs font-semibold flex items-center gap-1.5 ${palette.subColor}`}>
                      <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${palette.eyebrowColor}`} />
                      <span>{course.institution}</span>
                    </p>

                    <p className={`text-xs leading-relaxed ${palette.subColor}`}>
                      {course.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  {course.skills && course.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {course.skills.slice(0, 4).map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${palette.chipBg}`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveCert(course)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${palette.btnBg}`}
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>View Certificate</span>
                    </button>

                    {course.credentialUrl && (
                      <a
                        href={course.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono font-bold text-terracotta hover:underline"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full View Certificate Lightbox */}
      {activeCert &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[100] bg-ink/90 backdrop-blur-sm flex flex-col items-center justify-between p-3 sm:p-6 select-none"
            onClick={() => setActiveCert(null)}
          >
            <div
              className="w-full max-w-5xl rounded-2xl bg-paper border border-ink/15 px-4 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-4 z-10 shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-3 py-1 rounded-full bg-mustard text-[10px] font-mono font-bold uppercase tracking-wider text-ink shrink-0">
                  Official Credential
                </span>
                <div className="min-w-0">
                  <h4 className="font-serif text-sm sm:text-base font-bold text-ink truncate">
                    {activeCert.title}
                  </h4>
                  <p className="text-[11px] font-mono text-ink-soft truncate">
                    {activeCert.institution} • {activeCert.period}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveCert(null)}
                className="p-2 rounded-full bg-sand hover:bg-ink hover:text-paper text-ink transition-colors cursor-pointer shrink-0"
                title="Close Full Screen (Esc)"
                aria-label="Close Full Screen"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative flex-1 w-full max-w-5xl flex items-center justify-center py-3 min-h-0">
              <img
                src={activeCert.certificateImage}
                alt={`${activeCert.title} Certificate Full View`}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[74vh] sm:max-h-[78vh] max-w-[92vw] sm:max-w-[85vw] w-auto h-auto object-contain rounded-2xl shadow-2xl bg-paper"
              />
            </div>

            <div
              className="w-full max-w-2xl px-4 py-2.5 rounded-2xl bg-paper border border-ink/15 text-center z-10 shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xs font-mono text-ink">
                <span className="text-terracotta font-bold mr-2">Verified Credential:</span>
                {activeCert.institution} — {activeCert.title} ({activeCert.period})
              </p>
              <p className="text-[10px] font-mono text-ink/60 mt-0.5">
                Press <kbd className="px-1.5 py-0.5 rounded bg-sand text-ink">Esc</kbd> or click outside to close
              </p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
