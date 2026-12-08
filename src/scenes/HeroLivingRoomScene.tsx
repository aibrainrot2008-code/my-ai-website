import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import {
  ArchedWindow,
  BoucleArmchair,
  BoucleSofa,
  BrassFloorLamp,
  FramedArtwork,
  SculptedOliveTree,
  TravertineCoffeeTable,
  WovenRug,
} from './ArchitecturalProps';
import { getOakFloorTexture } from './proceduralTextures';
import { StudioCanvas, StudioPostEffects } from './StudioEnvironment';
import { SmoothLightingRig } from './LightingRig';
import { useLighting } from '../context/LightingContext';
import { isSoftwareWebGL } from '../utils/webgl';

const _targetCam = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _wallA = new THREE.Color();
const _wallB = new THREE.Color();

function HeroCameraRig({
  pointerRef,
  gyroRef,
  reducedMotion,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  gyroRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const isSoftware = isSoftwareWebGL();
  useFrame(({ camera, clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = reducedMotion || isSoftware ? 0 : clock.getElapsedTime();
    const dollyX = Math.sin(t * 0.18) * 0.35;
    const dollyZ = Math.cos(t * 0.14) * 0.25;
    const px = pointerRef.current.x * 0.45 + gyroRef.current.x * 0.35;
    const py = pointerRef.current.y * 0.22 + gyroRef.current.y * 0.2;

    _targetCam.set(2.95 + dollyX + px, 1.85 - py, 4.95 + dollyZ);
    _targetLook.set(-0.2 + px * 0.25, 0.92 - py * 0.15, -0.3);

    if (isSoftware || reducedMotion) {
      camera.position.copy(_targetCam);
      camera.lookAt(_targetLook);
    } else {
      const alpha = 1 - Math.exp(-3.2 * dt);
      camera.position.lerp(_targetCam, alpha);
      camera.lookAt(_targetLook);
    }
  });

  return null;
}

function HeroRoomContents() {
  const { isDusk, tokens } = useLighting();
  const isSoftware = isSoftwareWebGL();
  const oakMap = useMemo(() => getOakFloorTexture(), []);
  const backWallRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const sideWallRef = useRef<THREE.MeshStandardMaterial | null>(null);

  useFrame((_, delta) => {
    const alpha = isSoftware ? 1 : 1 - Math.exp(-4.5 * Math.min(delta, 0.05));
    _wallA.set(isDusk ? '#574B40' : '#DDD1C0');
    _wallB.set(isDusk ? '#4C4137' : '#D4C7B4');
    if (backWallRef.current) backWallRef.current.color.lerp(_wallA, alpha);
    if (sideWallRef.current) sideWallRef.current.color.lerp(_wallB, alpha);
  });

  return (
    <group>
      <SmoothLightingRig fogRange={[9, 22]} shadowBounds={6} />

      {/* Wide-plank European oak flooring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[16, 16]} />
        <meshStandardMaterial map={oakMap} color="#DFD5C8" roughness={0.68} />
      </mesh>

      {/* Architectural limewash plaster corner walls */}
      <mesh position={[0, 2.2, -2.5]} receiveShadow>
        <boxGeometry args={[12, 4.4, 0.18]} />
        <meshStandardMaterial ref={backWallRef} color={isDusk ? '#574B40' : '#DDD1C0'} roughness={0.92} />
      </mesh>
      <mesh position={[-3.9, 2.2, 1.5]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[8.4, 4.4, 0.18]} />
        <meshStandardMaterial ref={sideWallRef} color={isDusk ? '#4C4137' : '#D4C7B4'} roughness={0.92} />
      </mesh>

      {/* Baseboard trim */}
      <mesh position={[0, 0.06, -2.39]} receiveShadow>
        <boxGeometry args={[11.8, 0.12, 0.04]} />
        <meshStandardMaterial color="#C8B9A3" roughness={0.75} />
      </mesh>

      {/* Woven rug */}
      <WovenRug position={[0.1, 0.02, 0.35]} size={[4.1, 2.9]} color="#CEC0AC" />

      {/* Curved ivory boucle sofa */}
      <BoucleSofa position={[-0.25, 0, -1.25]} rotation={[0, 0.04, 0]} fabricColor="#EAE2D5" />

      {/* Ribbed boucle accent armchair */}
      <BoucleArmchair position={[1.95, 0, 0.45]} rotation={[0, -0.78, 0]} fabricColor="#E5DDD0" />

      {/* Honed Roman travertine coffee table */}
      <TravertineCoffeeTable position={[-0.1, 0, 0.48]} rotation={[0, 0.03, 0]} />

      {/* Arched brass floor lamp */}
      <BrassFloorLamp
        position={[-2.25, 0, -1.2]}
        rotation={[0, 0.55, 0]}
        isEvening={isDusk}
        lightIntensity={tokens.lampIntensity}
        lightColor={tokens.lampColorHex}
      />

      {/* Tall arched window */}
      <ArchedWindow position={[2.2, 0, -2.38]} isEvening={isDusk} />

      {/* Sculpted olive tree in terracotta vessel */}
      <SculptedOliveTree position={[2.85, 0, -1.45]} scale={0.98} />

      {/* Framed minimalist canvas art */}
      <FramedArtwork position={[-0.25, 1.72, -2.38]} size={[1.35, 1.55]} />

      <StudioPostEffects />
    </group>
  );
}

export function HeroLivingRoomScene({
  inView,
  reducedMotion,
  pointerRef,
  gyroRef,
}: {
  inView: boolean;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  gyroRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  return (
    <StudioCanvas
      inView={inView}
      camera={{ position: [2.95, 1.85, 4.95], fov: 40 }}
      testId="hero-3d-canvas"
    >
      <HeroCameraRig pointerRef={pointerRef} gyroRef={gyroRef} reducedMotion={reducedMotion} />
      <HeroRoomContents />
    </StudioCanvas>
  );
}
