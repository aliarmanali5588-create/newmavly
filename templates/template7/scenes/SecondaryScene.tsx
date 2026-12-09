import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  PresentationControls,
} from '@react-three/drei';
import * as THREE from 'three';

const ThermalBasinModel: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const basinGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(1.08, 0),
      new THREE.Vector2(1.12, 0.18),
      new THREE.Vector2(1.02, 0.24),
      new THREE.Vector2(0.86, 0.24),
      new THREE.Vector2(0.84, 0.1),
      new THREE.Vector2(0, 0.1),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  useEffect(() => {
    return () => {
      basinGeo.dispose();
    };
  }, [basinGeo]);

  useFrame((state) => {
    if (!groupRef.current || prefersReducedMotion) return;
    groupRef.current.rotation.y =
      Math.sin(state.clock.getElapsedTime() * 0.22) * 0.2;
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]} scale={compact ? 0.85 : 1}>
      {/* Timber Slatted Deck */}
      <mesh position={[0, -0.04, 0]} receiveShadow>
        <boxGeometry args={[2.8, 0.08, 2.2]} />
        <meshStandardMaterial color="#D5D5CB" roughness={0.86} />
      </mesh>
      {/* Hand-carved Limestone Thermal Soaking Basin */}
      <mesh geometry={basinGeo} position={[0, 0, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#E9E1D3" roughness={0.82} />
      </mesh>
      {/* Still Emerald Thermal Water */}
      <mesh position={[0, 0.19, 0]} receiveShadow>
        <cylinderGeometry args={[0.84, 0.84, 0.03, 40]} />
        <meshPhysicalMaterial
          color="#547B6D"
          roughness={0.08}
          metalness={0.18}
          clearcoat={1.0}
          transparent
          opacity={0.88}
        />
      </mesh>
      {/* Stacked Cedar Sauna Pavilion Accent */}
      <mesh position={[-0.96, 0.2, -0.62]} castShadow>
        <boxGeometry args={[0.36, 0.4, 0.56]} />
        <meshStandardMaterial color="#8C6F52" roughness={0.74} />
      </mesh>
    </group>
  );
};

export const SecondaryScene: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  return (
    <>
      <hemisphereLight args={['#F8F6F0', '#8F8778', 0.75]} />
      <directionalLight position={[4, 6, 4]} intensity={1.45} color="#FFF6E5" castShadow />
      <PresentationControls
        global
        snap
        rotation={[0.18, 0.14, 0]}
        polar={[-Math.PI / 10, Math.PI / 9]}
        azimuth={[-Math.PI / 3, Math.PI / 3]}
      >
        <ThermalBasinModel compact={compact} />
      </PresentationControls>
      <ContactShadows position={[0, -0.42, 0]} opacity={0.22} scale={5} blur={2.4} color="#292C28" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={1.6} position={[1, 4, 3]} scale={[5, 3, 1]} color="#F8F6F0" />
      </Environment>
    </>
  );
};

export default SecondaryScene;
