import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { useLighting } from '../context/LightingContext';
import { isSoftwareWebGL } from '../utils/webgl';

const _targetBg = new THREE.Color();
const _targetFog = new THREE.Color();
const _targetHemiSky = new THREE.Color();
const _targetHemiGround = new THREE.Color();
const _targetKey = new THREE.Color();
const _targetRim = new THREE.Color();

interface SmoothLightingRigProps {
  castShadows?: boolean;
  keyPosition?: [number, number, number];
  rimPosition?: [number, number, number];
  shadowBounds?: number;
  overrideKeyColor?: string;
  fogRange?: [number, number];
  useCarouselBg?: boolean;
}

/**
 * Consumes LightingContext inside any R3F Canvas and smoothly interpolates
 * scene background, fog, IBL environmentIntensity, hemisphere light, key light,
 * and rim light colors/intensities between Daylight and Dusk modes.
 */
export function SmoothLightingRig({
  castShadows = true,
  keyPosition = [4.5, 5.8, 3.2],
  rimPosition = [-4, 3, -3],
  shadowBounds = 6,
  overrideKeyColor,
  fogRange,
  useCarouselBg = false,
}: SmoothLightingRigProps) {
  const { tokens } = useLighting();
  const { scene, invalidate } = useThree();
  const isSoftware = isSoftwareWebGL();

  const hemiRef = useRef<THREE.HemisphereLight | null>(null);
  const keyRef = useRef<THREE.DirectionalLight | null>(null);
  const rimRef = useRef<THREE.DirectionalLight | null>(null);
  const bgColorRef = useRef(new THREE.Color(useCarouselBg ? tokens.carouselBgHex : tokens.backgroundHex));
  const fogColorRef = useRef(new THREE.Color(tokens.fogHex));

  useEffect(() => {
    scene.background = bgColorRef.current;
    if (fogRange) {
      scene.fog = new THREE.Fog(fogColorRef.current, fogRange[0], fogRange[1]);
    } else {
      scene.fog = null;
    }
    return () => {
      scene.fog = null;
    };
  }, [scene, fogRange]);

  useEffect(() => {
    invalidate();
  }, [tokens, overrideKeyColor, invalidate]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const alpha = isSoftware ? 1 : 1 - Math.exp(-4.5 * dt);

    _targetBg.set(useCarouselBg ? tokens.carouselBgHex : tokens.backgroundHex);
    bgColorRef.current.lerp(_targetBg, alpha);
    scene.background = bgColorRef.current;

    if (scene.fog instanceof THREE.Fog) {
      _targetFog.set(tokens.fogHex);
      scene.fog.color.lerp(_targetFog, alpha);
    }

    scene.environmentIntensity = THREE.MathUtils.lerp(
      scene.environmentIntensity ?? tokens.environmentIntensity,
      tokens.environmentIntensity,
      alpha,
    );

    if (hemiRef.current) {
      _targetHemiSky.set(tokens.hemiSkyHex);
      _targetHemiGround.set(tokens.hemiGroundHex);
      hemiRef.current.color.lerp(_targetHemiSky, alpha);
      hemiRef.current.groundColor.lerp(_targetHemiGround, alpha);
      hemiRef.current.intensity = THREE.MathUtils.lerp(
        hemiRef.current.intensity,
        tokens.hemiIntensity,
        alpha,
      );
    }

    if (keyRef.current) {
      _targetKey.set(overrideKeyColor ?? tokens.keyColorHex);
      keyRef.current.color.lerp(_targetKey, alpha);
      keyRef.current.intensity = THREE.MathUtils.lerp(
        keyRef.current.intensity,
        tokens.keyIntensity,
        alpha,
      );
    }

    if (rimRef.current) {
      _targetRim.set(tokens.rimColorHex);
      rimRef.current.color.lerp(_targetRim, alpha);
      rimRef.current.intensity = THREE.MathUtils.lerp(
        rimRef.current.intensity,
        tokens.rimIntensity,
        alpha,
      );
    }
  });

  return (
    <>
      <hemisphereLight
        ref={hemiRef}
        args={[tokens.hemiSkyHex, tokens.hemiGroundHex, tokens.hemiIntensity]}
      />
      <directionalLight
        ref={keyRef}
        position={keyPosition}
        intensity={tokens.keyIntensity}
        color={overrideKeyColor ?? tokens.keyColorHex}
        castShadow={castShadows && !isSoftware}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-left={-shadowBounds}
        shadow-camera-right={shadowBounds}
        shadow-camera-top={shadowBounds}
        shadow-camera-bottom={-shadowBounds}
        shadow-camera-near={0.5}
        shadow-camera-far={24}
      />
      <directionalLight
        ref={rimRef}
        position={rimPosition}
        intensity={tokens.rimIntensity}
        color={tokens.rimColorHex}
      />
    </>
  );
}
