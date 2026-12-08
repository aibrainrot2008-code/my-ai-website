import React, { useEffect, useRef, useState } from 'react';
import { STUDIO_CONFIG, STUDIO_METRICS } from '../data/studioData';
import { AboutSculptureScene } from '../scenes/AboutSculptureScene';
import { useInViewCanvas } from '../hooks/useStudioHooks';

function AnimatedCounter({
  value,
  suffix,
  active,
}: {
  value: number;
  suffix: string;
  active: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 900;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(eased * value);
      if (next !== start) {
        start = next;
        setDisplay(next);
      }
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, value]);

  return (
    <span className="font-serif-display text-4xl md:text-5xl tabular-nums text-[var(--text-primary)]">
      {display}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef(0);
  const [parallaxY, setParallaxY] = useState(0);
  const [countersActive, setCountersActive] = useState(false);
  const { ref: canvasWrapRef, inView } = useInViewCanvas('200px');

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setCountersActive(true);
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);

    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const p = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / total));
      scrollProgressRef.current = p;
      setParallaxY((p - 0.5) * -28);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 md:py-28 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Architectural Atelier Portrait Composition with Parallax */}
          <div className="lg:col-span-5">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 md:p-5 overflow-hidden">
              <div
                style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
                className="aspect-[3/4] w-full bg-[#2A211B] text-[#F4EFE8] relative flex flex-col justify-between p-6 md:p-8 transition-transform duration-150 ease-out"
              >
                {/* Bespoke architectural archival engraving SVG portrait */}
                <svg
                  viewBox="0 0 360 440"
                  className="absolute inset-0 w-full h-full opacity-90"
                  role="img"
                  aria-label={`${STUDIO_CONFIG.designerName}, Principal Interior Architect`}
                >
                  <defs>
                    <linearGradient id="atelierShade" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#3B2F27" />
                      <stop offset="100%" stopColor="#1A1410" />
                    </linearGradient>
                  </defs>
                  <rect width="360" height="440" fill="url(#atelierShade)" />
                  {/* Sunlit arched studio window silhouette */}
                  <path
                    d="M70 400 V190 C70 110 120 65 180 65 C240 65 290 110 290 190 V400 Z"
                    fill="#D8CBB8"
                    fillOpacity="0.12"
                    stroke="#B08D57"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  {/* Architectural plumb lines */}
                  <line x1="180" y1="30" x2="180" y2="410" stroke="#F4EFE8" strokeOpacity="0.12" />
                  <line x1="40" y1="295" x2="320" y2="295" stroke="#B08D57" strokeOpacity="0.35" />
                  {/* Sculptural figure silhouette reviewing material board */}
                  <circle cx="180" cy="182" r="28" fill="#D8CBB8" fillOpacity="0.82" />
                  <path
                    d="M122 330 C125 258 148 225 180 225 C212 225 235 258 238 330 Z"
                    fill="#EFE8DD"
                    fillOpacity="0.88"
                  />
                  <rect
                    x="130"
                    y="330"
                    width="100"
                    height="62"
                    fill="#B08D57"
                    fillOpacity="0.28"
                    stroke="#B08D57"
                    strokeWidth="1"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#D8CBB8]">
                  <span>{STUDIO_CONFIG.designerName}</span>
                  <span>{STUDIO_CONFIG.city}</span>
                </div>

                <div className="relative z-10 border-t border-[#F4EFE8]/20 pt-3">
                  <p className="font-serif-display text-xl text-[#F4EFE8]">
                    {STUDIO_CONFIG.designerRole}
                  </p>
                  <p className="text-xs text-[#D8CBB8] mt-1">
                    {STUDIO_CONFIG.portraitCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Philosophy, 3D Rotating Pendant Sculpture & Counters */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[var(--accent-brass)]">
                The Studio
              </p>
              <h2 className="mt-2 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-balance">
                Architecture Shaped by Light & Restraint
              </h2>
              <p className="mt-5 text-base md:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                {STUDIO_CONFIG.philosophy}
              </p>
            </div>

            {/* Scroll-Rotating 3D Pendant Sculpture */}
            <div
              ref={canvasWrapRef}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-y border-[var(--border-hairline)] py-8"
            >
              <div className="md:col-span-5 h-[240px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                <AboutSculptureScene
                  scrollProgressRef={scrollProgressRef}
                  inView={inView}
                />
              </div>
              <div className="md:col-span-7 space-y-3">
                <p className="text-xs tracking-[0.16em] uppercase text-[var(--accent-brass)]">
                  Signature Study · Custom Lighting
                </p>
                <h3 className="font-serif-display text-2xl md:text-3xl">
                  Orbital Brass & Alabaster Pendant
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Every lighting fixture in our commissions is proportioned specifically to the room’s ceiling height and plaster finish, casting soft, shadowless warmth across stone surfaces.
                </p>
              </div>
            </div>

            {/* Animated Studio Counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {STUDIO_METRICS.map((metric) => (
                <div key={metric.id}>
                  <AnimatedCounter
                    value={metric.value}
                    suffix={metric.suffix}
                    active={countersActive}
                  />
                  <p className="mt-1.5 text-xs tracking-[0.12em] uppercase text-[var(--text-muted)]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
