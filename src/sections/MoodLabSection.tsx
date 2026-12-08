import React, { useState } from 'react';
import { BookmarkCheck } from 'lucide-react';
import {
  MOOD_LAB_FABRICS,
  MOOD_LAB_FLOORS,
  MOOD_LAB_TEMPERATURES,
  MOOD_LAB_WALLS,
} from '../data/studioData';
import { MoodLabRoomScene } from '../scenes/MoodLabRoomScene';
import {
  buildMoodboardSummary,
  kelvinToHex,
  type MoodboardSummary,
} from '../utils/moodboard';
import { useInViewCanvas } from '../hooks/useStudioHooks';

export function MoodLabSection({
  onSaveMoodboard,
}: {
  onSaveMoodboard: (summary: MoodboardSummary) => void;
}) {
  const [wallId, setWallId] = useState<string>(MOOD_LAB_WALLS[0].id);
  const [floorId, setFloorId] = useState<'oak' | 'marble' | 'terrazzo' | 'concrete'>('oak');
  const [fabricId, setFabricId] = useState<string>(MOOD_LAB_FABRICS[0].id);
  const [tempId, setTempId] = useState<string>(MOOD_LAB_TEMPERATURES[1].id);
  const { ref, inView } = useInViewCanvas('200px');

  const currentWall = MOOD_LAB_WALLS.find((w) => w.id === wallId) ?? MOOD_LAB_WALLS[0];
  const currentFabric = MOOD_LAB_FABRICS.find((f) => f.id === fabricId) ?? MOOD_LAB_FABRICS[0];
  const currentTemp =
    MOOD_LAB_TEMPERATURES.find((t) => t.id === tempId) ?? MOOD_LAB_TEMPERATURES[1];
  const lightHex = kelvinToHex(currentTemp.kelvin);

  const handleSave = () => {
    const summary = buildMoodboardSummary({
      wallId,
      floorId,
      fabricId,
      tempId,
    });
    onSaveMoodboard(summary);
  };

  return (
    <section
      id="mood-lab"
      ref={ref}
      className="py-20 md:py-28 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/45"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="max-w-2xl mb-10">
          <p className="text-xs tracking-[0.18em] uppercase text-[var(--accent-brass)]">
            Material & Mood Lab
          </p>
          <h2 className="mt-2 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.04] text-balance">
            Compose Your Tactile Palette in Real Time
          </h2>
          <p className="mt-3 text-sm md:text-base text-[var(--text-secondary)]">
            Test mineral limewash walls, European stone and oak surfaces, upholstery weaves, and Kelvin illumination before commissioning your space.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive 3D Room Viewport */}
          <div
            className="lg:col-span-7 min-h-[420px] md:min-h-[540px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] relative overflow-hidden"
            data-cursor="Drag"
          >
            <MoodLabRoomScene
              wallHex={currentWall.hex}
              floorId={floorId}
              fabricHex={currentFabric.hex}
              lightHex={lightHex}
              kelvin={currentTemp.kelvin}
              inView={inView}
            />
            <div className="pointer-events-none absolute bottom-4 left-4 bg-[var(--bg-canvas)]/92 border border-[var(--border-hairline)] px-3.5 py-2 text-xs text-[var(--text-secondary)]">
              Drag to orbit · Scroll to inspect finishes
            </div>
          </div>

          {/* Swatch Controls Panel */}
          <div className="lg:col-span-5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] p-6 md:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              {/* 1. Wall Color */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">
                    01. Wall Plaster
                  </span>
                  <span className="text-xs font-medium text-[var(--text-primary)]">
                    {currentWall.name}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2.5">
                  {MOOD_LAB_WALLS.map((w) => {
                    const active = w.id === wallId;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setWallId(w.id)}
                        aria-label={`Wall color ${w.name}`}
                        aria-pressed={active}
                        className={`p-1.5 border transition-colors ${
                          active
                            ? 'border-[var(--accent-brass)] bg-[var(--bg-surface)]'
                            : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="h-9 w-full border border-[var(--border-hairline)]" style={{ backgroundColor: w.hex }} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Flooring Material */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">
                    02. Flooring Surface
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {MOOD_LAB_FLOORS.map((f) => {
                    const active = f.id === floorId;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFloorId(f.id)}
                        aria-pressed={active}
                        className={`flex items-center gap-3 p-2.5 border text-left transition-colors ${
                          active
                            ? 'border-[var(--accent-brass)] bg-[var(--bg-surface)]'
                            : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <span
                          className="w-7 h-7 shrink-0 border border-[var(--border-hairline)]"
                          style={{ backgroundColor: f.hex }}
                        />
                        <span className="min-w-0">
                          <span className="block text-xs font-medium truncate">{f.name}</span>
                          <span className="block text-[11px] text-[var(--text-muted)] truncate">
                            {f.finish}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Sofa Upholstery */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">
                    03. Upholstery Textile
                  </span>
                  <span className="text-xs font-medium text-[var(--text-primary)]">
                    {currentFabric.name}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2.5">
                  {MOOD_LAB_FABRICS.map((fab) => {
                    const active = fab.id === fabricId;
                    return (
                      <button
                        key={fab.id}
                        type="button"
                        onClick={() => setFabricId(fab.id)}
                        aria-label={`Sofa fabric ${fab.name}`}
                        aria-pressed={active}
                        className={`p-1.5 border transition-colors ${
                          active
                            ? 'border-[var(--accent-brass)] bg-[var(--bg-surface)]'
                            : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="h-9 w-full border border-[var(--border-hairline)]" style={{ backgroundColor: fab.hex }} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Lighting Color Temperature */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs tracking-[0.14em] uppercase text-[var(--text-muted)]">
                    04. Lighting Temperature
                  </span>
                  <span className="text-xs font-medium text-[var(--text-primary)]">
                    {currentTemp.name}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {MOOD_LAB_TEMPERATURES.map((temp) => {
                    const active = temp.id === tempId;
                    return (
                      <button
                        key={temp.id}
                        type="button"
                        onClick={() => setTempId(temp.id)}
                        aria-pressed={active}
                        className={`py-2.5 px-2 border text-center text-xs tabular-nums transition-colors ${
                          active
                            ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-[var(--text-primary)]'
                            : 'border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {temp.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSave}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:bg-[var(--accent-brass)] hover:text-[#FBF8F3] transition-colors"
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>Save my moodboard</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
