'use client';

import React, { useId } from 'react';
import { Globe } from 'lucide-react';

interface SquiggleUnderlineProps {
  color?: 'terracotta' | 'mustard' | 'paper' | 'ink';
  className?: string;
}

const squiggleColors: Record<NonNullable<SquiggleUnderlineProps['color']>, string> = {
  terracotta: '#DD411F',
  mustard: '#E9AD23',
  paper: '#FAF1E0',
  ink: '#141312',
};

/**
 * Hand-drawn squiggle underline beneath italicized editorial keywords.
 */
export const SquiggleUnderline: React.FC<SquiggleUnderlineProps> = ({
  color = 'terracotta',
  className = '',
}) => {
  const stroke = squiggleColors[color];
  return (
    <svg
      viewBox="0 0 180 16"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`w-full h-3 pointer-events-none select-none ${className}`}
    >
      <path
        d="M3 10.5C24 4.5 42 13 64 7.5C86 2 106 13 129 7.5C148 3 164 10 177 6.5"
        stroke={stroke}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Hand-cut studio starburst / sun-spark emblem.
 */
export const StarburstMark: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5 text-terracotta',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M16 1.5L18.4 10.6L26.2 5.2L21.3 13.3L30.5 15.8L21.4 18.4L26.6 26.2L18.5 21.3L16 30.5L13.5 21.3L5.4 26.2L10.6 18.4L1.5 15.8L10.7 13.3L5.8 5.2L13.6 10.6L16 1.5Z" />
  </svg>
);

/**
 * Hand-drawn terracotta eye doodle (ref2 hero upper-right motif).
 */
export const EyeDoodle: React.FC<{ className?: string }> = ({
  className = 'w-20 h-16 text-terracotta',
}) => (
  <svg
    viewBox="0 0 120 88"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M14 48C28 24 92 24 106 48C92 72 28 72 14 48Z"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="60" cy="48" r="16" fill="currentColor" />
    <circle cx="60" cy="48" r="5" fill="#FAF1E0" />
    <path d="M60 8L60 19" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <path d="M36 14L42 23" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <path d="M84 14L78 23" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <path d="M18 27L26 33" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <path d="M102 27L94 33" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/**
 * Minimal sketchbook crown doodle (ref2 About section motif).
 */
export const CrownDoodle: React.FC<{ className?: string }> = ({
  className = 'w-11 h-9 text-ink',
}) => (
  <svg
    viewBox="0 0 64 48"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M8 38L12 14L26 26L34 10L44 26L56 16L52 38H8Z"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Expressive dry-brush ink stroke accent (ref2 hero & banners).
 */
export const BrushSwipe: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = 'w-32 h-6', color = '#141312' }) => (
  <svg
    viewBox="0 0 180 28"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M6 17C46 9 112 7 172 13C144 19 88 22 14 23C6 23 3 19 6 17Z"
      fill={color}
      opacity="0.9"
    />
  </svg>
);

/**
 * Subtle 4x4 geometric dot-matrix cluster.
 */
export const DotMatrix: React.FC<{
  className?: string;
  dotColor?: string;
}> = ({ className = '', dotColor = 'bg-ink/75' }) => (
  <div
    className={`grid grid-cols-4 gap-2 w-fit pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    {Array.from({ length: 16 }).map((_, idx) => (
      <span key={idx} className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
    ))}
  </div>
);

/**
 * Circular rotating studio stamp seal with central globe mark.
 */
export const CircularStamp: React.FC<{
  label?: string;
  variant?: 'mustard' | 'terracotta' | 'dark';
  className?: string;
}> = ({
  label = 'BASED IN LEBANON • WORKING WORLDWIDE • ',
  variant = 'mustard',
  className = '',
}) => {
  const pathId = useId();
  const palette = {
    mustard: 'bg-mustard text-ink',
    terracotta: 'bg-terracotta-deep text-paper',
    dark: 'bg-ink text-paper',
  }[variant];

  return (
    <div
      className={`relative w-24 h-24 rounded-full flex items-center justify-center select-none shadow-sm ${palette} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
        <defs>
          <path
            id={pathId}
            d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="8.3"
          fontWeight="800"
          letterSpacing="1.6"
          className="font-mono uppercase"
        >
          <textPath href={`#${pathId}`}>{label}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Globe className="w-5 h-5 stroke-[1.75]" />
      </div>
    </div>
  );
};

/**
 * Playful hand-drawn burst / spark doodle (ref2 footer banner accent).
 */
export const SparkDoodle: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14 text-terracotta',
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M40 8L46 28L66 18L52 36L72 44L51 49L62 68L42 56L34 74L32 53L12 58L26 42L10 28L31 31L26 11L40 26V8Z"
      fill="currentColor"
    />
    <circle cx="64" cy="14" r="3.5" fill="#141312" />
    <circle cx="14" cy="64" r="2.5" fill="#141312" />
  </svg>
);

/**
 * Editorial Section Heading with terracotta micro-kicker, editorial serif
 * title, italicized keyword, and hand-drawn squiggle underline.
 */
interface EditorialHeadingProps {
  kicker: string;
  lead: string;
  italicWord: string;
  tail?: string;
  squiggleColor?: 'terracotta' | 'mustard' | 'paper' | 'ink';
  surface?: 'light' | 'dark' | 'terracotta' | 'mustard';
  size?: 'md' | 'lg';
}

export const EditorialHeading: React.FC<EditorialHeadingProps> = ({
  kicker,
  lead,
  italicWord,
  tail = '',
  squiggleColor = 'terracotta',
  surface = 'light',
  size = 'lg',
}) => {
  const kickerClass = {
    light: 'text-terracotta',
    dark: 'text-mustard',
    terracotta: 'text-butter',
    mustard: 'text-ink/80',
  }[surface];

  const headingClass = {
    light: 'text-ink',
    dark: 'text-paper',
    terracotta: 'text-paper',
    mustard: 'text-ink',
  }[surface];

  const sizeClass =
    size === 'md'
      ? 'text-3xl sm:text-4xl'
      : 'text-3xl sm:text-4xl md:text-[2.85rem]';

  return (
    <div className="space-y-2.5">
      <div
        className={`font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${kickerClass}`}
      >
        {kicker}
      </div>
      <h2
        className={`font-serif font-bold tracking-tight leading-[1.08] ${sizeClass} ${headingClass}`}
      >
        {lead}{' '}
        <span className="relative inline-block italic font-semibold">
          <span>{italicWord}</span>
          <SquiggleUnderline
            color={squiggleColor}
            className="absolute -bottom-1.5 left-0 w-full"
          />
        </span>
        {tail ? ` ${tail}` : ''}
      </h2>
    </div>
  );
};
