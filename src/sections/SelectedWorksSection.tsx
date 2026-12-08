import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/studioData';
import { SelectedWorks3DCarousel } from '../scenes/SelectedWorks3DCarousel';
import { useInViewCanvas } from '../hooks/useStudioHooks';

export function SelectedWorksSection({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, inView } = useInViewCanvas('200px');

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => Math.min(PROJECTS.length - 1, prev + 1));
  };

  return (
    <section
      id="works"
      ref={ref}
      className="py-20 md:py-28 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[var(--border-hairline)]">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[var(--accent-brass)]">
              Selected Commissions
            </p>
            <h2 className="mt-2 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-balance">
              Curated Residential & Hospitality Works
            </h2>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="w-11 h-11 inline-flex items-center justify-center border border-[var(--border-strong)] disabled:opacity-35 hover:bg-[var(--text-primary)] hover:text-[var(--bg-canvas)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-xs tracking-[0.16em] uppercase tabular-nums px-2 text-[var(--text-secondary)]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handleNext}
              disabled={activeIndex === PROJECTS.length - 1}
              aria-label="Next project"
              className="w-11 h-11 inline-flex items-center justify-center border border-[var(--border-strong)] disabled:opacity-35 hover:bg-[var(--text-primary)] hover:text-[var(--bg-canvas)] transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Draggable 3D Shader Carousel */}
        <div className="mt-8">
          <SelectedWorks3DCarousel
            projects={PROJECTS}
            activeIndex={activeIndex}
            onFocusIndex={setActiveIndex}
            onSelectProject={onSelectProject}
            inView={inView}
          />
        </div>

        {/* Active Project Editorial Summary & Direct Case Study Action */}
        <div className="mt-8 pt-8 border-t border-[var(--border-hairline)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">
              <span>{activeProject.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeProject.location}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activeProject.year}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activeProject.areaSqFt.toLocaleString()} sq ft</span>
            </div>
            <h3 className="mt-2 font-serif-display text-3xl md:text-4xl">
              {activeProject.title}
            </h3>
            <p className="mt-3 text-sm md:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              {activeProject.shortStory}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-end xl:items-center justify-end gap-4">
            <p className="text-xs text-[var(--text-muted)]">
              Materials: {activeProject.materials.join(' · ')}
            </p>
            <button
              type="button"
              data-cursor="View"
              onClick={() => onSelectProject(activeProject)}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:bg-[var(--accent-brass)] hover:text-[#FBF8F3] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Case Study</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Project Index Strip (Clean editorial navigation across all 6 works) */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {PROJECTS.map((proj, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => {
                  if (active) {
                    onSelectProject(proj);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                className={`text-left p-3 border transition-colors ${
                  active
                    ? 'border-[var(--accent-brass)] bg-[var(--bg-surface)]'
                    : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span className="text-[11px] tracking-[0.14em] uppercase text-[var(--text-muted)] tabular-nums">
                  {String(idx + 1).padStart(2, '0')} · {proj.category}
                </span>
                <p className="mt-1 text-sm font-medium truncate text-[var(--text-primary)]">
                  {proj.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
