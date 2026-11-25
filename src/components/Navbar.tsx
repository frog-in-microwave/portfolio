'use client';

import React, { useState, useEffect } from 'react';
import {
  FileText,
  Menu,
  X,
  ArrowRight,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Cpu,
  Mail,
  User,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { StarburstMark } from './StudioMotifs';

/**
 * Navbar Component - Open Cream Studio Header (ref2)
 */
export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  const navLinks = [
    { name: 'About', href: '#about', icon: User },
    { name: 'Skills', href: '#skills', icon: Cpu },
    { name: 'Projects', href: '#projects', icon: FolderGit2 },
    { name: 'Experience', href: '#experience', icon: Briefcase },
    { name: 'Education', href: '#education', icon: GraduationCap },
    { name: 'Contact', href: '#contact', icon: Mail },
  ];

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const sections = ['about', 'skills', 'projects', 'experience', 'education', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 160) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-paper/92 backdrop-blur-md border-b border-ink/10 shadow-xs'
            : 'bg-paper/80 backdrop-blur-xs border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-4">
          {/* Brand Wordmark + Terracotta Starburst */}
          <a
            href="#"
            className="inline-flex items-center gap-1.5 sm:gap-2 group focus:outline-none min-w-0"
          >
            <span className="font-display text-lg min-[360px]:text-xl sm:text-2xl tracking-wide uppercase text-ink group-hover:text-terracotta transition-colors truncate">
              YOUSEF ABDALLAH
            </span>
            <StarburstMark className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-terracotta group-hover:rotate-45 transition-transform duration-300 shrink-0" />
          </a>

          {/* Center Clean Horizontal Nav Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] border-b-2 transition-colors ${
                    isActive
                      ? 'text-ink border-terracotta'
                      : 'text-ink/60 border-transparent hover:text-ink'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Pill */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <a
              href={portfolioData.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-mustard hover:bg-mustard-rich text-ink text-[11px] font-mono font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer shadow-xs"
            >
              <span>Resume (CV)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="p-2.5 rounded-full bg-ink text-paper hover:bg-terracotta transition-colors"
              aria-label="Open navigation drawer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Drawer */}
      <div
        className={`fixed inset-0 bg-ink/65 backdrop-blur-xs z-50 lg:hidden transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`fixed top-0 right-0 bottom-0 w-[300px] max-w-[85vw] bg-paper border-l border-ink/15 z-50 lg:hidden flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-out ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile Navigation Drawer"
      >
        <div className="p-5 border-b border-ink/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display text-lg uppercase tracking-wide text-ink">
              YOUSEF ABDALLAH
            </span>
            <StarburstMark className="w-4 h-4 text-terracotta" />
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="p-2 rounded-full bg-sand/70 hover:bg-ink hover:text-paper text-ink transition-colors"
            aria-label="Close drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            const Icon = link.icon;

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'bg-mustard text-ink'
                    : 'text-ink-soft hover:bg-sand/60 hover:text-ink'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-terracotta" />
                  <span>{link.name}</span>
                </div>
                <ArrowRight className="w-4 h-4 opacity-60" />
              </a>
            );
          })}
        </div>

        <div className="p-5 border-t border-ink/10 bg-paper-bright">
          <a
            href={portfolioData.profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-full bg-mustard hover:bg-mustard-rich text-xs font-mono font-bold uppercase tracking-wider text-ink transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Download Resume PDF</span>
          </a>
        </div>
      </aside>
    </>
  );
};
