import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Layers,
  ArrowRight,
  Flame,
  Cpu,
} from 'lucide-react';
import {
  getProjectById,
  getSortedProjects,
  getSortedProjectCategories,
} from '@/data/portfolioData';
import { GithubIcon } from '@/components/Icons';
import { PlayfulBackground } from '@/components/PlayfulBackground';
import { Footer } from '@/components/Footer';
import { ProjectMediaSlider } from '@/components/ProjectMediaSlider';
import { CardImage } from '@/components/CardImage';
import { StarburstMark } from '@/components/StudioMotifs';

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const projects = getSortedProjects();
  return projects.map((p) => ({
    id: p.id,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    return {
      title: 'Project Not Found | Yousef Abdallah',
    };
  }

  return {
    title: `${project.title} — Case Study | Yousef Abdallah`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  const allProjects = getSortedProjects();
  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  const categories = getSortedProjectCategories();
  const currentCategory = categories.find((c) => c.id === project.categoryId);
  const currentSubcategory = currentCategory?.subcategories.find(
    (s) => s.id === project.subcategoryId
  );

  const primaryThumb =
    project.thumbnail || (project.media && project.media[0]?.url);

  const techChipColors = [
    'bg-mustard text-ink',
    'bg-terracotta text-paper',
    'bg-butter text-ink',
    'bg-paper text-ink',
  ];

  return (
    <div className="min-h-screen bg-paper text-ink relative font-sans selection:bg-mustard selection:text-ink">
      <PlayfulBackground />

      {/* Compact Sticky Navigation */}
      <nav className="sticky top-0 z-40 bg-paper/95 backdrop-blur-md border-b border-ink/10">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-2.5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sand/80 hover:bg-ink hover:text-paper font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span>
              <span className="hidden min-[400px]:inline">All </span>Projects
            </span>
          </Link>

          <div className="flex items-center gap-2">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-ink text-paper hover:bg-terracotta transition-colors"
                title="View Source on GitHub"
                aria-label="View Source on GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-mustard hover:bg-mustard-rich text-ink text-[11px] font-mono font-bold uppercase tracking-wider transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Tight, Multi-Color Mobile-First Case Study Container */}
      <main className="relative z-10 max-w-6xl mx-auto px-3.5 sm:px-8 py-4 sm:py-10 space-y-5 sm:space-y-8">
        {/* 1. Deep Charcoal Hero Banner Card with Mustard Thumbnail Frame */}
        <section className="rounded-2xl bg-ink text-paper p-4 sm:p-7 lg:p-8 relative overflow-hidden shadow-md">
          <div
            className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-terracotta/25 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-14 -left-10 w-36 h-36 rounded-full bg-mustard/15 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-4 sm:space-y-5">
            {/* Compact Breadcrumb & Role Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-mono text-stone border-b border-paper/15 pb-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <Link href="/" className="hover:text-mustard transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link
                  href="/#projects"
                  className="hover:text-mustard transition-colors"
                >
                  Projects
                </Link>
                <span>/</span>
                <span className="text-mustard font-bold">
                  {currentCategory?.name || project.categoryId}
                </span>
              </div>
              <span className="text-butter font-bold">
                {project.role} • {project.timeline}
              </span>
            </div>

            {/* Hero Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
              <div className="lg:col-span-5">
                {primaryThumb && (
                  <div
                    className={`p-2 rounded-xl bg-mustard shadow-sm ${
                      project.mobile ? 'max-w-[260px] mx-auto' : ''
                    }`}
                  >
                    <div
                      className={`relative w-full rounded-lg bg-sand overflow-hidden ${
                        project.mobile ? 'aspect-[9/16]' : 'aspect-video'
                      }`}
                    >
                      <CardImage
                        src={primaryThumb}
                        alt={project.title}
                        hoverEffect={false}
                        className={project.mobile ? 'object-contain' : ''}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 space-y-3 sm:space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-mustard text-ink font-mono text-[10px] font-bold uppercase tracking-wider">
                    {currentSubcategory?.name || project.subcategoryId}
                  </span>
                  {project.badge && (
                    <span className="px-3 py-1 rounded-full bg-terracotta text-paper font-mono text-[10px] font-bold uppercase tracking-wider">
                      {project.badge}
                    </span>
                  )}
                </div>

                <h1 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] font-bold text-paper tracking-tight leading-[1.1]">
                  {project.title}
                </h1>

                <p className="text-xs sm:text-sm lg:text-base text-paper/85 leading-relaxed">
                  {project.tagline}
                </p>

                {/* Side-by-side Mobile CTAs to save vertical scroll */}
                {(project.links.live || project.links.github) && (
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 pt-1">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2.5 sm:py-3 rounded-full bg-mustard hover:bg-mustard-rich text-ink text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2.5 sm:py-3 rounded-full bg-terracotta hover:bg-terracotta-deep text-paper text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Golden Mustard Executive Overview Band */}
        <section className="rounded-2xl bg-mustard text-ink p-4 sm:p-6 space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-terracotta-deep font-extrabold">
            <StarburstMark className="w-3.5 h-3.5 text-terracotta" />
            <span>Executive Overview</span>
          </div>
          <p className="text-xs sm:text-sm lg:text-base text-ink font-medium leading-relaxed">
            {project.overview}
          </p>
        </section>

        {/* 3. Multi-Color Tech Stack Strip (Compact & Scannable) */}
        <section className="rounded-2xl bg-ink text-paper p-4 sm:p-6 space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-mustard">
              <Cpu className="w-4 h-4 text-terracotta" />
              <span>Tech Stack</span>
            </div>
            <span className="font-mono text-[10px] text-stone">
              {project.technologies.length} tools
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={tech}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold ${
                  techChipColors[idx % techChipColors.length]
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* 4. Butter-Tinted Media Gallery Container */}
        {project.media && project.media.length > 0 && (
          <section className="rounded-2xl bg-butter/35 border border-mustard/55 p-3.5 sm:p-6">
            <ProjectMediaSlider
              media={project.media}
              projectTitle={project.title}
            />
          </section>
        )}

        {/* 5. Compact Deep Dive: Terracotta Architecture + Butter Features */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Terracotta Architecture Panel (Compact Divided List) */}
          {project.architectureHighlights &&
            project.architectureHighlights.length > 0 && (
              <section className="lg:col-span-6 rounded-2xl bg-terracotta text-paper p-4 sm:p-6 space-y-3 shadow-sm">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-paper flex items-center gap-2">
                  <Layers className="w-5 h-5 text-mustard shrink-0" />
                  <span>Architecture Highlights</span>
                </h2>
                <div className="divide-y divide-paper/20">
                  {project.architectureHighlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 py-2.5 first:pt-1 last:pb-0 text-xs sm:text-sm text-paper/95 leading-snug"
                    >
                      <span className="px-1.5 py-0.5 rounded bg-ink text-mustard font-mono text-[10px] font-bold shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

          {/* Warm Features Panel + Compact Collaborate Card */}
          <div className="lg:col-span-6 space-y-5">
            {project.keyFeatures && project.keyFeatures.length > 0 && (
              <section className="rounded-2xl bg-butter/40 border border-mustard/60 p-4 sm:p-6 space-y-3">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-ink flex items-center gap-2">
                  <Flame className="w-5 h-5 text-terracotta shrink-0" />
                  <span>Key Features &amp; Capabilities</span>
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.keyFeatures.map((feat, idx) => (
                    <li
                      key={idx}
                      className={`p-3 rounded-xl bg-paper-bright border-l-4 text-xs leading-snug text-ink flex items-start gap-2 ${
                        idx % 2 === 0
                          ? 'border-l-terracotta'
                          : 'border-l-ink'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-terracotta shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="rounded-2xl bg-mustard text-ink p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
              <div className="space-y-1">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-terracotta-deep">
                  LET&apos;S COLLABORATE
                </div>
                <h3 className="font-serif text-xl font-bold leading-snug">
                  Need a similar architecture?
                </h3>
              </div>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-ink hover:bg-terracotta text-paper text-xs font-mono font-bold uppercase tracking-wider transition-colors shrink-0"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 6. Compact 2-Col Color-Blocked Prev / Next Strip */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-1">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.id}`}
              className="flex items-center gap-2 sm:gap-3 p-3.5 sm:p-5 rounded-2xl bg-ink text-paper hover:bg-terracotta transition-colors text-left min-w-0"
            >
              <ArrowLeft className="w-4 h-4 text-mustard shrink-0" />
              <div className="min-w-0">
                <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-butter font-bold">
                  Prev
                </div>
                <div className="font-serif text-xs sm:text-base font-bold truncate">
                  {prevProject.title}
                </div>
              </div>
            </Link>
          ) : (
            <div className="rounded-2xl bg-sand/50 p-3.5 sm:p-5 flex items-center text-[10px] font-mono uppercase text-ink/45">
              First Project
            </div>
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.id}`}
              className="flex items-center justify-end gap-2 sm:gap-3 p-3.5 sm:p-5 rounded-2xl bg-terracotta text-paper hover:bg-ink transition-colors text-right min-w-0"
            >
              <div className="min-w-0">
                <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-butter font-bold">
                  Next
                </div>
                <div className="font-serif text-xs sm:text-base font-bold truncate">
                  {nextProject.title}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-mustard shrink-0" />
            </Link>
          ) : (
            <div className="rounded-2xl bg-sand/50 p-3.5 sm:p-5 flex items-center justify-end text-[10px] font-mono uppercase text-ink/45">
              Latest Project
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
