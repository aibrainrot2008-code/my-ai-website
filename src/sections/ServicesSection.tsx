import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/studioData';
import { ServicePreviewScene } from '../scenes/ServicePreviewScene';
import { usePrefersReducedMotion } from '../hooks/useStudioHooks';

export function ServicesSection() {
  const [openId, setOpenId] = useState<string>(SERVICES[0].id);
  const [hoveredService, setHoveredService] = useState<ServiceItem | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCursorPos({
      x: Math.min(rect.width - 240, Math.max(20, e.clientX - rect.left + 28)),
      y: Math.min(rect.height - 220, Math.max(10, e.clientY - rect.top - 95)),
    });
  };

  return (
    <section
      id="services"
      className="py-20 md:py-28 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/40"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[var(--accent-brass)]">
              Practice Disciplines
            </p>
            <h2 className="mt-2 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-balance">
              Comprehensive Architectural Services
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-md">
            Hover or expand any discipline to inspect its sculptural 3D signature piece and full commission scope.
          </p>
        </div>

        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredService(null)}
          className="relative border-t border-[var(--border-hairline)]"
        >
          {/* Floating Cursor-Following 3D Object Preview (Desktop) */}
          {hoveredService && (
            <div
              style={{
                transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`,
              }}
              className="hidden lg:block pointer-events-none absolute top-0 left-0 z-20 w-[220px] h-[220px] border border-[var(--accent-brass)] bg-[var(--bg-elevated)] shadow-lg transition-transform duration-150 ease-out overflow-hidden"
              aria-hidden="true"
            >
              <ServicePreviewScene
                objectType={hoveredService.previewObject}
              />
              <div className="absolute bottom-2 inset-x-2 text-center bg-[var(--bg-canvas)]/92 py-1 text-[10px] tracking-[0.14em] uppercase text-[var(--text-primary)]">
                {hoveredService.title.split(' ')[0]} Study
              </div>
            </div>
          )}

          {SERVICES.map((service) => {
            const isOpen = openId === service.id;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredService(service)}
                className="border-b border-[var(--border-hairline)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : service.id)}
                  className="w-full py-7 md:py-8 flex items-center justify-between gap-6 text-left group"
                >
                  <div className="flex items-baseline gap-6 md:gap-10 min-w-0">
                    <span className="text-xs tracking-[0.16em] uppercase tabular-nums text-[var(--accent-brass)] shrink-0">
                      {service.number}
                    </span>
                    <span className="font-serif-display text-2xl sm:text-3xl md:text-4xl text-[var(--text-primary)] group-hover:text-[var(--accent-brass)] transition-colors">
                      {service.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-6 shrink-0">
                    <span className="hidden sm:inline text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">
                      {service.timeline}
                    </span>
                    <span className="w-9 h-9 inline-flex items-center justify-center border border-[var(--border-hairline)] group-hover:border-[var(--accent-brass)] transition-colors">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-10 md:pl-16 pr-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                        <p className="md:col-span-6 text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                          {service.summary}
                        </p>
                        <div className="md:col-span-6 flex flex-col gap-2">
                          <p className="text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">
                            Key Deliverables
                          </p>
                          <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--text-primary)]">
                            {service.deliverables.map((deliv, i) => (
                              <React.Fragment key={deliv}>
                                {i > 0 && <span aria-hidden="true" className="text-[var(--accent-brass)]">·</span>}
                                <span>{deliv}</span>
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
