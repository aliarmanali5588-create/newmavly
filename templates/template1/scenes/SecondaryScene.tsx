import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import type { MaterialStudyItem } from '../data/atelierData';

interface SecondarySceneProps {
  activeMaterial?: MaterialStudyItem;
  reducedMotion?: boolean;
}

export const SecondaryScene: React.FC<SecondarySceneProps> = ({
  activeMaterial,
  reducedMotion = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const swatchHex = activeMaterial?.swatchHex ?? '#C1B8A9';
  const roughness = activeMaterial?.roughness ?? 0.72;
  const metalness = activeMaterial?.metalness ?? 0.04;
  const isGlass = Boolean(activeMaterial?.isGlass);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (reducedMotion) {
      groupRef.current.rotation.y = 0.45;
      return;
    }
    const t = state.clock.getElapsedTime();
    const targetY = 0.42 + Math.sin(t * 0.35) * 0.25 + state.pointer.x * 0.22;
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      targetY,
      3.5,
      Math.min(delta, 0.05)
    );
  });

  return (
    <>
      <color attach="background" args={['#FBFAF7']} />
      <directionalLight position={[4, 6, 4]} intensity={1.5} color="#FFF6E8" />
      <hemisphereLight args={['#EEF2F3', '#C1B8A9', 0.65]} />

      <group ref={groupRef} position={[0, -0.08, 0]}>
        {/* Architectural Base Plinth */}
        <mesh position={[0, -0.62, 0]} receiveShadow>
          <boxGeometry args={[2.1, 0.14, 1.5]} />
          <meshStandardMaterial color="#D8D1C5" roughness={0.82} metalness={0.02} />
        </mesh>

        {/* Primary Material Monolith Slab */}
        <mesh position={[-0.2, 0.06, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.1, 1.22, 0.42]} />
          {isGlass ? (
            <meshPhysicalMaterial
              color={swatchHex}
              roughness={0.05}
              metalness={0.08}
              clearcoat={1}
              ior={1.52}
              transparent
              opacity={0.48}
            />
          ) : (
            <meshStandardMaterial
              color={swatchHex}
              roughness={roughness}
              metalness={metalness}
            />
          )}
        </mesh>

        {/* Intersecting Secondary Sample Plane */}
        <mesh position={[0.38, -0.14, 0.28]} castShadow receiveShadow>
          <boxGeometry args={[0.76, 0.82, 0.28]} />
          <meshStandardMaterial color="#20231F" roughness={0.55} metalness={0.12} />
        </mesh>

        {/* Architectural Brass/Bronze Datum Bar */}
        <mesh position={[0.16, 0.42, 0.26]} castShadow>
          <boxGeometry args={[0.92, 0.045, 0.045]} />
          <meshStandardMaterial color="#38483D" roughness={0.35} metalness={0.62} />
        </mesh>
      </group>

      <ContactShadows
        position={[0, -0.7, 0]}
        opacity={0.28}
        scale={5}
        blur={2.2}
        far={2.5}
        color="#20231F"
      />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.9}
          position={[2, 4, 3]}
          scale={[5, 4, 1]}
          color="#FFF9F0"
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          position={[-3, 2, -2]}
          scale={[4, 3, 1]}
          color="#E6ECE9"
        />
      </Environment>
    </>
  );
};

export default SecondaryScene;
