import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { SculptedPendant } from './ArchitecturalProps';
import { StudioCanvas } from './StudioEnvironment';
import { SmoothLightingRig } from './LightingRig';
import { useLighting } from '../context/LightingContext';
import { isSoftwareWebGL } from '../utils/webgl';

function RotatingSculpture({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const { mode } = useLighting();
  const groupRef = useRef<THREE.Group | null>(null);
  const { invalidate } = useThree();
  const isSoftware = isSoftwareWebGL();

  useFrame(({ clock }, delta) => {
    const g = groupRef.current;
    if (!g) return;
    if (isSoftware) {
      g.rotation.y = scrollProgressRef.current * Math.PI * 1.4 + 0.4;
      return;
    }
    const targetRot = scrollProgressRef.current * Math.PI * 1.6 + clock.getElapsedTime() * 0.22;
    g.rotation.y += (targetRot - g.rotation.y) * Math.min(1, delta * 5);
  });

  React.useEffect(() => {
    invalidate();
  }, [mode, invalidate]);

  return (
    <group>
      <SmoothLightingRig castShadows={false} keyPosition={[3, 4, 3]} />
      <pointLight position={[-2, 1.5, 2]} intensity={1.2} color="#D4B27C" />
      <group ref={groupRef} position={[0, -0.08, 0]}>
        <SculptedPendant scale={1.35} />
      </group>
    </group>
  );
}

export function AboutSculptureScene({
  scrollProgressRef,
  inView,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
  inView: boolean;
}) {
  return (
    <StudioCanvas
      inView={inView}
      camera={{ position: [0, 0.25, 2.5], fov: 38 }}
      shadows={false}
      testId="about-3d-canvas"
    >
      <RotatingSculpture scrollProgressRef={scrollProgressRef} />
    </StudioCanvas>
  );
}
