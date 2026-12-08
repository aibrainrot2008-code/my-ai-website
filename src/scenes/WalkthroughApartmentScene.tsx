import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import {
  ArchedWindow,
  BoucleArmchair,
  BoucleSofa,
  BrassFloorLamp,
  DiningSet,
  FramedArtwork,
  PlatformBed,
  SculptedOliveTree,
  StudyDeskGroup,
  TravertineCoffeeTable,
  WovenRug,
} from './ArchitecturalProps';
import { getOakFloorTexture } from './proceduralTextures';
import { StudioCanvas } from './StudioEnvironment';
import { SmoothLightingRig } from './LightingRig';
import { useLighting } from '../context/LightingContext';
import { WALKTHROUGH_ROOMS } from '../data/studioData';
import { interpolateWalkthroughState } from '../utils/walkthroughMath';
import { isSoftwareWebGL } from '../utils/webgl';

const _pos = new THREE.Vector3();
const _target = new THREE.Vector3();
const _currentLook = new THREE.Vector3(0, 0.85, 0);
const _wallTarget = new THREE.Color();

function WalkthroughCameraController({
  progressRef,
  activeRoomIndex,
}: {
  progressRef: React.MutableRefObject<number>;
  activeRoomIndex: number;
}) {
  const { invalidate } = useThree();
  const isSoftware = isSoftwareWebGL();

  React.useEffect(() => {
    invalidate();
  }, [activeRoomIndex, invalidate]);

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const interp = interpolateWalkthroughState(progressRef.current, WALKTHROUGH_ROOMS);
    _pos.set(...interp.cameraPosition);
    _target.set(...interp.cameraTarget);

    if (isSoftware) {
      camera.position.copy(_pos);
      camera.lookAt(_target);
    } else {
      const alpha = 1 - Math.exp(-5.5 * dt);
      camera.position.lerp(_pos, alpha);
      _currentLook.lerp(_target, alpha);
      camera.lookAt(_currentLook);
    }
  });

  return null;
}

function WalkthroughContents({ activeRoomIndex }: { activeRoomIndex: number }) {
  const { isDusk, tokens } = useLighting();
  const isSoftware = isSoftwareWebGL();
  const wallMatRef = useRef<THREE.MeshStandardMaterial | null>(null);

  const oakMap = useMemo(() => {
    const tex = getOakFloorTexture().clone();
    tex.repeat.set(9, 3);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useFrame((_, delta) => {
    if (!wallMatRef.current) return;
    const alpha = isSoftware ? 1 : 1 - Math.exp(-4.5 * Math.min(delta, 0.05));
    _wallTarget.set(isDusk ? '#574B40' : '#EFE8DD');
    wallMatRef.current.color.lerp(_wallTarget, alpha);
  });

  return (
    <group>
      <SmoothLightingRig keyPosition={[8, 7, 5]} shadowBounds={14} fogRange={[11, 28]} />

      {/* Continuous apartment floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[9, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 10]} />
        <meshStandardMaterial map={oakMap} color="#DFD5C8" roughness={0.68} />
      </mesh>

      {/* Continuous rear architectural wall */}
      <mesh position={[9, 2.1, -2.6]} receiveShadow>
        <boxGeometry args={[28, 4.2, 0.2]} />
        <meshStandardMaterial ref={wallMatRef} color={isDusk ? '#574B40' : '#EFE8DD'} roughness={0.92} />
      </mesh>

      {/* Subtle architectural threshold pillars separating the 4 rooms */}
      {[3.1, 9.2, 15.2].map((x, idx) => (
        <group key={idx} position={[x, 0, -1.2]}>
          <mesh position={[0, 2.1, -1.0]} castShadow receiveShadow>
            <boxGeometry args={[0.35, 4.2, 0.9]} />
            <meshStandardMaterial color={isDusk ? '#4D4238' : '#E3D9CB'} roughness={0.9} />
          </mesh>
          <mesh position={[0, 3.65, 0.5]} castShadow>
            <boxGeometry args={[0.35, 1.1, 3.2]} />
            <meshStandardMaterial color={isDusk ? '#4D4238' : '#E3D9CB'} roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* ROOM 1: Living Pavilion (x ≈ 0) */}
      <group position={[0, 0, 0]}>
        <WovenRug position={[0, 0.02, 0.25]} size={[3.6, 2.6]} color="#CFC1AE" />
        <BoucleSofa position={[-0.2, 0, -1.25]} fabricColor="#EAE2D5" />
        <TravertineCoffeeTable position={[0.1, 0, 0.45]} />
        <BoucleArmchair position={[1.7, 0, 0.3]} rotation={[0, -0.75, 0]} fabricColor="#E5DDD0" />
        <BrassFloorLamp
          position={[-2.0, 0, -1.2]}
          isEvening={isDusk}
          lightIntensity={isDusk ? 3.8 : 0.9}
          lightColor={tokens.lampColorHex}
        />
        <ArchedWindow position={[1.9, 0, -2.48]} isEvening={isDusk} />
        <SculptedOliveTree position={[-2.35, 0, 0.85]} scale={0.88} />
      </group>

      {/* ROOM 2: Dining Gallery (x ≈ 6.2) */}
      <group position={[6.2, 0, 0]}>
        <WovenRug position={[0, 0.02, -0.25]} size={[3.4, 2.5]} color="#D6C9B6" />
        <DiningSet position={[0, 0, -0.35]} isEvening={isDusk} />
        <FramedArtwork position={[0, 1.68, -2.47]} size={[1.6, 1.2]} />
        <SculptedOliveTree position={[2.1, 0, -1.6]} scale={0.85} />
      </group>

      {/* ROOM 3: Primary Sanctuary Bedroom (x ≈ 12.4) */}
      <group position={[12.4, 0, 0]}>
        <WovenRug position={[0, 0.02, 0.2]} size={[3.8, 2.8]} color="#CFC1AE" />
        <PlatformBed position={[0, 0, -0.8]} />
        <ArchedWindow position={[-2.0, 0, -2.48]} isEvening={isDusk} />
        <BrassFloorLamp
          position={[1.85, 0, -1.2]}
          rotation={[0, -0.6, 0]}
          isEvening={isDusk}
          lightIntensity={isDusk ? 3.2 : 0.8}
          lightColor={tokens.lampColorHex}
        />
      </group>

      {/* ROOM 4: Private Study (x ≈ 18.4) */}
      <group position={[18.4, 0, 0]}>
        <WovenRug position={[0, 0.02, 0.2]} size={[3.2, 2.3]} color="#CEC0AC" />
        <StudyDeskGroup position={[0, 0, -0.45]} />
        <ArchedWindow position={[2.1, 0, -2.48]} isEvening={isDusk} />
      </group>

      {/* Brass Hotspot Pin Markers */}
      {WALKTHROUGH_ROOMS.map((room, idx) => {
        const active = idx === activeRoomIndex;
        return (
          <group key={room.id} position={room.hotspotPosition}>
            <mesh>
              <sphereGeometry args={[active ? 0.075 : 0.045, 16, 16]} />
              <meshStandardMaterial
                color="#B08D57"
                emissive="#D4B27C"
                emissiveIntensity={active ? 1.4 : 0.35}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function WalkthroughApartmentScene({
  progressRef,
  activeRoomIndex,
  inView,
}: {
  progressRef: React.MutableRefObject<number>;
  activeRoomIndex: number;
  inView: boolean;
}) {
  return (
    <StudioCanvas
      inView={inView}
      camera={{ position: [3.2, 2.05, 4.4], fov: 42 }}
      testId="walkthrough-3d-canvas"
    >
      <WalkthroughCameraController progressRef={progressRef} activeRoomIndex={activeRoomIndex} />
      <WalkthroughContents activeRoomIndex={activeRoomIndex} />
    </StudioCanvas>
  );
}
