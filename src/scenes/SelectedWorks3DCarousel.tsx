import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { StudioCanvas } from './StudioEnvironment';
import { SmoothLightingRig } from './LightingRig';
import { useLighting } from '../context/LightingContext';
import type { ProjectItem } from '../data/studioData';
import { getTravertineTexture } from './proceduralTextures';
import { isSoftwareWebGL } from '../utils/webgl';

const RIPPLE_VERTEX_SHADER = `
  varying vec2 vUv;
  uniform float uHover;
  uniform float uTime;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(uv.x * 8.0 + uTime * 3.0) * cos(uv.y * 6.0 + uTime * 2.4);
    pos.z += wave * 0.045 * uHover;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const RIPPLE_FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform float uHover;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uDim;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float dist = distance(uv, uMouse);
    float ripple = sin(dist * 24.0 - uTime * 5.0) * exp(-dist * 3.5);
    uv += normalize(uv - uMouse + vec2(0.0001)) * ripple * 0.022 * uHover;

    vec4 tex = texture2D(uTexture, clamp(uv, 0.002, 0.998));
    vec3 color = mix(tex.rgb * uDim, tex.rgb * 1.04, uHover);
    gl_FragColor = vec4(color, 1.0);
  }
`;

function CarouselCardMesh({
  project,
  index,
  scrollOffsetRef,
  activeIndex,
  hoveredIndex,
  setHoveredIndex,
  onSelectProject,
  onFocusIndex,
}: {
  project: ProjectItem;
  index: number;
  scrollOffsetRef: React.MutableRefObject<number>;
  activeIndex: number;
  hoveredIndex: number | null;
  setHoveredIndex: (idx: number | null) => void;
  onSelectProject: (p: ProjectItem) => void;
  onFocusIndex: (idx: number) => void;
}) {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const { invalidate } = useThree();
  const isSoftware = isSoftwareWebGL();
  const fallbackTex = useMemo(() => getTravertineTexture(), []);
  const [texture, setTexture] = useState<THREE.Texture>(fallbackTex);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(
      project.imageUrl,
      (loaded) => {
        if (!active) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.minFilter = THREE.LinearFilter;
        loaded.needsUpdate = true;
        setTexture(loaded);
        invalidate();
      },
      undefined,
      () => {
        if (active) setTexture(fallbackTex);
      },
    );
    return () => {
      active = false;
    };
  }, [project.imageUrl, fallbackTex, invalidate]);

  const shaderMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: texture },
        uHover: { value: 0 },
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uDim: { value: 1 },
      },
      vertexShader: RIPPLE_VERTEX_SHADER,
      fragmentShader: RIPPLE_FRAGMENT_SHADER,
    });
  }, []);

  useEffect(() => {
    shaderMat.uniforms.uTexture.value = texture;
    invalidate();
  }, [texture, shaderMat, invalidate]);

  useEffect(() => {
    return () => {
      shaderMat.dispose();
    };
  }, [shaderMat]);

  useFrame(({ clock }, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dt = Math.min(delta, 0.05);
    const rel = index - scrollOffsetRef.current;
    const spacing = 3.15;

    const targetX = rel * spacing;
    const targetZ = -Math.abs(rel) * 0.72;
    const targetRotY = Math.max(-0.42, Math.min(0.42, -rel * 0.22));
    const isHovered = hoveredIndex === index;
    const targetScale = isHovered ? 1.04 : Math.max(0.84, 1 - Math.abs(rel) * 0.08);

    if (isSoftware) {
      mesh.position.set(targetX, 0, targetZ);
      mesh.rotation.set(0, targetRotY, 0);
      mesh.scale.setScalar(targetScale);
    } else {
      const alpha = 1 - Math.exp(-8 * dt);
      mesh.position.x += (targetX - mesh.position.x) * alpha;
      mesh.position.z += (targetZ - mesh.position.z) * alpha;
      mesh.rotation.y += (targetRotY - mesh.rotation.y) * alpha;
      const s = mesh.scale.x + (targetScale - mesh.scale.x) * alpha;
      mesh.scale.setScalar(s);
    }

    const hoverTarget = isHovered ? 1 : 0;
    shaderMat.uniforms.uHover.value +=
      (hoverTarget - shaderMat.uniforms.uHover.value) * (isSoftware ? 1 : Math.min(1, dt * 8));
    shaderMat.uniforms.uTime.value = isSoftware ? 0.5 : clock.getElapsedTime();
    shaderMat.uniforms.uDim.value = index === activeIndex || isHovered ? 1.0 : 0.86;
  });

  return (
    <mesh
      ref={meshRef}
      material={shaderMat}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHoveredIndex(index);
        if (e.uv) shaderMat.uniforms.uMouse.value.copy(e.uv);
        invalidate();
      }}
      onPointerMove={(e) => {
        if (e.uv) {
          shaderMat.uniforms.uMouse.value.copy(e.uv);
        }
      }}
      onPointerOut={() => {
        setHoveredIndex(null);
        invalidate();
      }}
      onClick={(e) => {
        e.stopPropagation();
        if (Math.abs(index - activeIndex) < 0.5) {
          onSelectProject(project);
        } else {
          onFocusIndex(index);
        }
      }}
    >
      <planeGeometry args={[2.75, 2.06, 24, 24]} />
    </mesh>
  );
}

function CarouselSceneContents({
  projects,
  activeIndex,
  onSelectProject,
  onFocusIndex,
  dragDeltaRef,
}: {
  projects: ProjectItem[];
  activeIndex: number;
  onSelectProject: (p: ProjectItem) => void;
  onFocusIndex: (idx: number) => void;
  dragDeltaRef: React.MutableRefObject<number>;
}) {
  const { mode } = useLighting();
  const scrollOffsetRef = useRef(activeIndex);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { invalidate } = useThree();
  const isSoftware = isSoftwareWebGL();

  useEffect(() => {
    invalidate();
  }, [activeIndex, mode, invalidate]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = activeIndex + dragDeltaRef.current;
    if (isSoftware) {
      scrollOffsetRef.current = target;
    } else {
      scrollOffsetRef.current += (target - scrollOffsetRef.current) * Math.min(1, dt * 9);
    }
  });

  return (
    <group>
      <SmoothLightingRig castShadows={false} useCarouselBg />
      {projects.map((project, idx) => (
        <CarouselCardMesh
          key={project.id}
          project={project}
          index={idx}
          scrollOffsetRef={scrollOffsetRef}
          activeIndex={activeIndex}
          hoveredIndex={hoveredIndex}
          setHoveredIndex={setHoveredIndex}
          onSelectProject={onSelectProject}
          onFocusIndex={onFocusIndex}
        />
      ))}
    </group>
  );
}

export function SelectedWorks3DCarousel({
  projects,
  activeIndex,
  onFocusIndex,
  onSelectProject,
  inView,
}: {
  projects: ProjectItem[];
  activeIndex: number;
  onFocusIndex: (idx: number) => void;
  onSelectProject: (p: ProjectItem) => void;
  inView: boolean;
}) {
  const dragStartRef = useRef<number | null>(null);
  const dragDeltaRef = useRef(0);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = e.clientX;
    dragDeltaRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current === null) return;
    const dx = e.clientX - dragStartRef.current;
    dragDeltaRef.current = Math.max(-1.4, Math.min(1.4, -dx / 240));
  };

  const handlePointerEnd = () => {
    if (dragStartRef.current === null) return;
    const delta = dragDeltaRef.current;
    dragStartRef.current = null;
    dragDeltaRef.current = 0;
    if (Math.abs(delta) > 0.18) {
      const next = Math.max(0, Math.min(projects.length - 1, activeIndex + (delta > 0 ? 1 : -1)));
      onFocusIndex(next);
    }
  };

  return (
    <div
      className="relative w-full h-[360px] md:h-[430px] select-none touch-pan-y cursor-grab active:cursor-grabbing"
      data-cursor="Drag"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerLeave={handlePointerEnd}
    >
      <StudioCanvas
        inView={inView}
        camera={{ position: [0, 0, 4.35], fov: 38 }}
        shadows={false}
        testId="carousel-3d-canvas"
      >
        <CarouselSceneContents
          projects={projects}
          activeIndex={activeIndex}
          onSelectProject={onSelectProject}
          onFocusIndex={onFocusIndex}
          dragDeltaRef={dragDeltaRef}
        />
      </StudioCanvas>
    </div>
  );
}
