import React, { useEffect } from 'react';
import * as THREE from 'three';
import { Canvas, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { isSoftwareWebGL } from '../utils/webgl';
import { useLighting } from '../context/LightingContext';

/**
 * Generates a zero-dependency studio IBL environment map via RoomEnvironment + PMREMGenerator
 * on every device so brushed brass, glass, and stone render with realistic specular depth.
 */
export function StudioEnvironment() {
  const { gl, scene } = useThree();
  const { tokens } = useLighting();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const renderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = renderTarget.texture;
    scene.environmentIntensity = tokens.environmentIntensity;
    roomEnv.dispose();
    pmremGenerator.dispose();

    return () => {
      scene.environment = null;
      renderTarget.dispose();
    };
  }, [gl, scene]);

  return null;
}

/**
 * GPU-only subtle cinematic Bloom & Vignette postprocessing.
 * Skipped automatically on software WebGL (SwiftShader/llvmpipe) to keep rendering crisp and responsive.
 */
export function StudioPostEffects() {
  const { isDusk } = useLighting();
  const isSoftware = isSoftwareWebGL();
  if (isSoftware) return null;

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={isDusk ? 0.45 : 0.18}
        luminanceThreshold={0.85}
        luminanceSmoothing={0.25}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.18} darkness={isDusk ? 0.55 : 0.32} />
    </EffectComposer>
  );
}

interface StudioCanvasProps {
  children: React.ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov?: number };
  shadows?: boolean;
  inView?: boolean;
  forceFrameloop?: 'always' | 'demand';
  testId?: string;
}

export function StudioCanvas({
  children,
  className = 'w-full h-full',
  camera = { position: [4, 2.2, 5.5], fov: 42 },
  shadows = true,
  inView = true,
  forceFrameloop,
  testId,
}: StudioCanvasProps) {
  const isSoftware = isSoftwareWebGL();
  const frameloop: 'always' | 'demand' | 'never' = !inView
    ? 'never'
    : forceFrameloop ?? (isSoftware ? 'demand' : 'always');

  return (
    <div className={className} data-testid={testId}>
      <Canvas
        shadows={shadows && !isSoftware}
        dpr={isSoftware ? 1 : [1, 1.75]}
        frameloop={frameloop}
        camera={{ position: camera.position, fov: camera.fov ?? 42, near: 0.1, far: 80 }}
        gl={{
          antialias: !isSoftware,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.92,
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
          });
        }}
      >
        <StudioEnvironment />
        {children}
      </Canvas>
    </div>
  );
}
