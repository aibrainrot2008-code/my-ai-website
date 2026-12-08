import React, { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '../data/studioData';
import { ProcessFloorPlanScene } from '../scenes/ProcessFloorPlanScene';
import { useInViewCanvas } from '../hooks/useStudioHooks';

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { ref: canvasWrapRef, inView } = useInViewCanvas('200px');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveStep(idx);
            }
          });
        },
        { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section
      id="process"
      className="py-20 md:py-28 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.18em] uppercase text-[var(--accent-brass)]">
            Architectural Methodology
          </p>
          <h2 className="mt-2 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-balance">
            From Survey to Illuminated Reveal
          </h2>
          <p className="mt-3 text-sm md:text-base text-[var(--text-secondary)]">
            Scroll or select any phase below to watch the three-dimensional residence plan extrude, partition, furnish, and illuminate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Vertical 5-Step Timeline */}
          <div className="lg:col-span-6 space-y-6">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <div
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`w-full text-left p-6 md:p-7 border transition-colors ${
                      isActive
                        ? 'border-[var(--accent-brass)] bg-[var(--bg-elevated)]'
                        : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)] bg-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 text-xs tracking-[0.14em] uppercase">
                      <span className="text-[var(--accent-brass)] tabular-nums">
                        Phase {step.stepNumber}
                      </span>
                      <span className="text-[var(--text-muted)]">{step.duration}</span>
                    </div>
                    <h3 className="mt-2 font-serif-display text-2xl md:text-3xl text-[var(--text-primary)]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {step.description}
                    </p>
                    <p className="mt-4 pt-3 border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
                      Deliverable: {step.deliverable}
                    </p>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Self-Building 3D Floor Plan */}
          <div ref={canvasWrapRef} className="lg:col-span-6 lg:sticky lg:top-24 space-y-3">
            <div
              className="w-full h-[380px] md:h-[500px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden relative"
              data-cursor="Drag"
            >
              <ProcessFloorPlanScene
                activeStep={activeStep}
                inView={inView}
              />
              <div className="pointer-events-none absolute top-4 left-4 bg-[var(--bg-canvas)]/92 border border-[var(--border-hairline)] px-3.5 py-2">
                <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--accent-brass)] tabular-nums">
                  Stage {PROCESS_STEPS[activeStep]?.stepNumber} · {PROCESS_STEPS[activeStep]?.title}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>Interactive 3D Architectural Plan · Drag to rotate</span>
              <span className="tabular-nums">{activeStep + 1} / {PROCESS_STEPS.length}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
