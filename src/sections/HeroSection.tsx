import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioData';
import { HeroLivingRoomScene } from '../scenes/HeroLivingRoomScene';
import {
  useDeviceOrientationParallax,
  useInViewCanvas,
  usePrefersReducedMotion,
} from '../hooks/useStudioHooks';
import { MagneticButton } from '../components/MagneticButton';

export function HeroSection({
  onScrollToWalkthrough,
  onScrollToWorks,
}: {
  onScrollToWalkthrough: () => void;
  onScrollToWorks: () => void;
}) {
  const { ref, inView } = useInViewCanvas('150px');
  const reducedMotion = usePrefersReducedMotion();
  const pointerRef = useRef({ x: 0, y: 0 });
  const gyroRef = useDeviceOrientationParallax(!reducedMotion);

  const words = STUDIO_CONFIG.tagline.split(' ');

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  return (
    <section
      id="hero"
      ref={ref}
      onPointerMove={handlePointerMove}
      className="relative min-h-screen w-full pt-16 overflow-hidden flex flex-col justify-between"
    >
      {/* Full-viewport 3D architectural living room */}
      <div className="absolute inset-0 top-16 z-0">
        <HeroLivingRoomScene
          inView={inView}
          reducedMotion={reducedMotion}
          pointerRef={pointerRef}
          gyroRef={gyroRef}
        />
      </div>

      {/* Subtle architectural contrast gradient at bottom-left for editorial legibility */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[var(--bg-canvas)]/95 via-[var(--bg-canvas)]/35 to-transparent"
        aria-hidden="true"
      />

      {/* Top Editorial Kicker Row */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-8 md:pt-12 flex flex-wrap items-center justify-between gap-4 pointer-events-none">
        <p className="text-xs tracking-[0.18em] uppercase text-[var(--text-primary)] bg-[var(--bg-canvas)]/92 px-3.5 py-1.5 border border-[var(--border-hairline)]">
          {STUDIO_CONFIG.designerName} · {STUDIO_CONFIG.city}
        </p>
        <p className="text-xs tracking-[0.18em] uppercase text-[var(--text-primary)] bg-[var(--bg-canvas)]/92 px-3.5 py-1.5 border border-[var(--border-hairline)]">
          Interior Architecture · Est. {STUDIO_CONFIG.foundedYear}
        </p>
      </div>

      {/* Bottom Headline + Primary Action */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pb-20 sm:pb-12 mt-auto">
        <div className="max-w-3xl bg-[var(--bg-canvas)]/88 border border-[var(--border-hairline)] p-6 md:p-8">
          <h1 className="font-serif-display text-4xl sm:text-6xl md:text-[4.75rem] leading-[0.98] tracking-tight text-balance text-[var(--text-primary)]">
            {words.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: reducedMotion ? 0 : 0.12 + idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block mr-[0.26em]"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <div className="mt-5 pt-5 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed max-w-md">
              {STUDIO_CONFIG.subTagline}
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <MagneticButton
                type="button"
                onClick={onScrollToWorks}
                className="px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:bg-[var(--accent-brass)] hover:text-[#FBF8F3] transition-colors whitespace-nowrap"
              >
                Explore Works
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Scroll to enter indicator */}
        <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 md:pr-56">
          <button
            type="button"
            onClick={onScrollToWalkthrough}
            className="inline-flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase text-[var(--text-primary)] hover:text-[var(--accent-brass)] transition-colors"
          >
            <span>Scroll to enter</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" aria-hidden="true" />
          </button>
          <span className="hidden md:inline text-xs tracking-[0.16em] uppercase text-[var(--text-muted)]">
            Interactive 3D Residence · Move pointer to parallax
          </span>
        </div>
      </div>
    </section>
  );
}
