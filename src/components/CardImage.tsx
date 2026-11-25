'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Loader2, Image as ImageIcon, ImageOff } from 'lucide-react';

interface CardImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  hoverEffect?: boolean;
}

export const CardImage: React.FC<CardImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  hoverEffect = true,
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
    <div className={`absolute inset-0 w-full h-full overflow-hidden bg-sand ${containerClassName}`}>
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-sand">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-paper-bright/40 to-transparent animate-pulse" />

          <div className="relative z-10 flex flex-col items-center gap-2.5">
            <div className="relative flex items-center justify-center">
              <div className="w-9 h-9 rounded-full border-2 border-ink/15 border-t-terracotta animate-spin" />
              <ImageIcon className="w-4 h-4 text-ink/60 absolute" />
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-paper/90 border border-ink/10 shadow-xs">
              <Loader2 className="w-3 h-3 text-terracotta animate-spin" />
              <span className="text-[10px] font-mono font-bold text-ink uppercase tracking-wider">
                Loading...
              </span>
            </div>
          </div>
        </div>
      )}

      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-sand text-ink/60 p-4 text-center">
          <ImageOff className="w-6 h-6 mb-1.5 opacity-60" />
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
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
          className={`w-full h-full object-cover transition-all duration-500 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
          } ${hoverEffect ? 'group-hover:scale-105' : ''} ${className}`}
        />
      )}
    </div>
  );
};
