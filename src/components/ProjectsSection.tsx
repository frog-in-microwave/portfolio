'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  ExternalLink,
  Loader2,
  Image as ImageIcon,
  ImageOff,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import {
  BrushSwipe,
  DotMatrix,
  EditorialHeading,
  StarburstMark,
} from './StudioMotifs';

interface ProjectCardThumbnailProps {
  src: string;
  alt: string;
  fit?: 'cover' | 'contain';
}

const ProjectCardThumbnail: React.FC<ProjectCardThumbnailProps> = ({
  src,
  alt,
  fit = 'cover',
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setIsLoaded(false);
    setHasError(false);

    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [src]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-sand">
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-sand">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-paper-bright/40 to-transparent animate-pulse" />
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="relative flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-ink/15 border-t-terracotta animate-spin" />
              <ImageIcon className="w-3.5 h-3.5 text-ink/60 absolute" />
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-paper/90 border border-ink/10">
              <Loader2 className="w-3 h-3 text-terracotta animate-spin" />
              <span className="text-[10px] font-mono font-bold text-ink uppercase tracking-wider">
                Loading...
              </span>
            </div>
          </div>
        </div>
      )}

      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-sand text-ink/60 gap-1.5 p-4 text-center">
          <ImageOff className="w-6 h-6 opacity-50" />
          <span className="text-[10px] font-mono font-bold uppercase">
            Preview unavailable
          </span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          } transition-all duration-500 group-hover:scale-[1.03] ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
          }`}
        />
      )}
    </div>
  );
};

/**
 * ProjectsSection Component - Multi-Color Studio Portfolio Showcase (ref2)
 */
export const ProjectsSection: React.FC = () => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [showAll, setShowAll] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 639px)');
    setIsMobile(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const categories = portfolioData.projectCategories;
  const allProjects = portfolioData.projects;

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setSelectedSubcategory('all');
    setShowAll(false);
  };

  const activeCategoryObj = categories.find((c) => c.id === selectedCategory);

  const filteredProjects = allProjects.filter((p) => {
    if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) {
      return false;
    }
    if (selectedSubcategory !== 'all' && p.subcategoryId !== selectedSubcategory) {
      return false;
    }
    return true;
  });

  const maxVisible = isMobile ? 2 : 3;
  const hasMoreProjects = filteredProjects.length > maxVisible;
  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, maxVisible);

  const getSubcategoryName = (categoryId: string, subcategoryId: string) => {
    const cat = categories.find((c) => c.id === categoryId);
    if (!cat) return subcategoryId;
    const sub = cat.subcategories.find((s) => s.id === subcategoryId);
    return sub ? sub.name : subcategoryId;
  };

  const cardThemes = [
    {
      cardBg: 'bg-paper-bright border-2 border-terracotta text-ink',
      frameBg: 'bg-terracotta',
      pillClass: 'bg-mustard text-ink',
      titleHover: 'group-hover/title:text-terracotta',
      eyebrowColor: 'text-terracotta',
      descColor: 'text-ink-soft',
      tagBg: 'bg-butter/65 text-ink',
      ctaBg: 'bg-mustard hover:bg-mustard-rich text-ink',
      iconBg: 'bg-ink/8 hover:bg-ink hover:text-paper text-ink',
      liveBg: 'bg-terracotta/15 hover:bg-terracotta hover:text-paper text-terracotta',
    },
    {
      cardBg: 'bg-ink text-paper border-2 border-ink',
      frameBg: 'bg-mustard',
      pillClass: 'bg-ink text-mustard',
      titleHover: 'group-hover/title:text-mustard',
      eyebrowColor: 'text-butter',
      descColor: 'text-stone',
      tagBg: 'bg-white/10 text-paper',
      ctaBg: 'bg-mustard hover:bg-mustard-rich text-ink',
      iconBg: 'bg-white/10 hover:bg-mustard hover:text-ink text-paper',
      liveBg: 'bg-terracotta hover:bg-terracotta-deep text-paper',
    },
    {
      cardBg: 'bg-butter/45 border-2 border-ink text-ink',
      frameBg: 'bg-ink',
      pillClass: 'bg-terracotta text-paper',
      titleHover: 'group-hover/title:text-terracotta',
      eyebrowColor: 'text-terracotta-deep',
      descColor: 'text-ink-soft',
      tagBg: 'bg-paper text-ink',
      ctaBg: 'bg-ink hover:bg-terracotta text-paper',
      iconBg: 'bg-paper hover:bg-ink hover:text-paper text-ink',
      liveBg: 'bg-terracotta hover:bg-ink text-paper',
    },
  ];

  return (
    <section id="projects" className="bg-paper text-ink py-14 sm:py-24 relative overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* LEFT ANCHOR RAIL */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <EditorialHeading
              kicker="FEATURED PROJECTS"
              lead="Selected"
              italicWord="work"
              squiggleColor="terracotta"
              surface="light"
            />

            <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
              Full-stack architectures, cloud deployments, and AI vision systems. Open any project to inspect its case study and visual reel.
            </p>

            {/* Category Filter Pills */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCategoryChange('all')}
                  className={`px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-ink text-paper'
                      : 'bg-sand/85 text-ink hover:bg-sand'
                  }`}
                >
                  All ({allProjects.length})
                </button>

                {categories.map((cat) => {
                  const count = allProjects.filter((p) => p.categoryId === cat.id).length;
                  const isSelected = selectedCategory === cat.id;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? 'bg-ink text-paper'
                          : 'bg-sand/85 text-ink hover:bg-sand'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                          isSelected ? 'bg-mustard text-ink' : 'bg-paper text-ink/75'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {activeCategoryObj && activeCategoryObj.subcategories.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedSubcategory('all')}
                    className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      selectedSubcategory === 'all'
                        ? 'bg-terracotta text-paper'
                        : 'bg-paper-bright border border-ink/15 text-ink-soft hover:bg-sand/60'
                    }`}
                  >
                    All {activeCategoryObj.name}
                  </button>

                  {activeCategoryObj.subcategories.map((sub) => {
                    const count = allProjects.filter(
                      (p) =>
                        p.categoryId === activeCategoryObj.id &&
                        p.subcategoryId === sub.id
                    ).length;
                    const isSelected = selectedSubcategory === sub.id;

                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setSelectedSubcategory(sub.id)}
                        className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-terracotta text-paper'
                            : 'bg-paper-bright border border-ink/15 text-ink-soft hover:bg-sand/60'
                        }`}
                      >
                        {sub.name} ({count})
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              {selectedCategory !== 'all' || selectedSubcategory !== 'all' ? (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedSubcategory('all');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-mustard hover:bg-mustard-rich text-ink font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
                >
                  <span>View All Projects</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <a
                  href={portfolioData.profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-mustard hover:bg-mustard-rich text-ink font-mono text-[11px] font-bold uppercase tracking-wider transition-colors shadow-xs"
                >
                  <span>Explore GitHub</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {/* Colorful Studio Accent Card on Desktop Rail */}
            <div className="hidden lg:flex flex-col gap-3 p-5 rounded-2xl bg-mustard text-ink relative overflow-hidden shadow-xs">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-ink text-mustard font-mono text-[10px] font-bold uppercase tracking-wider">
                  LIVE SYSTEMS
                </span>
                <StarburstMark className="w-5 h-5 text-terracotta" />
              </div>
              <div className="font-serif italic text-xl font-bold leading-snug">
                End-to-end engineering from schema to UI.
              </div>
              <div className="flex items-center justify-between pt-1">
                <BrushSwipe color="#DD411F" className="w-24 h-3.5" />
                <DotMatrix className="scale-75 origin-right opacity-70" />
              </div>
            </div>
          </div>

          {/* RIGHT GRID: Distinct Color-Themed Studio Project Cards */}
          <div className="lg:col-span-8">
            {filteredProjects.length === 0 ? (
              <div className="p-12 rounded-2xl bg-paper-bright border border-ink/10 text-center space-y-4">
                <p className="font-serif text-xl font-bold text-ink">
                  No projects match this filter yet.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedSubcategory('all');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-mustard text-ink text-xs font-mono font-bold uppercase tracking-wider cursor-pointer"
                >
                  Reset Filter &rarr;
                </button>
              </div>
            ) : (
              <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
                {visibleProjects.map((project, idx) => {
                  const theme = cardThemes[idx % cardThemes.length];
                  const subName = getSubcategoryName(
                    project.categoryId,
                    project.subcategoryId
                  );
                  const displayThumbnail =
                    project.thumbnail || (project.media && project.media[0]?.url) || '';

                  if (project.mobile) {
                    return (
                      <article
                        key={project.id}
                        onClick={() => router.push(`/projects/${project.id}`)}
                        className={`sm:col-span-2 rounded-2xl p-4 sm:p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1 group/article cursor-pointer ${theme.cardBg}`}
                      >
                        <div className="relative overflow-hidden rounded-xl sm:overflow-visible sm:rounded-none flex flex-col sm:flex-row sm:gap-7 items-stretch">
                          {/* Mobile: Background image inside padded card | Desktop (sm+): Left portrait frame */}
                          <Link
                            href={`/projects/${project.id}`}
                            className={`absolute inset-0 sm:static sm:w-[220px] md:w-[240px] sm:shrink-0 sm:p-2 sm:rounded-xl ${theme.frameBg} sm:shadow-sm group cursor-pointer flex items-center justify-center`}
                          >
                            <div className="relative w-full h-full sm:aspect-[9/16] sm:rounded-lg bg-sand overflow-hidden">
                              {displayThumbnail ? (
                                <ProjectCardThumbnail
                                  src={displayThumbnail}
                                  alt={`${project.title} preview`}
                                  fit="contain"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-ink/50 text-xs font-mono">
                                  No Preview
                                </div>
                              )}
                              {/* Dark gradient from middle down on mobile only */}
                              <div className="sm:hidden absolute inset-0 bg-gradient-to-t from-ink via-ink/85 via-55% to-transparent" />
                            </div>
                          </Link>

                          {/* Content: Overlaid on bottom on mobile, right column on sm+ */}
                          <div className="relative z-10 flex-1 flex flex-col justify-end sm:justify-between gap-3 sm:gap-4 p-4 pt-36 sm:p-0 text-paper sm:text-inherit">
                          <div className="space-y-1.5 sm:space-y-2.5">
                            {project.badge && (
                              <div>
                                <span
                                  className={`inline-block px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs ${theme.pillClass}`}
                                >
                                  {project.badge}
                                </span>
                              </div>
                            )}

                            <Link
                              href={`/projects/${project.id}`}
                              className="group/title flex items-start justify-between gap-3"
                            >
                              <h3
                                className={`font-serif text-xl sm:text-2xl font-bold transition-colors leading-snug text-paper sm:text-inherit ${theme.titleHover}`}
                              >
                                {project.title}
                              </h3>
                              <ArrowRight className="w-4 h-4 shrink-0 mt-1.5 opacity-75 group-hover/title:translate-x-1 transition-all" />
                            </Link>

                            <div
                              className={`font-mono text-[11px] font-bold uppercase tracking-wider text-butter sm:${theme.eyebrowColor}`}
                            >
                              {subName} • {project.timeline}
                            </div>

                            <p
                              className={`text-xs sm:text-sm leading-relaxed line-clamp-3 sm:line-clamp-none text-stone sm:${theme.descColor}`}
                            >
                              {project.summary || project.tagline}
                            </p>
                          </div>

                          {/* Tech Pills + CTA Row */}
                          <div className="space-y-3 pt-0.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {project.technologies.slice(0, 6).map((tech) => (
                                <span
                                  key={tech}
                                  className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] font-mono font-bold bg-white/15 text-paper sm:${theme.tagBg}`}
                                >
                                  {tech}
                                </span>
                              ))}
                              {project.technologies.length > 6 && (
                                <span className="text-[10px] font-mono font-bold opacity-75 px-1">
                                  +{project.technologies.length - 6}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-0.5">
                              <Link
                                href={`/projects/${project.id}`}
                                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${theme.ctaBg}`}
                              >
                                <span>Case Study</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>

                              <div className="flex items-center gap-1.5">
                                {project.links.github && (
                                  <a
                                    href={project.links.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    title="View Source on GitHub"
                                    aria-label={`GitHub source for ${project.title}`}
                                    className={`p-2 rounded-full transition-colors bg-white/15 hover:bg-mustard hover:text-ink text-paper sm:${theme.iconBg}`}
                                  >
                                    <GithubIcon className="w-3.5 h-3.5" />
                                  </a>
                                )}
                                {project.links.live && (
                                  <a
                                    href={project.links.live}
                                    target="_blank"
                                    rel="noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    title="View Live Deployment"
                                    aria-label={`Live demo for ${project.title}`}
                                    className={`p-2 rounded-full transition-colors ${theme.liveBg}`}
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                        </div>
                      </article>
                    );
                  }

                  return (
                    <article
                      key={project.id}
                      onClick={() => router.push(`/projects/${project.id}`)}
                      className={`rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-4 shadow-sm transition-transform duration-300 hover:-translate-y-1 group/article cursor-pointer ${theme.cardBg}`}
                    >
                      <div className="space-y-4">
                        <Link
                          href={`/projects/${project.id}`}
                          className={`block p-2 rounded-xl ${theme.frameBg} shadow-sm group cursor-pointer`}
                        >
                          <div className="relative aspect-video w-full rounded-lg bg-sand overflow-hidden">
                            {displayThumbnail ? (
                              <ProjectCardThumbnail
                                src={displayThumbnail}
                                alt={`${project.title} thumbnail`}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-ink/50 text-xs font-mono">
                                No Preview Available
                              </div>
                            )}

                            {project.badge && (
                              <div className="absolute top-2 left-2 z-20 pointer-events-none">
                                <span
                                  className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs ${theme.pillClass}`}
                                >
                                  {project.badge}
                                </span>
                              </div>
                            )}
                          </div>
                        </Link>

                        {/* Copy */}
                        <div className="space-y-1.5">
                          <Link
                            href={`/projects/${project.id}`}
                            className="group/title flex items-start justify-between gap-3"
                          >
                            <h3
                              className={`font-serif text-xl sm:text-2xl font-bold transition-colors leading-snug ${theme.titleHover}`}
                            >
                              {project.title}
                            </h3>
                            <ArrowRight className="w-4 h-4 shrink-0 mt-1.5 opacity-75 group-hover/title:translate-x-1 transition-all" />
                          </Link>

                          <div
                            className={`font-mono text-[11px] font-bold uppercase tracking-wider ${theme.eyebrowColor}`}
                          >
                            {subName} • {project.timeline}
                          </div>

                          <p className={`text-xs sm:text-sm leading-relaxed pt-0.5 ${theme.descColor}`}>
                            {project.tagline}
                          </p>
                        </div>
                      </div>

                      {/* Tech Pills + CTA Row */}
                      <div className="space-y-3.5 pt-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${theme.tagBg}`}
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 4 && (
                            <span className="text-[10px] font-mono font-bold opacity-70 px-1">
                              +{project.technologies.length - 4}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <Link
                            href={`/projects/${project.id}`}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${theme.ctaBg}`}
                          >
                            <span>Case Study</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>

                          <div className="flex items-center gap-1.5">
                            {project.links.github && (
                              <a
                                href={project.links.github}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                title="View Source on GitHub"
                                aria-label={`GitHub source for ${project.title}`}
                                className={`p-2 rounded-full transition-colors ${theme.iconBg}`}
                              >
                                <GithubIcon className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {project.links.live && (
                              <a
                                href={project.links.live}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                title="View Live Deployment"
                                aria-label={`Live demo for ${project.title}`}
                                className={`p-2 rounded-full transition-colors ${theme.liveBg}`}
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {hasMoreProjects && (
                <div className="flex justify-center pt-6">
                  <button
                    type="button"
                    onClick={() => setShowAll((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-mustard hover:bg-mustard-rich text-ink font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
                  >
                    <span>
                      {showAll
                        ? 'Show Less'
                        : `Show More (${filteredProjects.length - maxVisible} more)`}
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        showAll ? '-rotate-90' : 'rotate-90'
                      }`}
                    />
                  </button>
                </div>
              )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
