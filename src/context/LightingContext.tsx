import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type LightingMode = 'day' | 'dusk';

export interface SceneLightingTokens {
  mode: LightingMode;
  isDusk: boolean;
  backgroundHex: string;
  carouselBgHex: string;
  fogHex: string;
  environmentIntensity: number;
  hemiSkyHex: string;
  hemiGroundHex: string;
  hemiIntensity: number;
  keyColorHex: string;
  keyIntensity: number;
  rimColorHex: string;
  rimIntensity: number;
  lampColorHex: string;
  lampIntensity: number;
}

const DAY_TOKENS: SceneLightingTokens = {
  mode: 'day',
  isDusk: false,
  backgroundHex: '#E2D7C7',
  carouselBgHex: '#F4EFE8',
  fogHex: '#E2D7C7',
  environmentIntensity: 0.58,
  hemiSkyHex: '#DCE6F0',
  hemiGroundHex: '#9E8C75',
  hemiIntensity: 0.56,
  keyColorHex: '#FFEAD0',
  keyIntensity: 1.32,
  rimColorHex: '#CEDAE8',
  rimIntensity: 0.32,
  lampColorHex: '#FFE8C8',
  lampIntensity: 0.9,
};

const DUSK_TOKENS: SceneLightingTokens = {
  mode: 'dusk',
  isDusk: true,
  backgroundHex: '#15100D',
  carouselBgHex: '#15110E',
  fogHex: '#15100D',
  environmentIntensity: 0.28,
  hemiSkyHex: '#393242',
  hemiGroundHex: '#1B1410',
  hemiIntensity: 0.28,
  keyColorHex: '#7E94B8',
  keyIntensity: 0.35,
  rimColorHex: '#E5A86E',
  rimIntensity: 0.24,
  lampColorHex: '#FFC88A',
  lampIntensity: 4.8,
};

interface LightingContextValue {
  mode: LightingMode;
  isDusk: boolean;
  tokens: SceneLightingTokens;
  setMode: (mode: LightingMode) => void;
  toggleMode: () => void;
}

const LightingContext = createContext<LightingContextValue | null>(null);

export function LightingProvider({
  children,
  initialMode = 'day',
}: {
  children: React.ReactNode;
  initialMode?: LightingMode;
}) {
  const [mode, setMode] = useState<LightingMode>(initialMode);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'dusk') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    document.body.dataset.lighting = mode;
  }, [mode]);

  const value = useMemo<LightingContextValue>(() => {
    const isDusk = mode === 'dusk';
    return {
      mode,
      isDusk,
      tokens: isDusk ? DUSK_TOKENS : DAY_TOKENS,
      setMode,
      toggleMode: () => setMode((prev) => (prev === 'day' ? 'dusk' : 'day')),
    };
  }, [mode]);

  return <LightingContext.Provider value={value}>{children}</LightingContext.Provider>;
}

export function useLighting(): LightingContextValue {
  const ctx = useContext(LightingContext);
  if (!ctx) {
    throw new Error('useLighting must be used inside a LightingProvider');
  }
  return ctx;
}
