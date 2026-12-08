import React, { useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { computeFloorPlanPhase } from '../utils/walkthroughMath';
import { StudioCanvas } from './StudioEnvironment';
import { SmoothLightingRig } from './LightingRig';
import { useLighting } from '../context/LightingContext';
import { isSoftwareWebGL } from '../utils/webgl';

function FloorPlanModel({ activeStep }: { activeStep: number }) {
  const { isDusk } = useLighting();
  const isSoftware = isSoftwareWebGL();
  const { invalidate } = useThree();
  const phase = computeFloorPlanPhase(activeStep);

  const perimeterRef = useRef<THREE.Group | null>(null);
  const partitionsRef = useRef<THREE.Group | null>(null);
  const furnitureRef = useRef<THREE.Group | null>(null);
  const lightRef = useRef<THREE.PointLight | null>(null);

  React.useEffect(() => {
    invalidate();
  }, [activeStep, isDusk, invalidate]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const alpha = isSoftware ? 1 : 1 - Math.exp(-6.5 * dt);

    if (perimeterRef.current) {
      perimeterRef.current.scale.y += (phase.perimeterScaleY - perimeterRef.current.scale.y) * alpha;
    }
    if (partitionsRef.current) {
      partitionsRef.current.scale.y += (phase.partitionsScaleY - partitionsRef.current.scale.y) * alpha;
    }
    if (furnitureRef.current) {
      const targetY = phase.furnitureProgress > 0.5 ? 0 : 1.4;
      const targetScale = phase.furnitureProgress > 0.5 ? 1 : 0.001;
      furnitureRef.current.position.y += (targetY - furnitureRef.current.position.y) * alpha;
      const s = furnitureRef.current.scale.x + (targetScale - furnitureRef.current.scale.x) * alpha;
      furnitureRef.current.scale.setScalar(s);
    }
    if (lightRef.current) {
      const targetInt = phase.lightsActive ? 3.2 : 0;
      lightRef.current.intensity += (targetInt - lightRef.current.intensity) * alpha;
    }
  });

  return (
    <group>
      <SmoothLightingRig keyPosition={[5, 8, 5]} shadowBounds={5} />

      {/* Drafted Architectural Plinth & Grid */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[6.4, 0.1, 4.8]} />
        <meshStandardMaterial color={isDusk ? '#2B221C' : '#F4EFE8'} roughness={0.85} />
      </mesh>
      <gridHelper args={[6.2, 16, '#B08D57', isDusk ? '#3F342C' : '#D2C6B5']} position={[0, 0.01, 0]} />

      {/* Phase 2: Perimeter Walls Extrude */}
      <group ref={perimeterRef} scale={[1, phase.perimeterScaleY, 1]}>
        <mesh position={[0, 0.55, -2.0]} castShadow receiveShadow>
          <boxGeometry args={[5.4, 1.1, 0.14]} />
          <meshStandardMaterial color="#E5DDD0" roughness={0.9} />
        </mesh>
        <mesh position={[-2.63, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.14, 1.1, 4.14]} />
          <meshStandardMaterial color="#E5DDD0" roughness={0.9} />
        </mesh>
        <mesh position={[2.63, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.14, 1.1, 4.14]} />
          <meshStandardMaterial color="#E5DDD0" roughness={0.9} />
        </mesh>
        <mesh position={[-1.4, 0.55, 2.0]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 1.1, 0.14]} />
          <meshStandardMaterial color="#E5DDD0" roughness={0.9} />
        </mesh>
      </group>

      {/* Phase 3: Interior Partitions & Arches */}
      <group ref={partitionsRef} scale={[1, phase.partitionsScaleY, 1]}>
        <mesh position={[0.25, 0.55, -0.7]} castShadow receiveShadow>
          <boxGeometry args={[0.12, 1.1, 2.5]} />
          <meshStandardMaterial color="#D8CBB8" roughness={0.85} />
        </mesh>
        <mesh position={[1.45, 0.55, 0.1]} castShadow receiveShadow>
          <boxGeometry args={[2.3, 1.1, 0.12]} />
          <meshStandardMaterial color="#D8CBB8" roughness={0.85} />
        </mesh>
      </group>

      {/* Phase 4: Bespoke Furniture Drops In */}
      <group
        ref={furnitureRef}
        position={[0, phase.furnitureProgress > 0.5 ? 0 : 1.4, 0]}
        scale={phase.furnitureProgress > 0.5 ? 1 : 0.001}
      >
        <mesh position={[-1.3, 0.24, -1.25]} castShadow>
          <boxGeometry args={[1.6, 0.46, 0.68]} />
          <meshStandardMaterial color="#F2ECE2" roughness={0.92} />
        </mesh>
        <mesh position={[-1.3, 0.16, -0.2]} castShadow>
          <boxGeometry args={[0.95, 0.28, 0.52]} />
          <meshStandardMaterial color="#D8CBB8" roughness={0.6} />
        </mesh>
        <mesh position={[-1.25, 0.34, 1.1]} castShadow>
          <boxGeometry args={[1.4, 0.08, 0.72]} />
          <meshStandardMaterial color="#594333" roughness={0.6} />
        </mesh>
        <mesh position={[1.45, 0.2, -1.1]} castShadow>
          <boxGeometry args={[1.3, 0.38, 1.45]} />
          <meshStandardMaterial color="#EAE3D8" roughness={0.92} />
        </mesh>
        <mesh position={[1.45, 0.34, 1.15]} castShadow>
          <boxGeometry args={[1.25, 0.08, 0.58]} />
          <meshStandardMaterial color="#B08D57" metalness={0.65} roughness={0.35} />
        </mesh>
      </group>

      {/* Phase 5: Warm Architectural Handover Illumination */}
      <pointLight
        ref={lightRef}
        position={[-1.2, 1.6, -0.4]}
        color="#FFD699"
        intensity={phase.lightsActive ? 3.2 : 0}
        distance={7}
      />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={0.45}
        maxPolarAngle={Math.PI / 2 - 0.15}
        enableDamping={!isSoftware}
        onChange={() => invalidate()}
      />
    </group>
  );
}

export function ProcessFloorPlanScene({
  activeStep,
  inView,
}: {
  activeStep: number;
  inView: boolean;
}) {
  return (
    <StudioCanvas
      inView={inView}
      camera={{ position: [4.2, 4.4, 5.2], fov: 38 }}
      testId="process-3d-canvas"
    >
      <FloorPlanModel activeStep={activeStep} />
    </StudioCanvas>
  );
}
