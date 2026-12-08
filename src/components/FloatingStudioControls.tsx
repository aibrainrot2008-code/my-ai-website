import React from 'react';
import { Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { useLighting } from '../context/LightingContext';

export function FloatingStudioControls({
  audioEnabled,
  onToggleAudio,
}: {
  audioEnabled: boolean;
  onToggleAudio: () => void;
}) {
  const { isDusk, toggleMode } = useLighting();

  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-[var(--bg-elevated)]/95 border border-[var(--border-strong)] p-1.5 shadow-sm"
      role="group"
      aria-label="Atmosphere controls"
    >
      <button
        type="button"
        onClick={toggleMode}
        aria-pressed={isDusk}
        aria-label={isDusk ? 'Switch to daylight mode' : 'Switch to evening lamp-lit mode'}
        className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
      >
        {isDusk ? <Sun className="w-3.5 h-3.5 text-[var(--accent-brass)]" /> : <Moon className="w-3.5 h-3.5 text-[var(--accent-brass)]" />}
        <span>{isDusk ? 'Daylight' : 'Evening Mode'}</span>
      </button>

      <div className="w-px h-5 bg-[var(--border-hairline)]" aria-hidden="true" />

      <button
        type="button"
        onClick={onToggleAudio}
        aria-pressed={audioEnabled}
        aria-label={audioEnabled ? 'Mute ambient room tone' : 'Play ambient room tone'}
        className="inline-flex items-center justify-center w-10 h-10 text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors"
      >
        {audioEnabled ? <Volume2 className="w-4 h-4 text-[var(--accent-brass)]" /> : <VolumeX className="w-4 h-4 text-[var(--text-muted)]" />}
      </button>
    </div>
  );
}
