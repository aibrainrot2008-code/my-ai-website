import {
  MOOD_LAB_FABRICS,
  MOOD_LAB_FLOORS,
  MOOD_LAB_TEMPERATURES,
  MOOD_LAB_WALLS,
  STUDIO_CONFIG,
} from '../data/studioData';

export interface MoodSelection {
  wallId: string;
  floorId: string;
  fabricId: string;
  tempId: string;
}

export interface MoodboardSummary {
  studioName: string;
  tagline: string;
  wall: (typeof MOOD_LAB_WALLS)[number];
  floor: (typeof MOOD_LAB_FLOORS)[number];
  fabric: (typeof MOOD_LAB_FABRICS)[number];
  temperature: (typeof MOOD_LAB_TEMPERATURES)[number];
  lightHex: string;
  generatedDate: string;
  paletteCode: string;
}

/**
 * Maps architectural color temperature (2700K–5600K) to a warm/cool light tint hex.
 */
export function kelvinToHex(kelvin: number): string {
  const clamped = Math.max(2400, Math.min(6500, kelvin));
  const t = (clamped - 2700) / (5600 - 2700);
  // Warm amber (#FFCA8A) -> neutral cream (#FFF2E0) -> crisp daylight (#F4F7FF)
  const r = Math.round(255 - t * 11);
  const g = Math.round(202 + t * 45);
  const b = Math.round(138 + t * 117);
  const toHex = (n: number) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function buildMoodboardSummary(
  selection: MoodSelection,
  dateInput: Date = new Date(),
): MoodboardSummary {
  const wall = MOOD_LAB_WALLS.find((w) => w.id === selection.wallId) ?? MOOD_LAB_WALLS[0];
  const floor = MOOD_LAB_FLOORS.find((f) => f.id === selection.floorId) ?? MOOD_LAB_FLOORS[0];
  const fabric = MOOD_LAB_FABRICS.find((f) => f.id === selection.fabricId) ?? MOOD_LAB_FABRICS[0];
  const temperature =
    MOOD_LAB_TEMPERATURES.find((t) => t.id === selection.tempId) ?? MOOD_LAB_TEMPERATURES[1];

  const paletteCode = `AS-${wall.id.slice(0, 2).toUpperCase()}${floor.id.slice(0, 2).toUpperCase()}-${temperature.label}`;

  return {
    studioName: STUDIO_CONFIG.studioName,
    tagline: STUDIO_CONFIG.tagline,
    wall,
    floor,
    fabric,
    temperature,
    lightHex: kelvinToHex(temperature.kelvin),
    generatedDate: dateInput.toISOString().slice(0, 10),
    paletteCode,
  };
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Generates a self-contained SVG architectural moodboard specification sheet for download.
 */
export function buildMoodboardSvgMarkup(summary: MoodboardSummary): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="620" viewBox="0 0 960 620">
  <rect width="960" height="620" fill="#F4EFE8"/>
  <rect x="36" y="36" width="888" height="548" fill="none" stroke="#2A211B" stroke-opacity="0.22" stroke-width="1"/>
  <text x="68" y="92" font-family="Georgia, serif" font-size="30" fill="#2A211B">${escapeXml(summary.studioName)} — Material Specification</text>
  <text x="68" y="122" font-family="Arial, sans-serif" font-size="13" letter-spacing="2" fill="#6F6358">${escapeXml(summary.paletteCode)} · ${escapeXml(summary.generatedDate)} · ${escapeXml(summary.temperature.label)} (${escapeXml(summary.temperature.name)})</text>
  <line x1="68" y1="146" x2="892" y2="146" stroke="#2A211B" stroke-opacity="0.16" stroke-width="1"/>

  <rect x="68" y="182" width="184" height="220" fill="${escapeXml(summary.wall.hex)}" stroke="#2A211B" stroke-opacity="0.18"/>
  <text x="68" y="428" font-family="Arial, sans-serif" font-size="11" letter-spacing="1.5" fill="#6F6358">WALL PLASTER</text>
  <text x="68" y="452" font-family="Georgia, serif" font-size="20" fill="#2A211B">${escapeXml(summary.wall.name)}</text>
  <text x="68" y="474" font-family="Arial, sans-serif" font-size="12" fill="#5C4E43">${escapeXml(summary.wall.pigment)}</text>

  <rect x="280" y="182" width="184" height="220" fill="${escapeXml(summary.floor.hex)}" stroke="#2A211B" stroke-opacity="0.18"/>
  <text x="280" y="428" font-family="Arial, sans-serif" font-size="11" letter-spacing="1.5" fill="#6F6358">FLOORING</text>
  <text x="280" y="452" font-family="Georgia, serif" font-size="20" fill="#2A211B">${escapeXml(summary.floor.name)}</text>
  <text x="280" y="474" font-family="Arial, sans-serif" font-size="12" fill="#5C4E43">${escapeXml(summary.floor.finish)}</text>

  <rect x="492" y="182" width="184" height="220" fill="${escapeXml(summary.fabric.hex)}" stroke="#2A211B" stroke-opacity="0.18"/>
  <text x="492" y="428" font-family="Arial, sans-serif" font-size="11" letter-spacing="1.5" fill="#6F6358">UPHOLSTERY</text>
  <text x="492" y="452" font-family="Georgia, serif" font-size="20" fill="#2A211B">${escapeXml(summary.fabric.name)}</text>
  <text x="492" y="474" font-family="Arial, sans-serif" font-size="12" fill="#5C4E43">${escapeXml(summary.fabric.weave)}</text>

  <rect x="704" y="182" width="188" height="220" fill="${escapeXml(summary.lightHex)}" stroke="#2A211B" stroke-opacity="0.18"/>
  <text x="704" y="428" font-family="Arial, sans-serif" font-size="11" letter-spacing="1.5" fill="#6F6358">ILLUMINATION</text>
  <text x="704" y="452" font-family="Georgia, serif" font-size="20" fill="#2A211B">${escapeXml(summary.temperature.label)}</text>
  <text x="704" y="474" font-family="Arial, sans-serif" font-size="12" fill="#5C4E43">${escapeXml(summary.temperature.name)}</text>

  <line x1="68" y1="518" x2="892" y2="518" stroke="#2A211B" stroke-opacity="0.16" stroke-width="1"/>
  <text x="68" y="550" font-family="Georgia, serif" font-style="italic" font-size="16" fill="#5C4E43">"${escapeXml(summary.tagline)}" — ${escapeXml(STUDIO_CONFIG.city)}</text>
</svg>`;
}
