import React, { useEffect, useRef, useState } from 'react';
import { WALKTHROUGH_ROOMS } from '../data/studioData';
import { WalkthroughApartmentScene } from '../scenes/WalkthroughApartmentScene';
import { interpolateWalkthroughState } from '../utils/walkthroughMath';
import { useInViewCanvas } from '../hooks/useStudioHooks';

export function WalkthroughSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef(0);
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [hotspotOpacity, setHotspotOpacity] = useState(1);
  const { ref: canvasWrapRef, inView } = useInViewCanvas('200px');

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      progressRef.current = clamped;

      const interp = interpolateWalkthroughState(clamped, WALKTHROUGH_ROOMS);
      setActiveRoomIndex((prev) => (prev !== interp.activeRoomIndex ? interp.activeRoomIndex : prev));
      setHotspotOpacity(Number(interp.hotspotOpacity.toFixed(2)));
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateFromScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateFromScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const jumpToRoom = (index: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const targetProgress = index / Math.max(1, WALKTHROUGH_ROOMS.length - 1);
    progressRef.current = targetProgress;
    setActiveRoomIndex(index);
    setHotspotOpacity(1);

    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetY = el.offsetTop + scrollable * targetProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const currentRoom = WALKTHROUGH_ROOMS[activeRoomIndex] ?? WALKTHROUGH_ROOMS[0];

  return (
    <section
      id="walkthrough"
      ref={sectionRef}
      className="relative w-full min-h-[260vh] border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
    >
      <div
        ref={canvasWrapRef}
        className="sticky top-16 h-[calc(100vh-4rem)] w-full overflow-hidden flex flex-col justify-between"
      >
        {/* Continuous 3D Apartment Canvas */}
        <div className="absolute inset-0 z-0">
          <WalkthroughApartmentScene
            progressRef={progressRef}
            activeRoomIndex={activeRoomIndex}
            inView={inView}
          />
        </div>

        {/* Top Bar Inside Walkthrough: Section Title + Room Progress Stepper */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-6 md:pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="bg-[var(--bg-canvas)]/92 border border-[var(--border-hairline)] px-4 py-2.5 inline-block self-start">
            <p className="text-xs tracking-[0.16em] uppercase text-[var(--accent-brass)]">
              Spatial Walkthrough
            </p>
            <h2 className="font-serif-display text-2xl md:text-3xl leading-tight">
              The Residence Sequence
            </h2>
          </div>

          <nav
            aria-label="Walkthrough rooms"
            className="flex flex-wrap items-center gap-1 bg-[var(--bg-canvas)]/92 border border-[var(--border-hairline)] p-1 self-start md:self-auto"
          >
            {WALKTHROUGH_ROOMS.map((room, idx) => {
              const isActive = idx === activeRoomIndex;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => jumpToRoom(idx)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`px-3 py-1.5 text-xs tracking-[0.1em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="tabular-nums mr-1.5">{room.indexLabel}</span>
                  <span>{room.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Synchronized Architectural Hotspot & Room Narrative Panel */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          {/* Active Room Editorial Card */}
          <div className="bg-[var(--bg-canvas)]/94 border border-[var(--border-hairline)] p-5 md:p-7 max-w-lg transition-all duration-300">
            <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[var(--accent-brass)]">
              <span className="tabular-nums">Room {currentRoom.indexLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{currentRoom.subtitle}</span>
            </div>
            <h3 className="mt-2 font-serif-display text-3xl md:text-4xl">
              {currentRoom.name}
            </h3>
            <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
              {currentRoom.description}
            </p>
          </div>

          {/* Fading Architectural Object Hotspot Label */}
          <div
            style={{ opacity: Math.max(0.35, hotspotOpacity) }}
            className="bg-[var(--bg-elevated)]/95 border border-[var(--accent-brass)]/60 px-5 py-4 max-w-sm transition-opacity duration-300"
          >
            <p className="text-[11px] tracking-[0.16em] uppercase text-[var(--accent-brass)]">
              Featured Piece
            </p>
            <p className="mt-1 font-serif-display text-xl text-[var(--text-primary)]">
              {currentRoom.hotspotLabel}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {currentRoom.hotspotDetail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
