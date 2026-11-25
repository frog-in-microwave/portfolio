'use client';

import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  FileText,
  Layers,
  Code2,
  Cloud,
  GitBranch,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import {
  BrushSwipe,
  CircularStamp,
  CrownDoodle,
  DotMatrix,
  EyeDoodle,
  SparkDoodle,
  SquiggleUnderline,
} from './StudioMotifs';

const HERO_PHRASES = [
  'Next.js Web Applications',
  'React Native Mobile Apps',
  'GCP & AWS Infrastructure',
  'PostgreSQL & MongoDB APIs',
];

const STAT_STYLES = [
  {
    icon: Layers,
    bg: 'bg-mustard text-ink',
    iconBg: 'bg-ink text-mustard',
    subText: 'text-ink/80',
    numColor: 'text-ink/50',
  },
  {
    icon: Code2,
    bg: 'bg-ink text-paper',
    iconBg: 'bg-terracotta text-paper',
    subText: 'text-stone',
    numColor: 'text-mustard',
  },
  {
    icon: Cloud,
    bg: 'bg-terracotta text-paper',
    iconBg: 'bg-paper text-terracotta',
    subText: 'text-butter',
    numColor: 'text-paper/70',
  },
  {
    icon: GitBranch,
    bg: 'bg-butter text-ink',
    iconBg: 'bg-ink text-paper',
    subText: 'text-ink/80',
    numColor: 'text-ink/50',
  },
];

/**
 * Hero Component - Vibrant Warm Analog Studio Hero + Color-Blocked Bento About (ref2)
 */
export const Hero: React.FC = () => {
  const [typingIndex, setTypingIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = HERO_PHRASES[typingIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText.length < currentPhrase.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentPhrase.substring(0, displayedText.length + 1));
      }, 65);
    } else if (!isDeleting && displayedText.length === currentPhrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentPhrase.substring(0, displayedText.length - 1));
      }, 35);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setTypingIndex((prev) => (prev + 1) % HERO_PHRASES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, typingIndex]);

  return (
    <section id="about" className="bg-paper text-ink overflow-x-clip relative">
      {/* Soft zero-space background color accents */}
      <div
        className="absolute top-12 -left-24 w-64 h-64 rounded-full bg-mustard/20 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-16 -right-20 w-56 h-56 rounded-full bg-terracotta/12 pointer-events-none"
        aria-hidden="true"
      />

      {/* =================================================================
          1. VIBRANT LAYERED SPLIT HERO (ref2 composition with portrait cutout)
          ================================================================= */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-6 pb-12 sm:pt-12 sm:pb-20 relative z-10">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[370px] sm:min-h-[430px] lg:min-h-0">
          {/* LEFT: Foreground Typography & Typewriter (z-20 so typewriter types over mobile portrait) */}
          <div className="lg:col-span-6 relative z-20 space-y-5 sm:space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-terracotta text-paper font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] shadow-xs">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-butter opacity-80" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-butter" />
                </span>
                <span>{portfolioData.profile.role}</span>
              </div>
            </div>

            {/* Stacked Monumental Name + Floating Circular Seal */}
            <div>
              <div className="relative inline-block max-w-full">
                <h1 className="font-display uppercase text-ink leading-[0.88] tracking-[-0.01em] text-[clamp(2.5rem,11.5vw,6.25rem)] select-none break-words">
                  <span className="block">YOUSEF</span>
                  <span className="block">ABDALLAH</span>
                </h1>
                <BrushSwipe
                  color="#DD411F"
                  className="w-40 sm:w-64 h-4 mt-1.5 opacity-95"
                />
                <div className="hidden lg:block absolute -right-14 bottom-2">
                  <CircularStamp
                    label="CODE • CLOUD • AI • SYSTEMS • "
                    variant="mustard"
                    className="w-20 h-20 shadow-sm"
                  />
                </div>
              </div>
            </div>

            {/* Typewriter Line (z-20, crisp solid warm pill that types cleanly over z-0 portrait on mobile) */}
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 px-4 py-2 min-h-[38px] rounded-xl bg-butter/95 border border-mustard shadow-xs font-mono text-xs sm:text-sm text-ink">
                <span className="text-terracotta font-extrabold">&gt; I build</span>
                <span className="font-bold text-ink">{displayedText}</span>
                <span
                  className="w-2 h-4 bg-terracotta inline-block animate-pulse"
                  aria-hidden="true"
                />
              </div>
            </div>

            <p className="text-sm sm:text-base text-ink-soft leading-relaxed max-w-md bg-paper/85 lg:bg-transparent backdrop-blur-[2px] lg:backdrop-blur-none rounded-xl p-2.5 -mx-2.5 lg:p-0 lg:mx-0">
              {portfolioData.profile.bio}
            </p>

            {/* Primary Mustard Pill CTA + Accent Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-mustard hover:bg-mustard-rich text-ink font-mono text-xs font-bold uppercase tracking-[0.1em] transition-all hover:translate-y-[-1px] cursor-pointer shadow-sm"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#experience"
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full bg-ink hover:bg-terracotta text-paper font-mono text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer"
              >
                <span>Experience</span>
              </a>

              <a
                href={portfolioData.profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-sand hover:bg-butter text-ink font-mono text-xs font-bold uppercase tracking-[0.08em] transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-terracotta" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* RIGHT: Cutout Portrait Stage (low z-0 so mobile typewriter types over it) */}
          <div className="lg:col-span-6 pointer-events-none select-none z-0 absolute top-8 -right-2 w-[180px] min-[380px]:w-[205px] sm:top-4 sm:w-[265px] md:w-[300px] lg:static lg:w-auto lg:relative lg:z-0 flex items-end justify-center lg:min-h-[450px]">
            {/* Terracotta Geometric Circle Accent behind portrait */}
            <div
              className="hidden sm:block absolute top-8 left-4 lg:left-10 w-24 h-24 lg:w-36 lg:h-36 rounded-full bg-terracotta opacity-90"
              aria-hidden="true"
            />

            {/* Hand-drawn Terracotta Eye Doodle top-right */}
            <div className="hidden sm:block absolute top-0 right-0 lg:top-2 lg:right-4 z-20 pointer-events-none">
              <EyeDoodle className="w-16 h-12 lg:w-24 lg:h-16 text-terracotta" />
            </div>

            {/* Tilted Golden Mustard Paint Swatch Backdrop (ref2 hero swatch) */}
            <div
              className="absolute bottom-4 w-[155px] h-[185px] min-[380px]:w-[178px] min-[380px]:h-[215px] sm:w-[235px] sm:h-[270px] lg:w-[310px] lg:h-[360px] rounded-3xl bg-mustard rotate-[-5deg] shadow-sm"
              aria-hidden="true"
            />

            {/* Cropped Transparent Portrait Cutout */}
            <img
              src="/layout/my-image-cutout.webp"
              alt="Yousef Abdallah"
              className="relative z-10 w-full max-w-[180px] min-[380px]:max-w-[205px] sm:max-w-[265px] md:max-w-[300px] lg:max-w-[335px] xl:max-w-[365px] h-auto object-contain [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
            />

            {/* Bottom-Left Spark + Bottom-Right Brush & Dots */}
            <div className="hidden lg:block absolute bottom-3 left-6 z-20 pointer-events-none">
              <SparkDoodle className="w-12 h-12 text-terracotta" />
            </div>

            <div className="hidden sm:flex absolute bottom-2 right-1 lg:bottom-3 lg:right-6 z-20 flex-col items-end gap-2.5 pointer-events-none">
              <BrushSwipe color="#141312" className="w-24 lg:w-36 h-4 lg:h-5 -rotate-3" />
              <DotMatrix />
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================
          2. COLOR-BLOCKED BENTO "ABOUT ME" SPLIT (ref2 Section 2)
          ================================================================= */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pb-16 sm:pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          {/* Left: Crown Doodle + Vivid 4-Color Risograph Bento Grid */}
          <div className="lg:col-span-5 relative">
            <CrownDoodle className="w-11 h-8 text-terracotta mb-2 ml-2 -rotate-6" />

            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3.5 sm:gap-4">
              {portfolioData.profile.stats.map((stat, idx) => {
                const style = STAT_STYLES[idx % STAT_STYLES.length];
                const Icon = style.icon;
                return (
                  <div
                    key={stat.label}
                    className={`rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-xs transition-transform duration-300 hover:-translate-y-0.5 ${style.bg}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`p-2 rounded-xl ${style.iconBg}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className={`font-mono text-[10px] font-bold ${style.numColor}`}>
                        0{idx + 1}
                      </span>
                    </div>
                    <div>
                      <div className="font-serif text-xl sm:text-2xl font-bold leading-tight">
                        {stat.value}
                      </div>
                      <div
                        className={`font-mono text-[10px] uppercase tracking-wider mt-1 leading-snug font-semibold ${style.subText}`}
                      >
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Warm Framed Story Card + Color Pills + Signature + Stamp */}
          <div className="lg:col-span-7 rounded-2xl bg-paper-bright border border-ink/10 p-6 sm:p-8 space-y-5 relative shadow-xs overflow-hidden">
            <div
              className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-mustard/25 pointer-events-none"
              aria-hidden="true"
            />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta/12 text-terracotta font-mono text-[11px] font-bold uppercase tracking-[0.14em] relative z-10">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ABOUT ME</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-ink leading-[1.1] tracking-tight relative z-10">
              Engineering with purpose. Systems with{' '}
              <span className="relative inline-block italic font-semibold text-terracotta">
                <span>craft.</span>
                <SquiggleUnderline
                  color="terracotta"
                  className="absolute -bottom-1.5 left-0 w-full"
                />
              </span>
            </h2>

            <p className="text-sm sm:text-base text-ink-soft leading-relaxed max-w-xl relative z-10">
              I&apos;m Yousef Abdallah, a Computer Engineering student at LIU in Saida and a full-stack &amp; AI developer focused on reliable software architecture. From deploying containerized services on GCP with Terraform to shipping mobile apps and custom PyTorch models, I care about clarity from database schema to user interface.
            </p>

            {/* Quick Colorful Discipline Tags */}
            <div className="flex flex-wrap items-center gap-2 pt-1 relative z-10">
              <span className="px-3 py-1 rounded-full bg-mustard text-ink font-mono text-[11px] font-bold">
                Computer Engineering @ LIU
              </span>
              <span className="px-3 py-1 rounded-full bg-terracotta text-paper font-mono text-[11px] font-bold">
                AWS Certified
              </span>
              <span className="px-3 py-1 rounded-full bg-ink text-paper font-mono text-[11px] font-bold">
                Full-Stack &amp; AI
              </span>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 relative z-10">
              <div className="font-serif italic text-2xl sm:text-3xl font-semibold text-ink/85 select-none">
                Yousef Abdallah
              </div>
              <CircularStamp
                label="BASED IN LEBANON • WORKING WORLDWIDE • "
                variant="mustard"
                className="w-18 h-18 sm:w-24 sm:h-24 shrink-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
