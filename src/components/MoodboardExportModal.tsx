import React, { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { buildMoodboardSvgMarkup, type MoodboardSummary } from '../utils/moodboard';

export function MoodboardExportModal({
  summary,
  onClose,
}: {
  summary: MoodboardSummary | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!summary) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [summary, onClose]);

  if (!summary) return null;

  const handleDownloadSvg = () => {
    const svg = buildMoodboardSvgMarkup(summary);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${summary.paletteCode.toLowerCase()}-moodboard.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved moodboard specification card"
      className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-8 bg-[#15110E]/75"
    >
      <div className="w-full max-w-2xl bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-strong)] p-6 md:p-10 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[var(--accent-brass)]">
              {summary.paletteCode} · {summary.generatedDate}
            </p>
            <h3 className="mt-1 font-serif-display text-3xl">
              {summary.studioName} Moodboard
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close moodboard summary"
            className="w-10 h-10 inline-flex items-center justify-center border border-[var(--border-hairline)] hover:bg-[var(--bg-surface)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-7">
          <div className="border border-[var(--border-hairline)] p-3">
            <div className="h-24 mb-3 border border-[var(--border-hairline)]" style={{ backgroundColor: summary.wall.hex }} />
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--text-muted)]">Wall</p>
            <p className="text-sm font-medium mt-0.5">{summary.wall.name}</p>
            <p className="text-xs text-[var(--text-secondary)]">{summary.wall.pigment}</p>
          </div>
          <div className="border border-[var(--border-hairline)] p-3">
            <div className="h-24 mb-3 border border-[var(--border-hairline)]" style={{ backgroundColor: summary.floor.hex }} />
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--text-muted)]">Floor</p>
            <p className="text-sm font-medium mt-0.5">{summary.floor.name}</p>
            <p className="text-xs text-[var(--text-secondary)]">{summary.floor.finish}</p>
          </div>
          <div className="border border-[var(--border-hairline)] p-3">
            <div className="h-24 mb-3 border border-[var(--border-hairline)]" style={{ backgroundColor: summary.fabric.hex }} />
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--text-muted)]">Upholstery</p>
            <p className="text-sm font-medium mt-0.5">{summary.fabric.name}</p>
            <p className="text-xs text-[var(--text-secondary)]">{summary.fabric.weave}</p>
          </div>
          <div className="border border-[var(--border-hairline)] p-3">
            <div className="h-24 mb-3 border border-[var(--border-hairline)]" style={{ backgroundColor: summary.lightHex }} />
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--text-muted)]">Lighting</p>
            <p className="text-sm font-medium mt-0.5 tabular-nums">{summary.temperature.label}</p>
            <p className="text-xs text-[var(--text-secondary)]">{summary.temperature.name}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
          <p className="text-xs text-[var(--text-muted)] italic font-serif-display text-base">
            "{summary.tagline}"
          </p>
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs tracking-[0.14em] uppercase font-medium bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:bg-[var(--accent-brass)] hover:text-[#FBF8F3] transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download Specification Card</span>
          </button>
        </div>
      </div>
    </div>
  );
}
