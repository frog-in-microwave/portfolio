'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Smartphone,
  Monitor,
  MoveHorizontal,
  SlidersHorizontal,
  Maximize2,
  X,
} from 'lucide-react';
import { ProjectMedia } from '@/data/portfolioData';

interface ProjectMediaSliderProps {
  media: ProjectMedia[];
  projectTitle: string;
}

export const ProjectMediaSlider: React.FC<ProjectMediaSliderProps> = ({
  media,
  projectTitle,
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const scrubberTrackRef = useRef<HTMLDivElement>(null);

  const [aspectRatios, setAspectRatios] = useState<Record<number, number>>({});
  const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({});
  const [isGalleryReady, setIsGalleryReady] = useState(false);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);

  const isPointerDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollStartRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);
  const hasMovedRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const isScrubbingRef = useRef(false);

  const stopMomentum = useCallback(() => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  }, []);

  const handleScrollUpdate = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const { scrollLeft, scrollWidth, clientWidth } = slider;
    const rawMaxScroll = scrollWidth - clientWidth;

    if (rawMaxScroll <= 2) {
      setScrollProgress(100);
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }

    const progress = Math.min(100, Math.max(0, (scrollLeft / rawMaxScroll) * 100));
    setScrollProgress(progress);

    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < rawMaxScroll - 4);
  }, []);

  useEffect(() => {
    if (!isGalleryReady) return;
    const slider = sliderRef.current;
    if (!slider) return;

    handleScrollUpdate();
    slider.addEventListener('scroll', handleScrollUpdate, { passive: true });
    window.addEventListener('resize', handleScrollUpdate);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => handleScrollUpdate())
        : null;
    resizeObserver?.observe(slider);

    return () => {
      slider.removeEventListener('scroll', handleScrollUpdate);
      window.removeEventListener('resize', handleScrollUpdate);
      resizeObserver?.disconnect();
      stopMomentum();
    };
  }, [isGalleryReady, handleScrollUpdate, stopMomentum, media.length]);

  useEffect(() => {
    let isMounted = true;
    let completedCount = 0;
    const total = media.length;

    if (total === 0) {
      setIsGalleryReady(false);
      return;
    }

    media.forEach((item, idx) => {
      const img = new window.Image();
      img.src = item.url;

      const onImageSuccess = () => {
        if (!isMounted) return;
        if (img.naturalWidth && img.naturalHeight) {
          const ratio = img.naturalWidth / img.naturalHeight;
          setAspectRatios((prev) => ({ ...prev, [idx]: ratio }));
        }
        setLoadedImages((prev) => ({ ...prev, [idx]: true }));
        completedCount++;

        if (completedCount >= total) {
          setIsGalleryReady(true);
        }
      };

      const onImageFail = () => {
        if (!isMounted) return;
        completedCount++;
        if (completedCount >= total) {
          setIsGalleryReady(true);
        }
      };

      if (img.complete && img.naturalWidth > 0) {
        onImageSuccess();
      } else {
        img.onload = onImageSuccess;
        img.onerror = onImageFail;
      }
    });

    const timeoutId = setTimeout(() => {
      if (isMounted && completedCount > 0) {
        setIsGalleryReady(true);
      }
    }, 3500);

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [media]);

  useEffect(() => {
    if (isGalleryReady) {
      const raf = requestAnimationFrame(() => {
        handleScrollUpdate();
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isGalleryReady, handleScrollUpdate]);

  useEffect(() => {
    if (fullscreenIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [fullscreenIndex]);

  useEffect(() => {
    if (fullscreenIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullscreenIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setFullscreenIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev));
      } else if (e.key === 'ArrowRight') {
        setFullscreenIndex((prev) =>
          prev !== null && prev < media.length - 1 ? prev + 1 : prev
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [fullscreenIndex, media.length]);

  const handleImageLoad = (
    idx: number,
    naturalWidth: number,
    naturalHeight: number
  ) => {
    if (naturalWidth && naturalHeight) {
      const ratio = naturalWidth / naturalHeight;
      setAspectRatios((prev) => {
        if (prev[idx] === ratio) return prev;
        return { ...prev, [idx]: ratio };
      });
      setTimeout(handleScrollUpdate, 60);
    }
  };

  const slideStep = (direction: 'left' | 'right') => {
    const slider = sliderRef.current;
    if (!slider) return;
    stopMomentum();

    const step = slider.clientWidth * 0.75;
    slider.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    hasMovedRef.current = false;
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const slider = sliderRef.current;
    if (!slider) return;

    stopMomentum();
    isPointerDownRef.current = true;
    hasMovedRef.current = false;
    startXRef.current = e.clientX;
    scrollStartRef.current = slider.scrollLeft;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current) return;
    const slider = sliderRef.current;
    if (!slider) return;

    const currentX = e.clientX;
    const deltaTotal = currentX - startXRef.current;

    if (Math.abs(deltaTotal) > 6) {
      hasMovedRef.current = true;
    }

    const now = performance.now();
    const dt = now - lastTimeRef.current;
    const dx = currentX - lastXRef.current;

    if (dt > 0) {
      velocityRef.current = dx / dt;
    }
    lastXRef.current = currentX;
    lastTimeRef.current = now;

    slider.scrollLeft = scrollStartRef.current - deltaTotal;
    handleScrollUpdate();
  };

  const handlePointerUpOrCancel = () => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    setIsDragging(false);

    const slider = sliderRef.current;
    if (!slider) return;

    let v = velocityRef.current;
    if (Math.abs(v) > 0.15) {
      const friction = 0.94;
      const momentumStep = () => {
        v *= friction;
        slider.scrollLeft -= v * 16;
        handleScrollUpdate();
        if (Math.abs(v) > 0.02) {
          animFrameRef.current = requestAnimationFrame(momentumStep);
        } else {
          animFrameRef.current = null;
        }
      };
      animFrameRef.current = requestAnimationFrame(momentumStep);
    }
  };

  const handleScrubberAction = (clientX: number, instant = false) => {
    const track = scrubberTrackRef.current;
    const slider = sliderRef.current;
    if (!track || !slider) return;

    const rect = track.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const ratio = clickX / rect.width;
    const maxScroll = Math.max(0, slider.scrollWidth - slider.clientWidth);

    if (instant) {
      slider.scrollLeft = ratio * maxScroll;
      handleScrollUpdate();
    } else {
      slider.scrollTo({
        left: ratio * maxScroll,
        behavior: 'smooth',
      });
    }
  };

  const onScrubberMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    isScrubbingRef.current = true;
    handleScrubberAction(e.clientX, true);

    const onMouseMove = (moveEvent: MouseEvent) => {
      if (isScrubbingRef.current) {
        handleScrubberAction(moveEvent.clientX, true);
      }
    };

    const onMouseUp = () => {
      isScrubbingRef.current = false;
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  if (!media || media.length === 0 || !isGalleryReady) return null;

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex items-start sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          <div className="p-2 sm:p-2.5 rounded-xl bg-terracotta text-paper shrink-0">
            <ImageIcon className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-ink flex flex-wrap items-center gap-2">
              <span>Visual Gallery</span>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-ink text-mustard uppercase tracking-wider shrink-0">
                {media.length} {media.length === 1 ? 'item' : 'items'}
              </span>
            </h3>
          </div>
        </div>

        {media.length > 1 && (
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => slideStep('left')}
              disabled={!canScrollLeft}
              title="Slide Left"
              aria-label="Slide Left"
              className={`p-2 rounded-full border transition-colors cursor-pointer ${
                canScrollLeft
                  ? 'bg-ink border-ink text-paper hover:bg-terracotta hover:border-terracotta'
                  : 'bg-paper border-ink/15 text-ink/30 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => slideStep('right')}
              disabled={!canScrollRight}
              title="Slide Right"
              aria-label="Slide Right"
              className={`p-2 rounded-full border transition-colors cursor-pointer ${
                canScrollRight
                  ? 'bg-ink border-ink text-paper hover:bg-terracotta hover:border-terracotta'
                  : 'bg-paper border-ink/15 text-ink/30 cursor-not-allowed'
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="relative group/track">
        <div
          ref={sliderRef}
          onScroll={handleScrollUpdate}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrCancel}
          onPointerCancel={handlePointerUpOrCancel}
          className={`flex items-stretch gap-2.5 sm:gap-4 overflow-x-auto pb-1.5 pt-0.5 scrollbar-none select-none overscroll-x-contain ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            WebkitOverflowScrolling: 'touch',
            touchAction: 'pan-x pan-y',
          }}
        >
          {media.map((item, idx) => {
            if (!loadedImages[idx]) return null;

            const ratio = aspectRatios[idx];
            const isPortrait = ratio ? ratio < 0.95 : false;
            const slideAccents = [
              {
                cardBorder: 'border-terracotta/30',
                captionBg: 'bg-ink text-paper',
                figColor: 'text-mustard',
                badgeBg: 'bg-terracotta text-paper',
              },
              {
                cardBorder: 'border-mustard/60',
                captionBg: 'bg-terracotta text-paper',
                figColor: 'text-butter',
                badgeBg: 'bg-mustard text-ink',
              },
              {
                cardBorder: 'border-ink/20',
                captionBg: 'bg-mustard text-ink',
                figColor: 'text-terracotta-deep',
                badgeBg: 'bg-ink text-mustard',
              },
            ];
            const slideTheme = slideAccents[idx % slideAccents.length];

            return (
              <div
                key={idx}
                style={{ width: 'fit-content' }}
                className={`shrink-0 flex flex-col rounded-xl sm:rounded-2xl border overflow-hidden shadow-xs select-none group/card ${slideTheme.cardBorder}`}
              >
                <div
                  className="relative h-[240px] min-[400px]:h-[280px] sm:h-[300px] lg:h-[360px] w-auto bg-sand flex items-center justify-center overflow-hidden cursor-zoom-in"
                  onClick={() => {
                    if (!hasMovedRef.current) {
                      setFullscreenIndex(idx);
                    }
                  }}
                  title="Click to view full screen"
                >
                  <img
                    ref={(el) => {
                      if (
                        el &&
                        el.naturalWidth &&
                        el.naturalHeight &&
                        !aspectRatios[idx]
                      ) {
                        handleImageLoad(idx, el.naturalWidth, el.naturalHeight);
                      }
                    }}
                    src={item.url}
                    alt={item.caption || `${projectTitle} media asset ${idx + 1}`}
                    draggable={false}
                    onLoad={(e) => {
                      handleImageLoad(
                        idx,
                        e.currentTarget.naturalWidth,
                        e.currentTarget.naturalHeight
                      );
                    }}
                    className="h-full w-auto max-w-none object-contain block pointer-events-none select-none transition-transform duration-500 group-hover/card:scale-[1.02]"
                    style={{
                      aspectRatio: ratio ? `${ratio}` : undefined,
                    }}
                  />

                  <div className="absolute top-1.5 left-1.5 right-1.5 sm:top-2 sm:left-2 sm:right-2 flex items-center justify-between gap-1.5 pointer-events-none">
                    {ratio ? (
                      isPortrait ? (
                        <span className="px-2 py-0.5 rounded-full bg-paper/95 text-[9px] sm:text-[10px] font-mono font-bold text-ink flex items-center gap-1 shadow-xs">
                          <Smartphone className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-terracotta" />
                          <span className="hidden min-[380px]:inline">Mobile</span>
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-paper/95 text-[9px] sm:text-[10px] font-mono font-bold text-ink flex items-center gap-1 shadow-xs">
                          <Monitor className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-terracotta" />
                          <span className="hidden min-[380px]:inline">Desktop</span>
                        </span>
                      )
                    ) : null}

                    <span className={`px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-mono font-bold ml-auto shadow-xs ${slideTheme.badgeBg}`}>
                      {idx + 1}/{media.length}
                    </span>
                  </div>

                  <div className="absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 p-1 sm:p-2 rounded-full bg-mustard text-ink sm:opacity-0 sm:group-hover/card:opacity-100 transition-opacity pointer-events-none shadow-sm">
                    <Maximize2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </div>
                </div>

                {item.caption && (
                  <div
                    className={`p-2 sm:p-3 flex-1 flex flex-col justify-center ${slideTheme.captionBg}`}
                    style={{ width: 0, minWidth: '100%', maxWidth: '100%' }}
                  >
                    <p className="text-[10px] sm:text-xs font-mono line-clamp-1 sm:line-clamp-2 break-words leading-snug sm:leading-relaxed">
                      <span className={`font-bold mr-1.5 ${slideTheme.figColor}`}>
                        Fig {idx + 1}.0
                      </span>
                      {item.caption}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {media.length > 1 && (
        <div className="pt-1 space-y-1.5">
          <div
            ref={scrubberTrackRef}
            onMouseDown={onScrubberMouseDown}
            onTouchStart={(e) => {
              if (e.touches[0]) handleScrubberAction(e.touches[0].clientX, true);
            }}
            onTouchMove={(e) => {
              if (e.touches[0]) handleScrubberAction(e.touches[0].clientX, true);
            }}
            title="Click or drag to slide across gallery"
            className="group relative h-3.5 sm:h-2.5 w-full rounded-full bg-paper-bright border border-ink/15 cursor-pointer overflow-hidden p-0.5 touch-none"
          >
            <div
              className="h-full rounded-full bg-terracotta transition-[width] duration-75"
              style={{
                width: `${Math.max(10, scrollProgress)}%`,
              }}
            />
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-ink-soft px-1">
            <span className="flex items-center gap-1">
              <SlidersHorizontal className="w-2.5 h-2.5 text-terracotta" />
              <span>Fluid gallery reel</span>
            </span>
            <span>{Math.round(scrollProgress)}% explored</span>
          </div>
        </div>
      )}

      {fullscreenIndex !== null &&
        media[fullscreenIndex] &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[100] bg-ink/90 backdrop-blur-sm flex flex-col items-center justify-between p-3 sm:p-6 select-none"
            onClick={() => setFullscreenIndex(null)}
          >
            <div
              className="w-full max-w-6xl rounded-2xl bg-paper border border-ink/15 px-4 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-4 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-mustard text-xs font-mono font-bold text-ink">
                  {fullscreenIndex + 1} of {media.length}
                </span>
                <span className="text-xs font-mono font-bold text-ink hidden sm:inline">
                  {projectTitle}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setFullscreenIndex(null)}
                className="p-2 rounded-full bg-sand hover:bg-ink hover:text-paper text-ink transition-colors cursor-pointer"
                title="Close Full Screen (Esc)"
                aria-label="Close Full Screen"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative flex-1 w-full max-w-6xl flex items-center justify-center py-3 min-h-0">
              {media.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFullscreenIndex(Math.max(0, fullscreenIndex - 1));
                  }}
                  disabled={fullscreenIndex === 0}
                  className={`absolute left-2 sm:left-4 z-10 p-3 rounded-full border transition-colors cursor-pointer ${
                    fullscreenIndex === 0
                      ? 'bg-paper/40 border-paper/20 text-ink/30 cursor-not-allowed'
                      : 'bg-paper border-ink/15 text-ink hover:bg-mustard'
                  }`}
                  title="Previous Image (Left Arrow)"
                  aria-label="Previous Image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              {media.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFullscreenIndex(
                      Math.min(media.length - 1, fullscreenIndex + 1)
                    );
                  }}
                  disabled={fullscreenIndex === media.length - 1}
                  className={`absolute right-2 sm:right-4 z-10 p-3 rounded-full border transition-colors cursor-pointer ${
                    fullscreenIndex === media.length - 1
                      ? 'bg-paper/40 border-paper/20 text-ink/30 cursor-not-allowed'
                      : 'bg-paper border-ink/15 text-ink hover:bg-mustard'
                  }`}
                  title="Next Image (Right Arrow)"
                  aria-label="Next Image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}

              <img
                src={media[fullscreenIndex].url}
                alt={
                  media[fullscreenIndex].caption ||
                  `${projectTitle} full screen preview`
                }
                onClick={(e) => e.stopPropagation()}
                className="max-h-[72vh] sm:max-h-[78vh] max-w-[82vw] sm:max-w-[84vw] w-auto h-auto object-contain rounded-2xl shadow-2xl bg-paper"
              />
            </div>

            {media[fullscreenIndex].caption && (
              <div
                className="w-full max-w-2xl px-4 py-2.5 rounded-2xl bg-paper border border-ink/15 text-center z-10"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="text-xs font-mono text-ink leading-relaxed">
                  <span className="text-terracotta font-bold mr-2">
                    Fig {fullscreenIndex + 1}.0:
                  </span>
                  {media[fullscreenIndex].caption}
                </p>
              </div>
            )}
          </div>,
          document.body
        )}
    </div>
  );
};
