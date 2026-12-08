import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import {
  BoucleArmchair,
  SculptedPendant,
  TravertineBasin,
} from './ArchitecturalProps';
import { StudioCanvas } from './StudioEnvironment';
import { SmoothLightingRig } from './LightingRig';
import { useLighting } from '../context/LightingContext';
import type { ServiceItem } from '../data/studioData';
import { isSoftwareWebGL } from '../utils/webgl';

function ArchitecturalElevationMini() {
  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 0.04, 0]} castShadow>
        <boxGeometry args={[1.35, 0.08, 0.95]} />
        <meshStandardMaterial color="#D8CBB8" roughness={0.65} />
      </mesh>
      <mesh position={[-0.35, 0.5, -0.15]} castShadow>
        <boxGeometry args={[0.45, 0.85, 0.45]} />
        <meshStandardMaterial color="#EFE8DD" roughness={0.8} />
      </mesh>
      <mesh position={[0.3, 0.35, 0.1]} castShadow>
        <boxGeometry args={[0.52, 0.55, 0.48]} />
        <meshStandardMaterial color="#B08D57" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function CeramicVesselMini() {
  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 0.28, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.16, 0.54, 28]} />
        <meshStandardMaterial color="#D8CBB8" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.62, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.16, 0.18, 24]} />
        <meshStandardMaterial color="#C8B69F" roughness={0.84} />
      </mesh>
      <mesh position={[0.32, 0.18, 0.15]} castShadow>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#6B705C" roughness={0.85} />
      </mesh>
    </group>
  );
}

function PreviewSubject({ objectType }: { objectType: ServiceItem['previewObject'] }) {
  const { mode } = useLighting();
  const ref = useRef<THREE.Group | null>(null);
  const { invalidate } = useThree();
  const isSoftware = isSoftwareWebGL();

  React.useEffect(() => {
    invalidate();
  }, [objectType, mode, invalidate]);

  useFrame((_, delta) => {
    if (ref.current && !isSoftware) {
      ref.current.rotation.y += delta * 0.55;
    }
  });

  return (
    <group>
      <SmoothLightingRig castShadows={false} keyPosition={[3, 4, 3]} />
      <group ref={ref} position={[0, -0.45, 0]} rotation={[0.1, 0.45, 0]}>
        {objectType === 'armchair' && <BoucleArmchair scale={1.1} />}
        {objectType === 'pendant' && <SculptedPendant position={[0, 0.55, 0]} scale={0.95} />}
        {objectType === 'basin' && <TravertineBasin />}
        {objectType === 'vessel' && <CeramicVesselMini />}
        {objectType === 'elevation' && <ArchitecturalElevationMini />}
      </group>
    </group>
  );
}

export function ServicePreviewScene({
  objectType,
}: {
  objectType: ServiceItem['previewObject'];
}) {
  return (
    <StudioCanvas
      inView={true}
      camera={{ position: [0, 0.65, 2.35], fov: 36 }}
      shadows={false}
      testId="service-preview-3d-canvas"
    >
      <PreviewSubject objectType={objectType} />
    </StudioCanvas>
  );
}
