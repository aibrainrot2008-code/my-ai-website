import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MoveHorizontal } from 'lucide-react';
import type { ProjectItem } from '../data/studioData';
import { ProjectMiniRoomScene } from '../scenes/ProjectMiniRoomScene';

export function CaseStudyModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const [sliderPos, setSliderPos] = useState(55);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSliderPos(55);
    setImgError(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[80] overflow-y-auto bg-[var(--bg-canvas)] text-[var(--text-primary)]"
        >
          {/* Sticky modal header */}
          <div className="sticky top-0 z-20 bg-[var(--bg-canvas)]/95 border-b border-[var(--border-hairline)] px-6 md:px-12 h-16 flex items-center justify-between gap-6">
            <div className="flex items-center gap-3 text-xs tracking-[0.14em] uppercase text-[var(--text-muted)] truncate">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.location}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.14em] uppercase border border-[var(--border-strong)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-canvas)] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[1280px] mx-auto px-6 md:px-12 py-10 md:py-14 space-y-14"
          >
            {/* Title & Architectural Facts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[var(--border-hairline)] pb-10">
              <div className="lg:col-span-7">
                <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.06] text-balance">
                  {project.title}
                </h2>
                <p className="mt-5 text-base md:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                  {project.shortStory}
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-2 gap-6 border-t lg:border-t-0 lg:border-l border-[var(--border-hairline)] pt-6 lg:pt-0 lg:pl-8">
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">Location</p>
                  <p className="mt-1 text-base font-medium">{project.location}</p>
                </div>
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">Floor Area</p>
                  <p className="mt-1 text-base font-medium tabular-nums">
                    {project.areaSqFt.toLocaleString()} sq ft
                  </p>
                </div>
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">Direction</p>
                  <p className="mt-1 text-base font-medium">{project.style}</p>
                </div>
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">Completion</p>
                  <p className="mt-1 text-base font-medium tabular-nums">{project.year}</p>
                </div>
              </div>
            </div>

            {/* Hero Photography + Before/After Architectural Comparison Slider */}
            <section aria-label="Before and after architectural comparison" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-serif-display text-2xl md:text-3xl">
                  Before & After Transformation
                </h3>
                <div className="text-xs tracking-[0.14em] uppercase text-[var(--text-muted)] flex items-center gap-2">
                  <MoveHorizontal className="w-4 h-4 text-[var(--accent-brass)]" />
                  <span>Slide to compare raw architectural shell vs. finished space</span>
                </div>
              </div>

              <div className="relative w-full aspect-[16/9] max-h-[560px] overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                {/* AFTER layer (Finished Photograph) */}
                {!imgError ? (
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} completed interior`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[var(--bg-surface)] text-[var(--text-secondary)] font-serif-display text-2xl">
                    {project.title}
                  </div>
                )}

                {/* BEFORE layer (Architectural Raw Shell / Blueprint Overlay) */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  {!imgError && (
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} pre-renovation architectural survey`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale contrast-125 brightness-75 sepia-[.25]"
                    />
                  )}
                  {/* Architectural Drafting Grid Overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(244,239,232,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,239,232,0.16) 1px, transparent 1px)',
                      backgroundSize: '48px 48px',
                      backgroundColor: 'rgba(26, 20, 16, 0.42)',
                    }}
                  />
                  <div className="absolute bottom-5 left-5 max-w-sm bg-[#15110E]/90 text-[#F4EFE8] px-4 py-3 border border-[#F4EFE8]/20">
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#C9A46B]">
                      Existing Survey · Pre-Intervention
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#E3D9CB]">
                      {project.beforeNotes}
                    </p>
                  </div>
                </div>

                {/* Vertical brass divider hairline */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-[var(--accent-brass)] z-10"
                  style={{ left: `${sliderPos}%` }}
                />

                {/* AFTER Label */}
                <div className="absolute bottom-5 right-5 max-w-sm bg-[#15110E]/85 text-[#F4EFE8] px-4 py-3 border border-[#F4EFE8]/20 pointer-events-none hidden sm:block">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#C9A46B]">
                    Completed Intervention
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#E3D9CB]">
                    {project.afterNotes}
                  </p>
                </div>

                {/* Accessible Range Slider Handle */}
                <label className="sr-only" htmlFor="before-after-range">
                  Before and after comparison percentage
                </label>
                <input
                  id="before-after-range"
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                />
                <div
                  className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[var(--bg-canvas)] border border-[var(--accent-brass)] flex items-center justify-center shadow-md z-10"
                  style={{ left: `${sliderPos}%` }}
                >
                  <MoveHorizontal className="w-4 h-4 text-[var(--text-primary)]" />
                </div>
              </div>
            </section>

            {/* Materials Palette + Interactive Mini 3D Room */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h3 className="font-serif-display text-2xl md:text-3xl">Material Palette</h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.architecturalChallenge}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {project.materialSwatches.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="border border-[var(--border-hairline)] p-3.5 bg-[var(--bg-elevated)]"
                    >
                      <div
                        className="w-full h-16 border border-[var(--border-hairline)] mb-3"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <p className="text-sm font-medium">{swatch.name}</p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{swatch.origin}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif-display text-2xl md:text-3xl">Interactive 3D Layout</h3>
                  <span className="text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">
                    Drag to orbit · Scroll to zoom
                  </span>
                </div>
                <div className="w-full h-[380px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden">
                  <ProjectMiniRoomScene project={project} />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
