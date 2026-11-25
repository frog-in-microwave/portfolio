'use client';

import React, { useState } from 'react';
import {
  Mail,
  Send,
  Copy,
  Check,
  Clock,
  Phone,
  ShieldCheck,
  MapPin,
  ExternalLink,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import {
  BrushSwipe,
  DotMatrix,
  EditorialHeading,
  SparkDoodle,
} from './StudioMotifs';

/**
 * ContactSection Component
 *
 * 1. Golden Mustard Closing CTA Banner (ref2 yellow pre-footer band).
 * 2. High-Contrast Deep Charcoal Direct Channels Card + Lifted Cream Form Split.
 */
export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Full-Stack / AI Opportunity',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(portfolioData.profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error ||
            'Failed to dispatch email. Please try again or reach out directly.'
        );
      }

      setSubmitted(true);

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#E9AD23', '#DD411F', '#141312', '#F2CE85', '#FAF1E0'],
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while sending your message.';
      setErrorMessage(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact">
      {/* =================================================================
          1. GOLDEN MUSTARD PRE-FOOTER HOOK BANNER (ref2 yellow band)
          ================================================================= */}
      <div className="bg-mustard text-ink py-12 sm:py-16 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <EditorialHeading
              kicker="LET'S WORK TOGETHER"
              lead="Have a project or role"
              italicWord="in mind?"
              squiggleColor="terracotta"
              surface="mustard"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-4 max-w-sm">
              <p className="text-sm text-ink/90 leading-relaxed font-medium">
                I&apos;d love to hear about your engineering team, software product, or AI workflow and explore how we can build together.
              </p>
              <a
                href="#contact-form"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-ink hover:bg-terracotta text-paper font-mono text-xs font-bold uppercase tracking-[0.1em] transition-colors"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="hidden sm:flex flex-col items-end gap-3 shrink-0">
              <SparkDoodle className="w-12 h-12 text-terracotta" />
              <BrushSwipe color="#141312" className="w-24 h-4 rotate-2" />
              <DotMatrix className="opacity-70" />
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================
          2. HIGH-CONTRAST DIRECT CHANNELS (CHARCOAL) & COLOR-ACCENTED FORM
          ================================================================= */}
      <div id="contact-form" className="bg-paper text-ink py-14 sm:py-24 relative overflow-x-clip">
        <div
          className="absolute -bottom-16 -right-16 w-52 h-52 rounded-full bg-mustard/20 pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-6xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start relative z-10">
          {/* Left: High-Contrast Deep Charcoal Contact Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-ink text-paper p-5 sm:p-7 space-y-5 shadow-md">
              <div className="space-y-1.5">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-mustard">
                  DIRECT CHANNELS
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-paper">
                  Reach out directly
                </h3>
                <p className="text-xs text-stone leading-relaxed">
                  Tap to copy email, call directly, or connect via GitHub and LinkedIn.
                </p>
              </div>

              <div className="space-y-3">
                {/* Email Row */}
                <div className="rounded-xl bg-white/[0.06] border border-paper/10 p-3.5 flex items-center justify-between gap-2.5">
                  <a
                    href={`mailto:${portfolioData.profile.email}`}
                    className="flex items-center gap-3 min-w-0 flex-1 group"
                    title="Open mail client"
                  >
                    <div className="p-2 rounded-lg bg-mustard text-ink shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase text-stone font-bold">
                        Email
                      </div>
                      <div className="text-xs sm:text-sm font-mono text-paper group-hover:text-mustard truncate font-bold transition-colors">
                        {portfolioData.profile.email}
                      </div>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy email to clipboard"
                    aria-label="Copy email address"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-mustard hover:bg-mustard-rich text-ink text-[11px] font-bold font-mono transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Row */}
                <a
                  href={`tel:${portfolioData.profile.phone}`}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.06] border border-paper/10 hover:border-terracotta/60 transition-colors group"
                  title="Call Yousef directly"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-terracotta text-paper shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase text-stone font-bold">
                        Phone / WhatsApp
                      </div>
                      <div className="text-xs sm:text-sm font-mono text-paper group-hover:text-butter font-bold transition-colors">
                        {portfolioData.profile.phone}
                      </div>
                    </div>
                  </div>
                  <span className="hidden min-[360px]:inline-block text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-paper/10 text-butter shrink-0">
                    Call
                  </span>
                </a>

                {/* Location Row */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.06] border border-paper/10">
                  <div className="p-2 rounded-lg bg-butter text-ink shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase text-stone font-bold">
                      Location
                    </div>
                    <div className="text-xs font-mono font-semibold text-paper">
                      {portfolioData.profile.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Strip */}
              <div className="pt-2 border-t border-paper/15 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-paper/85">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-mustard" />
                  <span>Responds &lt; 24h</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-terracotta" />
                  <span>Open to Remote</span>
                </span>
              </div>
            </div>

            {/* Vivid Social Pills */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={portfolioData.profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-mustard hover:bg-mustard-rich text-ink font-mono font-bold text-xs uppercase tracking-wider transition-colors shadow-xs"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>

              <a
                href={portfolioData.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-terracotta hover:bg-terracotta-deep text-paper font-mono font-bold text-xs uppercase tracking-wider transition-colors shadow-xs"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            </div>
          </div>

          {/* Right: Warm Butter-Tinted Inquiry Form with Terracotta Top Ribbon */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-butter/28 border border-mustard/55 overflow-hidden shadow-sm">
              <div className="px-5 sm:px-8 py-4 bg-terracotta text-paper flex items-center justify-between gap-3">
                <span className="font-serif text-xl sm:text-2xl font-bold">
                  Send a message
                </span>
                <span className="px-3 py-1 rounded-full bg-mustard text-ink text-[10px] font-mono font-bold uppercase tracking-wider shrink-0">
                  Direct Inbox
                </span>
              </div>

              <div className="p-5 sm:p-8">
              {submitted ? (
                <div className="text-center py-10 sm:py-14 space-y-5">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-mustard text-ink mx-auto">
                    <Check className="w-7 h-7 stroke-[2.5]" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
                      Message Dispatched!
                    </h3>
                    <p className="text-ink-soft text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-ink">{formData.name}</strong>. Yousef will review your note and reply to{' '}
                      <span className="font-mono font-bold text-terracotta break-all">
                        {formData.email}
                      </span>{' '}
                      shortly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        topic: 'Full-Stack / AI Opportunity',
                        message: '',
                      });
                    }}
                    className="px-6 py-3 rounded-full bg-ink hover:bg-terracotta text-paper text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="text-[11px] font-mono uppercase tracking-wider text-ink font-bold block"
                      >
                        Your Name <span className="text-terracotta">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Sarah Connor"
                        className="w-full px-4 py-3 rounded-xl border border-ink/15 bg-paper text-base sm:text-sm text-ink placeholder:text-stone focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/15 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="text-[11px] font-mono uppercase tracking-wider text-ink font-bold block"
                      >
                        Email Address <span className="text-terracotta">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="sarah@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-ink/15 bg-paper text-base sm:text-sm text-ink placeholder:text-stone focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/15 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-topic"
                      className="text-[11px] font-mono uppercase tracking-wider text-ink font-bold block"
                    >
                      Inquiry Topic
                    </label>
                    <div className="relative">
                      <select
                        id="contact-topic"
                        value={formData.topic}
                        onChange={(e) =>
                          setFormData({ ...formData, topic: e.target.value })
                        }
                        className="w-full appearance-none px-4 py-3 pr-10 rounded-xl border border-ink/15 bg-paper text-base sm:text-sm text-ink focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/15 transition-all cursor-pointer"
                      >
                        <option value="Full-Stack / AI Opportunity">
                          Full-Stack / AI Engineering Role
                        </option>
                        <option value="Internship / Role">
                          Internship or Project Collaboration
                        </option>
                        <option value="Freelance Web/Mobile">
                          Freelance Web / Mobile Project
                        </option>
                        <option value="Other">
                          General Networking &amp; Discussion
                        </option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-ink">
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-[11px] font-mono uppercase tracking-wider text-ink font-bold block"
                    >
                      Message <span className="text-terracotta">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Hi Yousef, we reviewed your projects and cloud experience and would love to connect..."
                      className="w-full px-4 py-3 rounded-xl border border-ink/15 bg-paper text-base sm:text-sm text-ink placeholder:text-stone focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/15 transition-all resize-none leading-relaxed"
                    />
                  </div>

                  {errorMessage && (
                    <div className="p-3.5 rounded-xl border border-terracotta/40 bg-terracotta/10 text-ink text-xs font-mono space-y-1">
                      <div className="font-bold text-terracotta">
                        Failed to send message:
                      </div>
                      <p className="font-sans text-ink-soft">{errorMessage}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-ink hover:bg-terracotta text-paper font-mono font-bold text-xs sm:text-sm uppercase tracking-[0.1em] transition-colors disabled:opacity-50 cursor-pointer shadow-sm"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-paper border-t-transparent rounded-full animate-spin" />
                        <span>Sending Message...</span>
                      </span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
