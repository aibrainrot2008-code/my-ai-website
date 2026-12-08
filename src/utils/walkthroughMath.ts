import type { WalkthroughRoom } from '../data/studioData';

export interface WalkthroughInterpolation {
  activeRoomIndex: number;
  segmentT: number;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  hotspotOpacity: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Maps normalized scroll progress [0, 1] across a continuous multi-room 3D apartment path.
 */
export function interpolateWalkthroughState(
  progress: number,
  rooms: WalkthroughRoom[],
): WalkthroughInterpolation {
  if (rooms.length === 0) {
    return {
      activeRoomIndex: 0,
      segmentT: 0,
      cameraPosition: [0, 2, 5],
      cameraTarget: [0, 1, 0],
      hotspotOpacity: 1,
    };
  }

  const clamped = Math.max(0, Math.min(1, progress));
  const maxIdx = rooms.length - 1;
  const scaled = clamped * maxIdx;
  const idx = Math.min(maxIdx - 1, Math.floor(scaled));
  const rawT = maxIdx === 0 ? 0 : scaled - idx;
  const easedT = smoothstep(rawT);

  const from = rooms[idx];
  const to = rooms[Math.min(maxIdx, idx + 1)];

  const nearestRoomIndex = Math.round(scaled);
  const distFromAnchor = Math.abs(scaled - nearestRoomIndex);
  const hotspotOpacity = Math.max(0, Math.min(1, 1 - distFromAnchor * 2.4));

  return {
    activeRoomIndex: nearestRoomIndex,
    segmentT: easedT,
    cameraPosition: [
      lerp(from.cameraPosition[0], to.cameraPosition[0], easedT),
      lerp(from.cameraPosition[1], to.cameraPosition[1], easedT),
      lerp(from.cameraPosition[2], to.cameraPosition[2], easedT),
    ],
    cameraTarget: [
      lerp(from.cameraTarget[0], to.cameraTarget[0], easedT),
      lerp(from.cameraTarget[1], to.cameraTarget[1], easedT),
      lerp(from.cameraTarget[2], to.cameraTarget[2], easedT),
    ],
    hotspotOpacity,
  };
}

export interface FloorPlanPhase {
  gridVisible: boolean;
  perimeterScaleY: number;
  partitionsScaleY: number;
  furnitureProgress: number;
  lightsActive: boolean;
}

/**
 * Computes progressive architectural extrusion targets for the 5 Process steps (0..4).
 */
export function computeFloorPlanPhase(activeStepIndex: number): FloorPlanPhase {
  const step = Math.max(0, Math.min(4, Math.floor(activeStepIndex)));
  return {
    gridVisible: true,
    perimeterScaleY: step >= 1 ? 1 : 0.04,
    partitionsScaleY: step >= 2 ? 1 : 0.02,
    furnitureProgress: step >= 3 ? 1 : 0,
    lightsActive: step >= 4,
  };
}
