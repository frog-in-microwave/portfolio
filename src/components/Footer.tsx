'use client';

import React from 'react';
import { ArrowUp, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import { CircularStamp, StarburstMark } from './StudioMotifs';

/**
 * Footer Component - Open Deep Charcoal Footer (ref2)
 */
export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ];

  const capabilities = [
    'Full-Stack Web Engineering',
    'React Native Mobile Apps',
    'AWS & GCP Cloud Pipelines',
    'Applied PyTorch & FastAPI',
  ];

  return (
    <footer className="bg-ink text-paper pt-14 sm:pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-10 sm:space-y-12">
        {/* 4-Column Open Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          {/* Col 1: Brand + Bio + Socials */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-paper">
                {portfolioData.profile.name}
              </span>
              <StarburstMark className="w-5 h-5 text-terracotta shrink-0" />
            </div>
            <p className="text-xs sm:text-sm text-stone max-w-xs leading-relaxed">
              {portfolioData.profile.bio}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={portfolioData.profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-full bg-white/5 hover:bg-mustard hover:text-ink text-paper transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-full bg-white/5 hover:bg-mustard hover:text-ink text-paper transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-mustard hover:text-ink text-xs font-mono font-bold uppercase tracking-wider text-paper transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-mustard">
              Navigation
            </div>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs font-mono text-paper/80 hover:text-mustard transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Disciplines */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-mustard">
              Disciplines
            </div>
            <ul className="space-y-2 text-xs font-mono text-paper/80">
              {capabilities.map((cap) => (
                <li key={cap}>{cap}</li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact + Studio Stamp + Top Button */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-mustard">
                Contact
              </div>
              <div className="space-y-2 text-xs font-mono text-paper/85">
                <a
                  href={`mailto:${portfolioData.profile.email}`}
                  className="flex items-center gap-2 hover:text-mustard transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-terracotta shrink-0" />
                  <span>{portfolioData.profile.email}</span>
                </a>
                <a
                  href={`tel:${portfolioData.profile.phone}`}
                  className="flex items-center gap-2 hover:text-mustard transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-terracotta shrink-0" />
                  <span>{portfolioData.profile.phone}</span>
                </a>
                <div className="flex items-center gap-2 text-stone">
                  <MapPin className="w-3.5 h-3.5 text-mustard shrink-0" />
                  <span>{portfolioData.profile.location}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mustard hover:bg-mustard-rich text-ink text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>

              <CircularStamp
                label="BUILD • SHIP • SCALE • REPEAT • "
                variant="dark"
                className="w-16 h-16 border border-paper/20 shrink-0"
              />
            </div>
          </div>
        </div>

        {/* Bottom Hairline Colophon */}
        <div className="pt-6 border-t border-paper/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-stone text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {portfolioData.profile.name}. All rights reserved.
          </p>
          <p>Full-Stack Web Engineering • Cloud Architecture • Applied AI</p>
        </div>
      </div>
    </footer>
  );
};
