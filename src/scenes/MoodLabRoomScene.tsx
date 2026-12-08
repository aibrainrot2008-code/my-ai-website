import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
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
import { getFloorTextureById } from './proceduralTextures';
import { StudioCanvas } from './StudioEnvironment';
import { SmoothLightingRig } from './LightingRig';
import { useLighting } from '../context/LightingContext';
import { isSoftwareWebGL } from '../utils/webgl';

const _targetColor = new THREE.Color();

function MoodLabContents({
  wallHex,
  floorId,
  fabricHex,
  lightHex,
  kelvin,
}: {
  wallHex: string;
  floorId: 'oak' | 'marble' | 'terrazzo' | 'concrete';
  fabricHex: string;
  lightHex: string;
  kelvin: number;
}) {
  const { isDusk } = useLighting();
  const isSoftware = isSoftwareWebGL();
  const { invalidate } = useThree();
  const wallMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const sideWallMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  const floorTex = useMemo(() => getFloorTextureById(floorId), [floorId]);

  React.useEffect(() => {
    invalidate();
  }, [wallHex, floorId, fabricHex, lightHex, kelvin, isDusk, invalidate]);

  useFrame((_, delta) => {
    const alpha = isSoftware ? 1 : 1 - Math.exp(-6 * Math.min(delta, 0.05));
    _targetColor.set(wallHex);
    if (wallMatRef.current) wallMatRef.current.color.lerp(_targetColor, alpha);
    if (sideWallMatRef.current) sideWallMatRef.current.color.lerp(_targetColor, alpha);
  });

  const warmFactor = 1 - (kelvin - 2700) / (5600 - 2700);
  const lampIntensity = isDusk ? 4.8 : 0.9 + warmFactor * 1.4;

  return (
    <group>
      <SmoothLightingRig keyPosition={[4.2, 5.5, 4.0]} overrideKeyColor={lightHex} />

      {/* Customizable Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial map={floorTex} color="#E6DDD1" roughness={floorId === 'oak' ? 0.65 : 0.48} />
      </mesh>

      {/* Customizable Plaster Walls */}
      <mesh position={[0, 2.0, -2.4]} receiveShadow>
        <boxGeometry args={[7.4, 4.0, 0.16]} />
        <meshStandardMaterial ref={wallMatRef} color={wallHex} roughness={0.92} />
      </mesh>
      <mesh position={[-3.6, 2.0, 0.8]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[6.6, 4.0, 0.16]} />
        <meshStandardMaterial ref={sideWallMatRef} color={wallHex} roughness={0.92} />
      </mesh>

      <WovenRug position={[0, 0.02, 0.35]} size={[3.6, 2.4]} color="#CFC1AE" />
      <BoucleSofa position={[-0.2, 0, -1.1]} fabricColor={fabricHex} />
      <BoucleArmchair position={[1.85, 0, 0.45]} rotation={[0, -0.8, 0]} fabricColor={fabricHex} />
      <TravertineCoffeeTable position={[0, 0, 0.55]} />
      <BrassFloorLamp
        position={[-2.2, 0, -1.1]}
        rotation={[0, 0.5, 0]}
        isEvening={isDusk || kelvin <= 3500}
        lightIntensity={lampIntensity}
        lightColor={lightHex}
      />
      <ArchedWindow position={[2.0, 0, -2.3]} isEvening={isDusk} />
      <SculptedOliveTree position={[-2.5, 0, 1.3]} scale={0.85} />
      <FramedArtwork position={[-0.2, 1.68, -2.29]} size={[1.25, 1.4]} />

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={3.2}
        maxDistance={8.5}
        minPolarAngle={0.45}
        maxPolarAngle={Math.PI / 2 - 0.08}
        enableDamping={!isSoftware}
        dampingFactor={0.07}
        target={[0, 0.85, -0.2]}
        onChange={() => invalidate()}
      />
    </group>
  );
}

export function MoodLabRoomScene({
  wallHex,
  floorId,
  fabricHex,
  lightHex,
  kelvin,
  inView,
}: {
  wallHex: string;
  floorId: 'oak' | 'marble' | 'terrazzo' | 'concrete';
  fabricHex: string;
  lightHex: string;
  kelvin: number;
  inView: boolean;
}) {
  return (
    <StudioCanvas
      inView={inView}
      camera={{ position: [3.2, 2.0, 4.6], fov: 40 }}
      testId="moodlab-3d-canvas"
    >
      <MoodLabContents
        wallHex={wallHex}
        floorId={floorId}
        fabricHex={fabricHex}
        lightHex={lightHex}
        kelvin={kelvin}
      />
    </StudioCanvas>
  );
}
