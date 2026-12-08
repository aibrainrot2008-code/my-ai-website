import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/studioData';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index] ?? TESTIMONIALS[0];

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      id="testimonials"
      aria-label="Client reflections"
      className="py-20 md:py-28 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/50"
    >
      <div className="max-w-[1160px] mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between mb-10">
          <p className="text-xs tracking-[0.18em] uppercase text-[var(--accent-brass)]">
            Client Perspectives
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 inline-flex items-center justify-center border border-[var(--border-strong)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-canvas)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 inline-flex items-center justify-center border border-[var(--border-strong)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-canvas)] transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative min-h-[240px]">
          <span
            aria-hidden="true"
            className="font-serif-display text-7xl md:text-8xl leading-none text-[var(--accent-brass)]/45 select-none block -mb-5"
          >
            “
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <blockquote className="font-serif-display text-2xl sm:text-3xl md:text-4xl leading-[1.3] text-[var(--text-primary)]">
                {current.quote}
              </blockquote>

              <div className="mt-8 pt-6 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-base font-medium text-[var(--text-primary)]">
                    {current.clientName}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    {current.clientRole} · {current.location}
                  </p>
                </div>
                <p className="text-xs tracking-[0.14em] uppercase text-[var(--accent-brass)]">
                  Commission: {current.projectRef}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
