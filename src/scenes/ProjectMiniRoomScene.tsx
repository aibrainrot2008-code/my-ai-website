import React, { useMemo } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import {
  ArchedWindow,
  BoucleArmchair,
  BoucleSofa,
  BrassFloorLamp,
  DiningSet,
  FramedArtwork,
  PlatformBed,
  SculptedOliveTree,
  SculptedPendant,
  StudyDeskGroup,
  TravertineCoffeeTable,
  WovenRug,
} from './ArchitecturalProps';
import { getFloorTextureById, getTravertineTexture } from './proceduralTextures';
import { StudioCanvas } from './StudioEnvironment';
import { SmoothLightingRig } from './LightingRig';
import { useLighting } from '../context/LightingContext';
import type { ProjectItem } from '../data/studioData';
import { isSoftwareWebGL } from '../utils/webgl';

function KitchenIslandModel() {
  const travertineMap = useMemo(() => getTravertineTexture(), []);
  return (
    <group position={[0, 0, 0]}>
      {/* Monolithic Calacatta / stone island */}
      <mesh position={[0, 0.46, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.92, 1.05]} />
        <meshStandardMaterial map={travertineMap} color="#F2ECE5" roughness={0.38} />
      </mesh>
      {/* Brass architectural faucet */}
      <mesh position={[0.45, 1.06, 0.15]} castShadow>
        <cylinderGeometry args={[0.02, 0.024, 0.28, 12]} />
        <meshStandardMaterial color="#B08D57" metalness={0.94} roughness={0.2} />
      </mesh>
      {/* Fluted walnut tall cabinetry wall */}
      <mesh position={[0, 1.45, -1.6]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 2.9, 0.65]} />
        <meshStandardMaterial color="#4D3729" roughness={0.62} />
      </mesh>
      {/* Walnut counter stools */}
      {[-0.55, 0.55].map((x, idx) => (
        <group key={idx} position={[x, 0, 1.05]}>
          <mesh position={[0, 0.64, 0]} castShadow>
            <boxGeometry args={[0.4, 0.06, 0.36]} />
            <meshStandardMaterial color="#4D3729" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.32, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.06, 0.64, 12]} />
            <meshStandardMaterial color="#3B2A1E" roughness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function MiniRoomContents({ project }: { project: ProjectItem }) {
  const { isDusk } = useLighting();
  const isSoftware = isSoftwareWebGL();
  const { invalidate } = useThree();
  const { wallColor, floorTone, furnitureColor, layoutType } = project.roomPreset;
  const floorTex = useMemo(() => getFloorTextureById(floorTone), [floorTone]);

  return (
    <group>
      <SmoothLightingRig keyPosition={[4, 5.5, 4]} shadowBounds={5} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[7.2, 7.2]} />
        <meshStandardMaterial map={floorTex} color="#E6DDD1" roughness={0.6} />
      </mesh>

      <mesh position={[0, 1.75, -2.35]} receiveShadow>
        <boxGeometry args={[6.4, 3.5, 0.14]} />
        <meshStandardMaterial color={wallColor} roughness={0.92} />
      </mesh>
      <mesh position={[-3.15, 1.75, 0.4]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[5.6, 3.5, 0.14]} />
        <meshStandardMaterial color={wallColor} roughness={0.92} />
      </mesh>

      {layoutType === 'living' && (
        <>
          <WovenRug position={[0, 0.02, 0.2]} size={[3.4, 2.3]} color="#CFC1AE" />
          <BoucleSofa position={[-0.2, 0, -1.1]} fabricColor={furnitureColor} />
          <TravertineCoffeeTable position={[0, 0, 0.45]} />
          <BoucleArmchair position={[1.6, 0, 0.35]} rotation={[0, -0.7, 0]} fabricColor={furnitureColor} />
          <ArchedWindow position={[1.8, 0, -2.25]} isEvening={isDusk} />
          <SculptedOliveTree position={[-2.2, 0, 0.9]} scale={0.85} />
        </>
      )}

      {layoutType === 'bedroom' && (
        <>
          <WovenRug position={[0, 0.02, 0.25]} size={[3.5, 2.5]} />
          <PlatformBed position={[0, 0, -0.8]} />
          <BrassFloorLamp position={[1.8, 0, -1.1]} rotation={[0, -0.6, 0]} isEvening={isDusk} />
          <ArchedWindow position={[-1.9, 0, -2.25]} isEvening={isDusk} />
        </>
      )}

      {layoutType === 'kitchen' && (
        <>
          <KitchenIslandModel />
          <SculptedPendant position={[0, 2.4, 0.2]} scale={0.65} />
        </>
      )}

      {layoutType === 'office' && (
        <>
          <WovenRug position={[0, 0.02, 0.25]} size={[3.1, 2.2]} color="#D7C8B5" />
          <StudyDeskGroup position={[0, 0, -0.45]} />
          <ArchedWindow position={[2.0, 0, -2.25]} isEvening={isDusk} />
        </>
      )}

      {layoutType === 'lobby' && (
        <>
          <WovenRug position={[0, 0.02, 0.25]} size={[3.6, 2.4]} color="#DDD4C6" />
          <BoucleSofa position={[-0.3, 0, -0.8]} fabricColor={furnitureColor} />
          <TravertineCoffeeTable position={[0.2, 0, 0.55]} />
          <SculptedPendant position={[0, 2.4, 0]} scale={0.85} />
          <SculptedOliveTree position={[2.1, 0, -1.2]} scale={0.92} />
        </>
      )}

      {layoutType === 'restaurant' && (
        <>
          <DiningSet position={[0, 0, -0.15]} isEvening={isDusk} />
          <FramedArtwork position={[0, 1.65, -2.25]} size={[1.4, 1.1]} />
          <BrassFloorLamp position={[-2.1, 0, -1.2]} isEvening={isDusk} lightIntensity={2.8} />
        </>
      )}

      <OrbitControls
        enablePan={false}
        minDistance={2.8}
        maxDistance={7.5}
        minPolarAngle={0.45}
        maxPolarAngle={Math.PI / 2 - 0.1}
        enableDamping={!isSoftware}
        onChange={() => invalidate()}
      />
    </group>
  );
}

export function ProjectMiniRoomScene({ project }: { project: ProjectItem }) {
  return (
    <StudioCanvas
      inView={true}
      camera={{ position: [3.1, 2.0, 4.2], fov: 42 }}
      testId="case-study-3d-canvas"
    >
      <MiniRoomContents project={project} />
    </StudioCanvas>
  );
}
