import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface MeridianSculptureProps {
  compact?: boolean;
  isVisible?: boolean;
}

interface PillarSpec {
  x: number;
  z: number;
  height: number;
  width: number;
  depth: number;
  color: string;
  metalness: number;
  roughness: number;
}

const PILLARS: PillarSpec[] = [
  { x: -0.78, z: 0.28, height: 1.15, width: 0.26, depth: 0.26, color: '#273D4F', metalness: 0.35, roughness: 0.45 },
  { x: -0.32, z: -0.22, height: 1.55, width: 0.28, depth: 0.3, color: '#172B3A', metalness: 0.42, roughness: 0.38 },
  { x: 0.2, z: 0.14, height: 1.98, width: 0.3, depth: 0.32, color: '#101E29', metalness: 0.5, roughness: 0.32 },
  { x: 0.72, z: -0.18, height: 2.38, width: 0.32, depth: 0.28, color: '#172B3A', metalness: 0.45, roughness: 0.36 },
  { x: 0.16, z: -0.58, height: 1.38, width: 0.22, depth: 0.22, color: '#D8DDE3', metalness: 0.65, roughness: 0.26 },
];

export const MeridianSculpture: React.FC<MeridianSculptureProps> = ({
  compact = false,
  isVisible = true,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const accentRingRef = useRef<THREE.Mesh>(null);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const { platformGeo, glassFinGeo, bridgeBeamGeo } = useMemo(() => {
    // Stepped circular architectural foundation platform via LatheGeometry
    const basePts = [
      new THREE.Vector2(0, -0.22),
      new THREE.Vector2(1.92, -0.22),
      new THREE.Vector2(1.92, -0.1),
      new THREE.Vector2(1.72, -0.1),
      new THREE.Vector2(1.72, 0.0),
      new THREE.Vector2(1.54, 0.04),
      new THREE.Vector2(0, 0.04),
    ];
    const platform = new THREE.LatheGeometry(basePts, 64);

    // Beveled architectural glass slab
    const finShape = new THREE.Shape();
    finShape.moveTo(-0.52, 0);
    finShape.lineTo(0.52, 0);
    finShape.lineTo(0.52, 1.56);
    finShape.lineTo(-0.52, 1.56);
    finShape.closePath();
    const glassFin = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.028,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });

    // Precision horizontal connecting bridge beam
    const beamShape = new THREE.Shape();
    beamShape.moveTo(-0.88, -0.025);
    beamShape.lineTo(0.88, -0.025);
    beamShape.lineTo(0.88, 0.025);
    beamShape.lineTo(-0.88, 0.025);
    beamShape.closePath();
    const beam = new THREE.ExtrudeGeometry(beamShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.006,
      bevelSegments: 2,
    });

    return { platformGeo: platform, glassFinGeo: glassFin, bridgeBeamGeo: beam };
  }, []);

  useEffect(() => {
    return () => {
      platformGeo.dispose();
      glassFinGeo.dispose();
      bridgeBeamGeo.dispose();
    };
  }, [platformGeo, glassFinGeo, bridgeBeamGeo]);

  useFrame((state) => {
    if (!isVisible || (typeof document !== 'undefined' && document.hidden)) return;
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      if (prefersReducedMotion) {
        rootRef.current.rotation.y = -0.42;
      } else {
        const pointerInfluence = state.pointer.x * 0.08;
        rootRef.current.rotation.y =
          -0.42 + Math.sin(t * 0.14) * 0.1 + pointerInfluence;
      }
    }

    if (ringRef.current && !prefersReducedMotion) {
      ringRef.current.rotation.z = t * 0.045;
    }
    if (accentRingRef.current && !prefersReducedMotion) {
      accentRingRef.current.rotation.z = -t * 0.03;
    }
  });

  const modelScale = compact ? 0.78 : 0.94;

  return (
    <group ref={rootRef} position={[0, -0.82, 0]} scale={modelScale}>
      {/* Stepped Architectural Foundation Platform */}
      <mesh geometry={platformGeo} position={[0, 0, 0]} receiveShadow>
        <meshStandardMaterial color="#E5E8EB" roughness={0.62} metalness={0.18} />
      </mesh>
      {/* Recessed Midnight Navy Inner Plinth Ring */}
      <mesh position={[0, 0.045, 0]} receiveShadow>
        <cylinderGeometry args={[1.42, 1.45, 0.03, 64]} />
        <meshStandardMaterial color="#172B3A" roughness={0.44} metalness={0.38} />
      </mesh>
      {/* Subtle Electric Blue Precision Datum Line */}
      <mesh position={[0, 0.062, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.38, 1.405, 64]} />
        <meshStandardMaterial
          color="#5276D8"
          emissive="#5276D8"
          emissiveIntensity={0.35}
          roughness={0.3}
        />
      </mesh>

      {/* Ascending Architectural Pillars */}
      {PILLARS.map((pillar, idx) => (
        <group key={idx} position={[pillar.x, 0.06, pillar.z]}>
          {/* Brushed Metallic Plinth Collar */}
          <mesh position={[0, 0.03, 0]} receiveShadow>
            <boxGeometry args={[pillar.width + 0.05, 0.06, pillar.depth + 0.05]} />
            <meshStandardMaterial color="#B5BFC9" metalness={0.82} roughness={0.26} />
          </mesh>
          {/* Main Architectural Column Shaft */}
          <mesh position={[0, pillar.height / 2 + 0.05, 0]} castShadow receiveShadow>
            <boxGeometry args={[pillar.width, pillar.height, pillar.depth]} />
            <meshStandardMaterial
              color={pillar.color}
              metalness={pillar.metalness}
              roughness={pillar.roughness}
            />
          </mesh>
          {/* Precision Cap Trim */}
          <mesh position={[0, pillar.height + 0.06, 0]}>
            <boxGeometry args={[pillar.width + 0.02, 0.022, pillar.depth + 0.02]} />
            <meshStandardMaterial color="#5276D8" roughness={0.3} metalness={0.65} />
          </mesh>
        </group>
      ))}

      {/* Layered Translucent Architectural Glass Panels */}
      <group position={[-0.08, 0.08, 0.44]}>
        <mesh geometry={glassFinGeo} castShadow>
          <meshPhysicalMaterial
            color="#D6E4FA"
            roughness={0.07}
            metalness={0.08}
            clearcoat={1.0}
            clearcoatRoughness={0.06}
            transparent
            opacity={0.42}
          />
        </mesh>
        {/* Brushed Steel Top & Side Channel Frame */}
        <mesh position={[0, 1.57, 0.015]}>
          <boxGeometry args={[1.08, 0.03, 0.055]} />
          <meshStandardMaterial color="#B9C3CD" metalness={0.85} roughness={0.22} />
        </mesh>
      </group>

      <group position={[0.38, 0.08, -0.44]} rotation={[0, 0.22, 0]} scale={[0.78, 1.18, 1]}>
        <mesh geometry={glassFinGeo}>
          <meshPhysicalMaterial
            color="#E8EEF9"
            roughness={0.08}
            metalness={0.08}
            clearcoat={1.0}
            transparent
            opacity={0.34}
          />
        </mesh>
      </group>

      {/* Linear Connecting Systems Beams */}
      <mesh
        geometry={bridgeBeamGeo}
        position={[0.02, 0.94, 0.04]}
        rotation={[0, 0.2, 0.08]}
        castShadow
      >
        <meshStandardMaterial color="#C0CAD4" metalness={0.86} roughness={0.22} />
      </mesh>
      <mesh
        geometry={bridgeBeamGeo}
        position={[0.14, 1.48, -0.08]}
        rotation={[0, -0.15, 0.05]}
        scale={[0.82, 0.85, 0.85]}
        castShadow
      >
        <meshStandardMaterial color="#5276D8" metalness={0.68} roughness={0.28} />
      </mesh>

      {/* Interconnecting Circular Meridian Rings */}
      <mesh
        ref={ringRef}
        position={[0.04, 1.24, 0.02]}
        rotation={[Math.PI / 3.1, 0.35, 0]}
        castShadow
      >
        <torusGeometry args={[1.18, 0.022, 20, 96]} />
        <meshStandardMaterial color="#C8D0D8" metalness={0.88} roughness={0.2} />
      </mesh>

      <mesh
        ref={accentRingRef}
        position={[0.04, 1.24, 0.02]}
        rotation={[-Math.PI / 2.6, -0.42, 0.2]}
      >
        <torusGeometry args={[1.02, 0.015, 16, 96]} />
        <meshStandardMaterial
          color="#5276D8"
          emissive="#5276D8"
          emissiveIntensity={0.28}
          metalness={0.7}
          roughness={0.26}
        />
      </mesh>
    </group>
  );
};
