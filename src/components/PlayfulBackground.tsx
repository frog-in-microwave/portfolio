'use client';

import React from 'react';

/**
 * PlayfulBackground Component
 *
 * Tactile uncoated newsprint paper canvas (#FAF1E0) with subtle warm stipple
 * grain and faint studio registration warmth—replacing dark neon gradients.
 */
export const PlayfulBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-newsprint-grain"
      aria-hidden="true"
    >
      {/* Subtle warm paper tint shifts at edges */}
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-mustard/10 blur-[110px]" />
      <div className="absolute -bottom-40 -left-40 w-[520px] h-[520px] rounded-full bg-terracotta/8 blur-[120px]" />
    </div>
  );
};
