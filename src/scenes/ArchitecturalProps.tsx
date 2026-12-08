import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import {
  getBoucleTexture,
  getCanvasArtTexture,
  getOakFloorTexture,
  getTravertineTexture,
} from './proceduralTextures';

/**
 * ---------------------------------------------------------------------------
 * PROCEDURAL ARCHITECTURAL FURNITURE & PROP MODULES
 * ---------------------------------------------------------------------------
 * Every component below is built as a multi-part THREE.Group (3–12 parts)
 * with grounded bottom-center pivots (y = 0) and distinct PBR roughness/metalness.
 *
 * GLB SWAP GUIDE:
 * To replace any procedural piece with a custom .glb asset:
 *   import { useGLTF } from '@react-three/drei';
 *   const { scene } = useGLTF('/models/your-asset.glb');
 *   return <primitive object={scene.clone()} position={position} ... />;
 * ---------------------------------------------------------------------------
 */

export function BoucleSofa({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  fabricColor = '#F2ECE2',
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  fabricColor?: string;
}) {
  const boucleMap = useMemo(() => getBoucleTexture(), []);

  return (
    // GLB SWAP POINT: Replace <group> with <primitive object={sofaGltf.scene} />
    <group position={position} rotation={rotation}>
      {/* Recessed espresso oak plinth */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.52, 0.1, 0.94]} />
        <meshStandardMaterial color="#3A2D23" roughness={0.62} metalness={0.05} />
      </mesh>
      {/* Main deep seat deck */}
      <mesh position={[0, 0.24, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[2.6, 0.28, 1.0]} />
        <meshStandardMaterial map={boucleMap} color={fabricColor} roughness={0.94} />
      </mesh>
      {/* Left & Right tactile seat cushions */}
      <mesh position={[-0.63, 0.42, 0.08]} castShadow receiveShadow>
        <boxGeometry args={[1.22, 0.12, 0.88]} />
        <meshStandardMaterial map={boucleMap} color={fabricColor} roughness={0.95} />
      </mesh>
      <mesh position={[0.63, 0.42, 0.08]} castShadow receiveShadow>
        <boxGeometry args={[1.22, 0.12, 0.88]} />
        <meshStandardMaterial map={boucleMap} color={fabricColor} roughness={0.95} />
      </mesh>
      {/* Wrap-around curved backrest */}
      <mesh position={[0, 0.58, -0.38]} castShadow receiveShadow>
        <boxGeometry args={[2.6, 0.56, 0.22]} />
        <meshStandardMaterial map={boucleMap} color={fabricColor} roughness={0.92} />
      </mesh>
      {/* Left & Right rounded armrests */}
      <mesh position={[-1.2, 0.52, 0.02]} castShadow receiveShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.96, 20]} />
        <meshStandardMaterial map={boucleMap} color={fabricColor} roughness={0.92} />
      </mesh>
      <mesh position={[1.2, 0.52, 0.02]} castShadow receiveShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.96, 20]} />
        <meshStandardMaterial map={boucleMap} color={fabricColor} roughness={0.92} />
      </mesh>
      {/* Accent throw cushions (olive & flax contrast) */}
      <mesh position={[-0.86, 0.58, -0.18]} rotation={[-0.22, 0.25, 0.08]} castShadow>
        <boxGeometry args={[0.42, 0.34, 0.12]} />
        <meshStandardMaterial color="#6B705C" roughness={0.9} />
      </mesh>
      <mesh position={[0.78, 0.56, -0.18]} rotation={[-0.2, -0.2, -0.05]} castShadow>
        <boxGeometry args={[0.38, 0.3, 0.11]} />
        <meshStandardMaterial color="#D8CBB8" roughness={0.88} />
      </mesh>
    </group>
  );
}

export function BoucleArmchair({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  fabricColor = '#EFE8DD',
  scale = 1,
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  fabricColor?: string;
  scale?: number;
}) {
  const boucleMap = useMemo(() => getBoucleTexture(), []);
  return (
    // GLB SWAP POINT: Replace with <primitive object={armchairGltf.scene} />
    <group position={position} rotation={rotation} scale={scale}>
      {/* Brushed brass swivel ring */}
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.34, 0.36, 0.06, 28]} />
        <meshStandardMaterial color="#B08D57" metalness={0.88} roughness={0.24} />
      </mesh>
      {/* Drum seat base */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.44, 0.42, 0.32, 28]} />
        <meshStandardMaterial map={boucleMap} color={fabricColor} roughness={0.93} />
      </mesh>
      {/* Plush top cushion */}
      <mesh position={[0, 0.42, 0.02]} castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.42, 0.1, 28]} />
        <meshStandardMaterial map={boucleMap} color={fabricColor} roughness={0.95} />
      </mesh>
      {/* Crescent enveloping backrest */}
      <mesh position={[0, 0.56, -0.02]} rotation={[0, Math.PI * 0.72, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.46, 0.45, 0.42, 28, 1, true, 0, Math.PI * 1.15]} />
        <meshStandardMaterial
          map={boucleMap}
          color={fabricColor}
          roughness={0.92}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Top padded rim */}
      <mesh position={[0, 0.76, -0.02]} rotation={[Math.PI / 2, 0, Math.PI * 0.92]} castShadow>
        <torusGeometry args={[0.42, 0.075, 12, 28, Math.PI * 1.15]} />
        <meshStandardMaterial map={boucleMap} color={fabricColor} roughness={0.93} />
      </mesh>
    </group>
  );
}

export function TravertineCoffeeTable({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const travertineMap = useMemo(() => getTravertineTexture(), []);
  return (
    // GLB SWAP POINT: Replace with <primitive object={coffeeTableGltf.scene} />
    <group position={position} rotation={rotation}>
      {/* Twin architectural stone pedestals */}
      <mesh position={[-0.45, 0.16, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.17, 0.19, 0.32, 24]} />
        <meshStandardMaterial map={travertineMap} color="#FFFFFF" roughness={0.68} />
      </mesh>
      <mesh position={[0.45, 0.16, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.17, 0.19, 0.32, 24]} />
        <meshStandardMaterial map={travertineMap} color="#FFFFFF" roughness={0.68} />
      </mesh>
      {/* Honed slab tabletop */}
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.46, 0.06, 0.78]} />
        <meshStandardMaterial map={travertineMap} color="#FFFFFF" roughness={0.55} />
      </mesh>
      {/* Art monograph book stack */}
      <mesh position={[-0.32, 0.4, 0.08]} rotation={[0, 0.18, 0]} castShadow>
        <boxGeometry args={[0.28, 0.04, 0.22]} />
        <meshStandardMaterial color="#2A211B" roughness={0.75} />
      </mesh>
      <mesh position={[-0.31, 0.435, 0.07]} rotation={[0, -0.06, 0]} castShadow>
        <boxGeometry args={[0.25, 0.03, 0.19]} />
        <meshStandardMaterial color="#D8CBB8" roughness={0.8} />
      </mesh>
      {/* Ceramic sculptural bowl */}
      <mesh position={[0.28, 0.43, -0.04]} castShadow>
        <cylinderGeometry args={[0.13, 0.06, 0.09, 24]} />
        <meshStandardMaterial color="#EFE8DD" roughness={0.78} />
      </mesh>
      {/* Brushed brass candle holder */}
      <mesh position={[0.04, 0.43, 0.14]} castShadow>
        <cylinderGeometry args={[0.025, 0.038, 0.11, 16]} />
        <meshStandardMaterial color="#B08D57" metalness={0.92} roughness={0.2} />
      </mesh>
    </group>
  );
}

export function BrassFloorLamp({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  isEvening = false,
  lightIntensity = 2.2,
  lightColor = '#FFD7A3',
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  isEvening?: boolean;
  lightIntensity?: number;
  lightColor?: string;
}) {
  return (
    // GLB SWAP POINT: Replace with <primitive object={floorLampGltf.scene} />
    <group position={position} rotation={rotation}>
      {/* Travertine cylindrical base */}
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.18, 0.12, 24]} />
        <meshStandardMaterial color="#D8CBB8" roughness={0.62} />
      </mesh>
      {/* Vertical brushed brass column */}
      <mesh position={[0, 0.92, 0]} castShadow>
        <cylinderGeometry args={[0.016, 0.018, 1.68, 12]} />
        <meshStandardMaterial color="#B08D57" metalness={0.92} roughness={0.22} />
      </mesh>
      {/* Cantilever arm */}
      <mesh position={[0.18, 1.76, 0]} rotation={[0, 0, Math.PI / 2 - 0.18]} castShadow>
        <cylinderGeometry args={[0.012, 0.014, 0.42, 12]} />
        <meshStandardMaterial color="#B08D57" metalness={0.92} roughness={0.22} />
      </mesh>
      {/* Linen drum shade */}
      <mesh position={[0.36, 1.66, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.22, 0.26, 28, 1, true]} />
        <meshStandardMaterial
          color="#F5EFE6"
          emissive={isEvening ? lightColor : '#FFE8C8'}
          emissiveIntensity={isEvening ? 0.95 : 0.25}
          roughness={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Warm emissive bulb core */}
      <mesh position={[0.36, 1.64, 0]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial
          color="#FFF7EA"
          emissive={lightColor}
          emissiveIntensity={isEvening ? 2.4 : 0.7}
        />
      </mesh>
      <pointLight
        position={[0.36, 1.56, 0]}
        color={lightColor}
        intensity={isEvening ? lightIntensity : lightIntensity * 0.35}
        distance={6}
        decay={2}
      />
    </group>
  );
}

export function WovenRug({
  position = [0, 0.02, 0],
  size = [3.6, 2.5],
  color = '#DDD2C2',
}: {
  position?: [number, number, number];
  size?: [number, number];
  color?: string;
}) {
  const boucleMap = useMemo(() => getBoucleTexture(), []);
  return (
    <group position={position}>
      {/* Main woven wool pile (offset >= 0.02 above floor to avoid Z-fighting) */}
      <mesh receiveShadow>
        <boxGeometry args={[size[0], 0.02, size[1]]} />
        <meshStandardMaterial map={boucleMap} color={color} roughness={0.98} />
      </mesh>
      {/* Subtle darker architectural border inlay */}
      <mesh position={[0, 0.002, 0]} receiveShadow>
        <boxGeometry args={[size[0] - 0.16, 0.021, size[1] - 0.16]} />
        <meshStandardMaterial map={boucleMap} color="#E6DDD0" roughness={0.96} />
      </mesh>
    </group>
  );
}

export function SculptedOliveTree({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  const leafGeo = useMemo(() => new THREE.DodecahedronGeometry(0.11, 0), []);
  const leafMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#6B705C',
        roughness: 0.85,
        metalness: 0.02,
      }),
    [],
  );

  const leafRef = useRef<THREE.InstancedMesh | null>(null);
  const leafTransforms = useMemo(() => {
    const items: { pos: [number, number, number]; s: number; tint: string }[] = [];
    const tints = ['#6B705C', '#7A8069', '#5A604D', '#868B74'];
    for (let i = 0; i < 48; i++) {
      const angle = i * 2.39996;
      const radius = 0.08 + ((i % 7) / 7) * 0.34;
      const y = 1.28 + Math.sin(i * 1.3) * 0.28 + (i / 48) * 0.42;
      items.push({
        pos: [Math.cos(angle) * radius, y, Math.sin(angle) * radius],
        s: 0.72 + (i % 5) * 0.14,
        tint: tints[i % tints.length],
      });
    }
    return items;
  }, []);

  React.useLayoutEffect(() => {
    const mesh = leafRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    leafTransforms.forEach((item, idx) => {
      dummy.position.set(item.pos[0], item.pos[1], item.pos[2]);
      dummy.scale.setScalar(item.s);
      dummy.rotation.set(idx * 0.5, idx * 0.8, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      color.set(item.tint);
      mesh.setColorAt(idx, color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [leafTransforms]);

  return (
    // GLB SWAP POINT: Replace with <primitive object={oliveTreeGltf.scene} />
    <group position={position} scale={scale}>
      {/* Oak cross-stand */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <boxGeometry args={[0.42, 0.08, 0.06]} />
        <meshStandardMaterial color="#6D5039" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.05, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <boxGeometry args={[0.42, 0.08, 0.06]} />
        <meshStandardMaterial color="#6D5039" roughness={0.72} />
      </mesh>
      {/* Terracotta vessel */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.18, 0.44, 24]} />
        <meshStandardMaterial color="#B77D5B" roughness={0.86} />
      </mesh>
      {/* Dark soil */}
      <mesh position={[0, 0.51, 0]} receiveShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.02, 20]} />
        <meshStandardMaterial color="#382B22" roughness={0.95} />
      </mesh>
      {/* Organic trunk & branches */}
      <mesh position={[0, 0.92, 0]} rotation={[0.04, 0, -0.05]} castShadow>
        <cylinderGeometry args={[0.028, 0.045, 0.88, 12]} />
        <meshStandardMaterial color="#59473A" roughness={0.9} />
      </mesh>
      <mesh position={[0.11, 1.32, 0.05]} rotation={[0.2, 0, -0.5]} castShadow>
        <cylinderGeometry args={[0.015, 0.026, 0.46, 10]} />
        <meshStandardMaterial color="#59473A" roughness={0.9} />
      </mesh>
      <mesh position={[-0.1, 1.36, -0.04]} rotation={[-0.18, 0, 0.45]} castShadow>
        <cylinderGeometry args={[0.014, 0.024, 0.44, 10]} />
        <meshStandardMaterial color="#59473A" roughness={0.9} />
      </mesh>
      {/* Instanced olive foliage */}
      <instancedMesh
        ref={leafRef}
        args={[leafGeo, leafMat, leafTransforms.length]}
        castShadow
        receiveShadow
      />
    </group>
  );
}

export function ArchedWindow({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  isEvening = false,
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  isEvening?: boolean;
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Sky / Courtyard luminous glass backdrop (offset cleanly in front of wall face) */}
      <mesh position={[0, 1.35, 0.005]}>
        <planeGeometry args={[1.38, 2.3]} />
        <meshStandardMaterial
          color={isEvening ? '#273142' : '#EBF2F7'}
          emissive={isEvening ? '#2A3852' : '#FFF7E8'}
          emissiveIntensity={isEvening ? 0.5 : 0.85}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 2.5, 0.005]}>
        <circleGeometry args={[0.69, 32, 0, Math.PI]} />
        <meshStandardMaterial
          color={isEvening ? '#273142' : '#EBF2F7'}
          emissive={isEvening ? '#2A3852' : '#FFF7E8'}
          emissiveIntensity={isEvening ? 0.5 : 0.85}
          roughness={0.2}
        />
      </mesh>
      {/* Oak window surround jambs */}
      <mesh position={[-0.72, 1.35, 0.03]} castShadow>
        <boxGeometry args={[0.09, 2.34, 0.14]} />
        <meshStandardMaterial color="#7C5E44" roughness={0.65} />
      </mesh>
      <mesh position={[0.72, 1.35, 0.03]} castShadow>
        <boxGeometry args={[0.09, 2.34, 0.14]} />
        <meshStandardMaterial color="#7C5E44" roughness={0.65} />
      </mesh>
      {/* Center mullion & horizontal transoms */}
      <mesh position={[0, 1.65, 0.03]} castShadow>
        <boxGeometry args={[0.04, 2.86, 0.08]} />
        <meshStandardMaterial color="#7C5E44" roughness={0.65} />
      </mesh>
      <mesh position={[0, 1.1, 0.03]} castShadow>
        <boxGeometry args={[1.4, 0.035, 0.07]} />
        <meshStandardMaterial color="#7C5E44" roughness={0.65} />
      </mesh>
      <mesh position={[0, 1.95, 0.03]} castShadow>
        <boxGeometry args={[1.4, 0.035, 0.07]} />
        <meshStandardMaterial color="#7C5E44" roughness={0.65} />
      </mesh>
      {/* Arched oak crown */}
      <mesh position={[0, 2.5, 0.03]} castShadow>
        <torusGeometry args={[0.72, 0.05, 12, 32, Math.PI]} />
        <meshStandardMaterial color="#7C5E44" roughness={0.65} />
      </mesh>
      {/* Stone window sill */}
      <mesh position={[0, 0.18, 0.06]} castShadow receiveShadow>
        <boxGeometry args={[1.56, 0.07, 0.24]} />
        <meshStandardMaterial color="#D8CBB8" roughness={0.6} />
      </mesh>
    </group>
  );
}

export function FramedArtwork({
  position = [0, 1.6, 0],
  rotation = [0, 0, 0],
  size = [1.2, 1.5],
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number];
}) {
  const artMap = useMemo(() => getCanvasArtTexture(), []);
  return (
    <group position={position} rotation={rotation}>
      {/* Solid smoked oak outer frame */}
      <mesh castShadow>
        <boxGeometry args={[size[0] + 0.08, size[1] + 0.08, 0.05]} />
        <meshStandardMaterial color="#4A392C" roughness={0.6} />
      </mesh>
      {/* Linen matboard */}
      <mesh position={[0, 0, 0.028]}>
        <planeGeometry args={[size[0], size[1]]} />
        <meshStandardMaterial color="#F3EEE5" roughness={0.9} />
      </mesh>
      {/* Canvas painting */}
      <mesh position={[0, 0, 0.032]}>
        <planeGeometry args={[size[0] - 0.18, size[1] - 0.18]} />
        <meshStandardMaterial map={artMap} color="#FFFFFF" roughness={0.82} />
      </mesh>
    </group>
  );
}

export function DiningSet({
  position = [0, 0, 0],
  isEvening = false,
}: {
  position?: [number, number, number];
  isEvening?: boolean;
}) {
  const oakMap = useMemo(() => getOakFloorTexture(), []);
  return (
    <group position={position}>
      {/* Smoked oak slab tabletop */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.07, 1.05]} />
        <meshStandardMaterial map={oakMap} color="#634B39" roughness={0.58} />
      </mesh>
      {/* Twin sculptural drum legs */}
      <mesh position={[-0.7, 0.37, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.24, 0.72, 24]} />
        <meshStandardMaterial color="#463427" roughness={0.65} />
      </mesh>
      <mesh position={[0.7, 0.37, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.24, 0.72, 24]} />
        <meshStandardMaterial color="#463427" roughness={0.65} />
      </mesh>
      {/* Centerpiece ceramic vessel */}
      <mesh position={[0, 0.88, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.12, 0.2, 20]} />
        <meshStandardMaterial color="#D8CBB8" roughness={0.75} />
      </mesh>
      {/* 4 Curved dining chairs */}
      {[
        [-0.6, -0.78, 0],
        [0.6, -0.78, 0],
        [-0.6, 0.78, Math.PI],
        [0.6, 0.78, Math.PI],
      ].map(([x, z, ry], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0, ry, 0]}>
          <mesh position={[0, 0.44, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.06, 20]} />
            <meshStandardMaterial color="#EAE3D8" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.03, 0.04, 0.44, 10]} />
            <meshStandardMaterial color="#3A2D23" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.65, -0.18]} castShadow>
            <boxGeometry args={[0.42, 0.32, 0.06]} />
            <meshStandardMaterial color="#4A382B" roughness={0.65} />
          </mesh>
        </group>
      ))}
      {/* Linear brass pendant overhead */}
      <mesh position={[0, 2.35, 0]}>
        <boxGeometry args={[1.6, 0.04, 0.08]} />
        <meshStandardMaterial
          color="#B08D57"
          metalness={0.9}
          roughness={0.22}
          emissive="#FFE1B0"
          emissiveIntensity={isEvening ? 0.6 : 0.15}
        />
      </mesh>
      <mesh position={[-0.55, 2.78, 0]}>
        <cylinderGeometry args={[0.006, 0.006, 0.85, 8]} />
        <meshStandardMaterial color="#B08D57" metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh position={[0.55, 2.78, 0]}>
        <cylinderGeometry args={[0.006, 0.006, 0.85, 8]} />
        <meshStandardMaterial color="#B08D57" metalness={0.9} roughness={0.25} />
      </mesh>
    </group>
  );
}

export function PlatformBed({
  position = [0, 0, 0],
}: {
  position?: [number, number, number];
}) {
  const travertineMap = useMemo(() => getTravertineTexture(), []);
  return (
    <group position={position}>
      {/* Smoked oak platform base */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 0.24, 2.25]} />
        <meshStandardMaterial color="#4A392C" roughness={0.64} />
      </mesh>
      {/* Headboard */}
      <mesh position={[0, 0.68, -1.06]} castShadow receiveShadow>
        <boxGeometry args={[2.16, 1.05, 0.12]} />
        <meshStandardMaterial color="#4A392C" roughness={0.64} />
      </mesh>
      {/* Belgian flax linen mattress & duvet */}
      <mesh position={[0, 0.38, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[1.82, 0.26, 2.02]} />
        <meshStandardMaterial color="#EFE9DF" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.44, 0.24]} castShadow receiveShadow>
        <boxGeometry args={[1.88, 0.2, 1.48]} />
        <meshStandardMaterial color="#DED3C3" roughness={0.95} />
      </mesh>
      {/* Pillows */}
      <mesh position={[-0.45, 0.56, -0.76]} rotation={[0.25, 0, 0]} castShadow>
        <boxGeometry args={[0.7, 0.14, 0.42]} />
        <meshStandardMaterial color="#F5F0E7" roughness={0.95} />
      </mesh>
      <mesh position={[0.45, 0.56, -0.76]} rotation={[0.25, 0, 0]} castShadow>
        <boxGeometry args={[0.7, 0.14, 0.42]} />
        <meshStandardMaterial color="#F5F0E7" roughness={0.95} />
      </mesh>
      {/* Twin travertine bedside monoliths */}
      <mesh position={[-1.38, 0.26, -0.82]} castShadow receiveShadow>
        <boxGeometry args={[0.45, 0.52, 0.45]} />
        <meshStandardMaterial map={travertineMap} color="#FFFFFF" roughness={0.68} />
      </mesh>
      <mesh position={[1.38, 0.26, -0.82]} castShadow receiveShadow>
        <boxGeometry args={[0.45, 0.52, 0.45]} />
        <meshStandardMaterial map={travertineMap} color="#FFFFFF" roughness={0.68} />
      </mesh>
    </group>
  );
}

export function StudyDeskGroup({
  position = [0, 0, 0],
}: {
  position?: [number, number, number];
}) {
  const travertineMap = useMemo(() => getTravertineTexture(), []);
  return (
    <group position={position}>
      {/* Cantilevered travertine desk slab */}
      <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.05, 0.08, 0.88]} />
        <meshStandardMaterial map={travertineMap} color="#FFFFFF" roughness={0.55} />
      </mesh>
      {/* Espresso oak pedestals */}
      <mesh position={[-0.72, 0.36, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.7, 0.74]} />
        <meshStandardMaterial color="#2A211B" roughness={0.62} />
      </mesh>
      <mesh position={[0.72, 0.36, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.7, 0.74]} />
        <meshStandardMaterial color="#2A211B" roughness={0.62} />
      </mesh>
      {/* Brass task lamp */}
      <mesh position={[-0.72, 0.82, -0.22]} castShadow>
        <cylinderGeometry args={[0.08, 0.09, 0.04, 20]} />
        <meshStandardMaterial color="#B08D57" metalness={0.92} roughness={0.22} />
      </mesh>
      <mesh position={[-0.72, 1.02, -0.22]} castShadow>
        <cylinderGeometry args={[0.012, 0.014, 0.38, 12]} />
        <meshStandardMaterial color="#B08D57" metalness={0.92} roughness={0.22} />
      </mesh>
      <mesh position={[-0.64, 1.18, -0.18]} rotation={[0.3, 0, -0.4]} castShadow>
        <coneGeometry args={[0.1, 0.15, 20]} />
        <meshStandardMaterial color="#B08D57" metalness={0.88} roughness={0.25} />
      </mesh>
      {/* Cognac leather task chair */}
      <group position={[0, 0, 0.72]}>
        <mesh position={[0, 0.44, 0]} castShadow>
          <boxGeometry args={[0.52, 0.08, 0.48]} />
          <meshStandardMaterial color="#8E5A3C" roughness={0.52} />
        </mesh>
        <mesh position={[0, 0.72, 0.22]} rotation={[-0.12, 0, 0]} castShadow>
          <boxGeometry args={[0.5, 0.48, 0.08]} />
          <meshStandardMaterial color="#8E5A3C" roughness={0.52} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.03, 0.04, 0.4, 12]} />
          <meshStandardMaterial color="#2A211B" metalness={0.7} roughness={0.35} />
        </mesh>
      </group>
      {/* Recessed walnut bookshelf wall behind desk */}
      <group position={[0, 1.45, -1.45]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.1, 2.9, 0.32]} />
          <meshStandardMaterial color="#3A2B20" roughness={0.68} />
        </mesh>
        {[-0.9, 0, 0.9].map((x, idx) => (
          <mesh key={idx} position={[x, 0.1, 0.17]}>
            <boxGeometry args={[0.78, 0.04, 0.26]} />
            <meshStandardMaterial color="#B08D57" metalness={0.65} roughness={0.35} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export function SculptedPendant({
  position = [0, 0, 0],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Suspension brass rod */}
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 1.1, 14]} />
        <meshStandardMaterial color="#B08D57" metalness={0.94} roughness={0.2} />
      </mesh>
      {/* Outer brushed brass sculptural ring */}
      <mesh rotation={[Math.PI / 2 - 0.18, 0.2, 0]} castShadow>
        <torusGeometry args={[0.55, 0.032, 16, 48]} />
        <meshStandardMaterial color="#B08D57" metalness={0.94} roughness={0.18} />
      </mesh>
      {/* Inner orthogonal ring */}
      <mesh rotation={[0.4, Math.PI / 3, 0]} castShadow>
        <torusGeometry args={[0.38, 0.024, 16, 42]} />
        <meshStandardMaterial color="#C8A56C" metalness={0.9} roughness={0.22} />
      </mesh>
      {/* Glowing alabaster diffuser sphere */}
      <mesh>
        <sphereGeometry args={[0.16, 28, 28]} />
        <meshStandardMaterial
          color="#F7F1E6"
          emissive="#FFDCA8"
          emissiveIntensity={0.65}
          roughness={0.35}
        />
      </mesh>
      {/* Bottom counterweight */}
      <mesh position={[0, -0.58, 0]}>
        <cylinderGeometry args={[0.025, 0.008, 0.18, 16]} />
        <meshStandardMaterial color="#B08D57" metalness={0.94} roughness={0.2} />
      </mesh>
    </group>
  );
}

export function TravertineBasin({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
  const travertineMap = useMemo(() => getTravertineTexture(), []);
  return (
    <group position={position}>
      {/* Fluted pedestal column */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.26, 0.84, 16]} />
        <meshStandardMaterial map={travertineMap} color="#FFFFFF" roughness={0.65} />
      </mesh>
      {/* Sculpted basin bowl */}
      <mesh position={[0, 0.92, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.25, 0.18, 28]} />
        <meshStandardMaterial map={travertineMap} color="#FFFFFF" roughness={0.5} />
      </mesh>
      {/* Unlacquered brass faucet */}
      <mesh position={[0, 1.08, -0.2]} castShadow>
        <cylinderGeometry args={[0.018, 0.022, 0.26, 12]} />
        <meshStandardMaterial color="#B08D57" metalness={0.95} roughness={0.18} />
      </mesh>
      <mesh position={[0, 1.2, -0.1]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.014, 0.014, 0.2, 12]} />
        <meshStandardMaterial color="#B08D57" metalness={0.95} roughness={0.18} />
      </mesh>
    </group>
  );
}
