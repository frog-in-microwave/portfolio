'use client';

import React from 'react';
import {
  BrushSwipe,
  CircularStamp,
  DotMatrix,
  EditorialHeading,
  StarburstMark,
} from './StudioMotifs';

const VERIFIED_HIGHLIGHTS = [
  {
    eyebrow: 'CODEBRAVE • FULL-STACK & CLOUD',
    summary:
      'Engineered core modules for a role-based student and training management portal serving students, teachers, and trainers across Lebanon.',
    metric: 'GCP Cloud Run • Cloud Build • Terraform IaC • PostgreSQL & Prisma',
    cardClass: 'bg-ink text-paper',
    eyebrowClass: 'text-mustard',
    metricClass: 'text-butter/90',
    dividerClass: 'border-paper/15',
    starClass: 'text-terracotta',
  },
  {
    eyebrow: 'LEBNET TECH FELLOWS • AI SYSTEMS',
    summary:
      'Built and trained a custom 5-stage PyTorch Convolutional Neural Network on 10,900+ images across 6 tomato leaf classes, deployed with FastAPI.',
    metric: '95.1% Validation Accuracy • Sub-200ms Inference',
    cardClass: 'bg-mustard text-ink',
    eyebrowClass: 'text-terracotta-deep',
    metricClass: 'text-ink/80',
    dividerClass: 'border-ink/15',
    starClass: 'text-ink',
  },
  {
    eyebrow: 'THE AGILE LABS & E-COMMERCE',
    summary:
      'Shipped cross-platform React Native and MERN applications using strict MVC architecture, Redux Toolkit caching, JWT auth, and Stripe Checkout.',
    metric: 'MERN Stack • React Native • Stripe Sessions',
    cardClass: 'bg-paper text-ink',
    eyebrowClass: 'text-terracotta',
    metricClass: 'text-ink-soft',
    dividerClass: 'border-ink/12',
    starClass: 'text-mustard',
  },
];

/**
 * HighlightsBand Component - Multi-Color Studio Proof Band (ref2)
 *
 * Uses the same footprint and typography scale while bringing together all four
 * palette tones (terracotta canvas, charcoal, mustard, and cream paper).
 */
export const HighlightsBand: React.FC = () => {
  return (
    <section
      aria-label="Engineering Highlights"
      className="bg-terracotta text-paper py-14 sm:py-20 relative overflow-hidden"
    >
      {/* Subtle 0-space background geometric contrast */}
      <div
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-mustard/25 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-14 -left-10 w-36 h-36 rounded-full bg-ink/15 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          {/* Left Anchor */}
          <div className="lg:col-span-3 flex items-center lg:items-start lg:flex-col justify-between gap-4 sm:gap-6">
            <EditorialHeading
              kicker="PROVEN EXECUTION"
              lead="Built for"
              italicWord="production"
              squiggleColor="mustard"
              surface="terracotta"
              size="md"
            />
            <div className="flex items-center gap-4 shrink-0">
              <span
                className="font-serif text-5xl sm:text-6xl leading-none font-bold text-ink/35 select-none"
                aria-hidden="true"
              >
                “
              </span>
              <div className="hidden lg:flex flex-col gap-2">
                <BrushSwipe color="#141312" className="w-20 h-3.5 opacity-80" />
                <DotMatrix dotColor="bg-mustard/80" className="scale-75 origin-left" />
              </div>
            </div>
          </div>

          {/* Right 3 Multi-Color Cards in the Same 3-Col Footprint */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {VERIFIED_HIGHLIGHTS.map((item) => (
              <div
                key={item.eyebrow}
                className={`rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-sm ${item.cardClass}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm leading-relaxed font-medium">
                    {item.summary}
                  </p>
                  <StarburstMark className={`w-4 h-4 shrink-0 mt-0.5 ${item.starClass}`} />
                </div>

                <div className={`space-y-1 pt-3 border-t ${item.dividerClass}`}>
                  <div
                    className={`font-mono text-[10px] font-bold uppercase tracking-[0.12em] ${item.eyebrowClass}`}
                  >
                    {item.eyebrow}
                  </div>
                  <div className={`font-mono text-[11px] leading-snug ${item.metricClass}`}>
                    {item.metric}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom-Right Stamp Seal in Vibrant Mustard + Ink */}
        <div className="hidden sm:flex justify-end pt-6">
          <CircularStamp
            label="VERIFIED • PRODUCTION • SYSTEMS • "
            variant="mustard"
            className="w-20 h-20"
          />
        </div>
      </div>
    </section>
  );
};
