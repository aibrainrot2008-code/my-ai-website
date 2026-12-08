import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioData';

const NAV_LINKS = [
  { label: 'Walkthrough', href: '#walkthrough' },
  { label: 'Works', href: '#works' },
  { label: 'Mood Lab', href: '#mood-lab' },
  { label: 'Studio', href: '#about' },
  { label: 'Process', href: '#process' },
];

export function Navbar({ onScrollTo }: { onScrollTo: (href: string) => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onScrollTo(href);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[var(--bg-canvas)]/95 border-b border-[var(--border-hairline)] transition-colors duration-500">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleNav(e, '#hero')}
          className="font-serif-display text-2xl font-medium tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0"
        >
          {STUDIO_CONFIG.studioName}
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNav(e, item.href)}
              className="editorial-link text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleNav(e, '#contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-medium tracking-[0.14em] uppercase bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:bg-[var(--accent-brass)] hover:text-[#FBF8F3] transition-colors whitespace-nowrap shrink-0"
          >
            Inquire
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[var(--text-primary)] border border-[var(--border-hairline)]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[var(--bg-canvas)] border-t border-[var(--border-hairline)] px-6 py-5 flex flex-col gap-4"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNav(e, item.href)}
              className="text-base text-[var(--text-primary)] py-1 border-b border-[var(--border-hairline)]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNav(e, '#contact')}
            className="mt-1 inline-flex items-center justify-center px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase bg-[var(--text-primary)] text-[var(--bg-canvas)]"
          >
            Inquire
          </a>
        </nav>
      )}
    </header>
  );
}
