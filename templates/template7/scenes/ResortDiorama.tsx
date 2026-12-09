import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface ResortDioramaProps {
  compact?: boolean;
  isVisible?: boolean;
}

interface TreeSpec {
  pos: [number, number, number];
  scale: number;
  foliageColor: string;
}

const TREE_SPECS: TreeSpec[] = [
  { pos: [-1.45, 0.08, -0.82], scale: 1.02, foliageColor: '#303C32' },
  { pos: [-1.18, 0.08, -1.16], scale: 0.78, foliageColor: '#485A4A' },
  { pos: [-1.58, 0.08, -0.22], scale: 0.72, foliageColor: '#697A64' },
  { pos: [1.36, 0.08, -0.88], scale: 0.94, foliageColor: '#303C32' },
  { pos: [1.56, 0.08, -0.35], scale: 0.74, foliageColor: '#4D604E' },
  { pos: [1.12, 0.08, -1.18], scale: 0.66, foliageColor: '#697A64' },
];

const BOULDER_SPECS: { pos: [number, number, number]; scale: [number, number, number]; rot: number }[] = [
  { pos: [-1.32, 0.11, 0.45], scale: [0.16, 0.09, 0.13], rot: 0.4 },
  { pos: [-1.14, 0.1, 0.68], scale: [0.11, 0.07, 0.1], rot: 1.1 },
  { pos: [1.34, 0.11, 0.84], scale: [0.15, 0.08, 0.12], rot: -0.6 },
  { pos: [-0.28, 0.09, 1.24], scale: [0.13, 0.06, 0.1], rot: 0.8 },
];

const STEPPING_STONES: [number, number, number][] = [
  [-0.55, 0.095, 1.08],
  [-0.28, 0.095, 0.96],
  [-0.02, 0.095, 0.84],
  [0.24, 0.095, 0.72],
];

export const ResortDiorama: React.FC<ResortDioramaProps> = ({
  compact = false,
  isVisible = true,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const waterRef = useRef<THREE.Mesh>(null);
  const rippleRingRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Procedural stepped travertine site contour plinth & pool coping
  const { plinthGeo, louverGeo, waterPlaneGeo } = useMemo(() => {
    // Smooth architectural oval-chamfer plinth via LatheGeometry
    const plinthPoints = [
      new THREE.Vector2(0, -0.18),
      new THREE.Vector2(2.38, -0.18),
      new THREE.Vector2(2.34, -0.02),
      new THREE.Vector2(2.26, 0.06),
      new THREE.Vector2(0, 0.06),
    ];
    const plinth = new THREE.LatheGeometry(plinthPoints, 64);

    // Timber louver fin
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(0.035, 0);
    finShape.lineTo(0.035, 0.62);
    finShape.lineTo(0, 0.62);
    finShape.closePath();
    const louver = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.005,
      bevelSegments: 2,
    });

    // Subdivided water surface for gentle wave sheen
    const water = new THREE.PlaneGeometry(1.36, 0.86, 20, 14);
    water.rotateX(-Math.PI / 2);

    return { plinthGeo: plinth, louverGeo: louver, waterPlaneGeo: water };
  }, []);

  useEffect(() => {
    return () => {
      plinthGeo.dispose();
      louverGeo.dispose();
      waterPlaneGeo.dispose();
    };
  }, [plinthGeo, louverGeo, waterPlaneGeo]);

  useFrame((state) => {
    if (!isVisible || (typeof document !== 'undefined' && document.hidden)) return;
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      if (prefersReducedMotion) {
        rootRef.current.rotation.y = -0.35;
      } else {
        const pointerOffset = state.pointer.x * 0.09;
        rootRef.current.rotation.y =
          -0.35 + Math.sin(t * 0.16) * 0.12 + pointerOffset;
      }
    }

    if (waterRef.current && !prefersReducedMotion) {
      waterRef.current.position.y = 0.095 + Math.sin(t * 1.4) * 0.003;
    }

    if (rippleRingRef.current && !prefersReducedMotion) {
      const pulse = (t * 0.28) % 1;
      const s = 0.4 + pulse * 0.9;
      rippleRingRef.current.scale.set(s, s, 1);
      const mat = rippleRingRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - pulse) * 0.24;
    }
  });

  const modelScale = compact ? 0.78 : 0.96;

  return (
    <group ref={rootRef} position={[0, -0.32, 0]} scale={modelScale}>
      {/* Architectural Warm Limestone Base Plinth */}
      <mesh geometry={plinthGeo} position={[0, 0, 0]} receiveShadow>
        <meshStandardMaterial color="#DFD6C7" roughness={0.88} metalness={0.02} />
      </mesh>

      {/* Mossy Forest Terrain Pad */}
      <mesh position={[0, 0.068, 0]} receiveShadow>
        <cylinderGeometry args={[2.18, 2.2, 0.028, 64]} />
        <meshStandardMaterial color="#8A947E" roughness={0.94} />
      </mesh>

      {/* Stepped Limestone Courtyard Slab */}
      <mesh position={[0.12, 0.095, 0.08]} receiveShadow>
        <boxGeometry args={[2.86, 0.04, 1.98]} />
        <meshStandardMaterial color="#E9E1D3" roughness={0.85} />
      </mesh>

      {/* Timber Terrace Deck Platform */}
      <mesh position={[0.38, 0.132, 0.16]} castShadow receiveShadow>
        <boxGeometry args={[1.98, 0.05, 1.24]} />
        <meshStandardMaterial color="#9E8264" roughness={0.74} />
      </mesh>

      {/* Stepping Stone Garden Pathway */}
      {STEPPING_STONES.map((pos, idx) => (
        <mesh key={idx} position={pos} receiveShadow>
          <boxGeometry args={[0.19, 0.025, 0.14]} />
          <meshStandardMaterial color="#D5D5CB" roughness={0.86} />
        </mesh>
      ))}

      {/* Infinity Pool Slate Basin + Limestone Coping */}
      <group position={[-0.78, 0, 0.42]}>
        {/* Outer coping frame */}
        <mesh position={[0, 0.105, 0]} receiveShadow>
          <boxGeometry args={[1.48, 0.04, 0.98]} />
          <meshStandardMaterial color="#E9E1D3" roughness={0.82} />
        </mesh>
        {/* Recessed mineral dark slate floor */}
        <mesh position={[0, 0.112, 0]} receiveShadow>
          <boxGeometry args={[1.34, 0.03, 0.84]} />
          <meshStandardMaterial color="#273832" roughness={0.4} />
        </mesh>
        {/* Calm emerald-slate pool water */}
        <mesh
          ref={waterRef}
          geometry={waterPlaneGeo}
          position={[0, 0.098, 0]}
          receiveShadow
        >
          <meshPhysicalMaterial
            color="#4C7366"
            roughness={0.07}
            metalness={0.18}
            clearcoat={1.0}
            clearcoatRoughness={0.08}
            transparent
            opacity={0.86}
          />
        </mesh>
        {/* Subtle expanding water ripple ring */}
        <mesh
          ref={rippleRingRef}
          position={[0.14, 0.128, -0.05]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.12, 0.135, 32]} />
          <meshBasicMaterial color="#F8F6F0" transparent opacity={0.18} />
        </mesh>
      </group>

      {/* Main Boutique Resort Pavilion (Composite Multi-Part Architecture) */}
      <group position={[0.38, 0.157, -0.08]}>
        {/* Left Load-Bearing Honed Limestone Wall */}
        <mesh position={[-0.72, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.26, 0.68, 1.06]} />
          <meshStandardMaterial color="#E9E1D3" roughness={0.84} />
        </mesh>

        {/* Rear Limestone & Concrete Core */}
        <mesh position={[0.06, 0.34, -0.38]} castShadow receiveShadow>
          <boxGeometry args={[1.42, 0.68, 0.24]} />
          <meshStandardMaterial color="#D5D5CB" roughness={0.82} />
        </mesh>

        {/* Warm Oak Interior Accent Backdrop */}
        <mesh position={[0.04, 0.32, -0.23]} receiveShadow>
          <boxGeometry args={[1.28, 0.58, 0.04]} />
          <meshStandardMaterial color="#8E6F50" roughness={0.72} />
        </mesh>

        {/* Soft Interior Warm Hearth Glow */}
        <mesh position={[0.05, 0.28, -0.18]}>
          <boxGeometry args={[0.92, 0.38, 0.02]} />
          <meshStandardMaterial
            color="#F5D39E"
            emissive="#F4BA75"
            emissiveIntensity={0.48}
            roughness={0.6}
          />
        </mesh>

        {/* Side Cedar Louver Privacy Screen (6 vertical fins) */}
        {[-0.22, -0.08, 0.06, 0.2, 0.34].map((zOff, i) => (
          <mesh
            key={i}
            geometry={louverGeo}
            position={[0.72, 0.02, zOff]}
            castShadow
          >
            <meshStandardMaterial color="#8C6F52" roughness={0.74} />
          </mesh>
        ))}

        {/* Floor-to-Ceiling Architectural Glass Facade */}
        <mesh position={[0.02, 0.32, 0.38]}>
          <boxGeometry args={[1.22, 0.6, 0.025]} />
          <meshPhysicalMaterial
            color="#CFE0D6"
            roughness={0.08}
            metalness={0.12}
            clearcoat={1.0}
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Dark Bronze/Slate Structural Mullions */}
        {[-0.58, -0.18, 0.22, 0.62].map((xMullion, idx) => (
          <mesh key={idx} position={[xMullion, 0.32, 0.39]} castShadow>
            <boxGeometry args={[0.032, 0.62, 0.045]} />
            <meshStandardMaterial color="#292C28" metalness={0.55} roughness={0.36} />
          </mesh>
        ))}

        {/* Cantilevered Flat Architectural Roof Canopy */}
        <mesh position={[0.02, 0.71, 0.14]} castShadow receiveShadow>
          <boxGeometry args={[1.86, 0.08, 1.38]} />
          <meshStandardMaterial color="#303C32" metalness={0.35} roughness={0.5} />
        </mesh>
        {/* Warm Plaster Roof Fascia Trim */}
        <mesh position={[0.02, 0.67, 0.14]}>
          <boxGeometry args={[1.82, 0.03, 1.34]} />
          <meshStandardMaterial color="#F8F6F0" roughness={0.75} />
        </mesh>

        {/* Slatted Timber Pergola Extension Over Sun Terrace */}
        {[-0.45, -0.25, -0.05, 0.15, 0.35, 0.55].map((xBeam, idx) => (
          <mesh key={idx} position={[xBeam, 0.66, 0.88]} castShadow>
            <boxGeometry args={[0.04, 0.04, 0.42]} />
            <meshStandardMaterial color="#8C6F52" roughness={0.72} />
          </mesh>
        ))}
        {/* Pergola Front Support Posts */}
        {[-0.54, 0.64].map((xPost, idx) => (
          <mesh key={idx} position={[xPost, 0.33, 1.05]} castShadow>
            <boxGeometry args={[0.04, 0.66, 0.04]} />
            <meshStandardMaterial color="#292C28" metalness={0.5} roughness={0.38} />
          </mesh>
        ))}
      </group>

      {/* Outdoor Terrace Timber Lounge Chairs & Side Table */}
      {[0.24, 0.72].map((xChair, idx) => (
        <group key={idx} position={[xChair, 0.16, 0.56]}>
          {/* Timber Frame */}
          <mesh position={[0, 0.04, 0]} castShadow>
            <boxGeometry args={[0.24, 0.04, 0.48]} />
            <meshStandardMaterial color="#8C6F52" roughness={0.74} />
          </mesh>
          {/* Ivory Linen Cushion */}
          <mesh position={[0, 0.07, 0.03]} castShadow>
            <boxGeometry args={[0.21, 0.035, 0.34]} />
            <meshStandardMaterial color="#F8F6F0" roughness={0.9} />
          </mesh>
          {/* Tilted Linen Backrest */}
          <mesh position={[0, 0.12, -0.17]} rotation={[0.45, 0, 0]} castShadow>
            <boxGeometry args={[0.21, 0.035, 0.16]} />
            <meshStandardMaterial color="#F8F6F0" roughness={0.9} />
          </mesh>
        </group>
      ))}
      {/* Travertine Side Table + Ceramic Vessel */}
      <group position={[0.48, 0.16, 0.56]}>
        <mesh position={[0, 0.07, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.06, 0.14, 16]} />
          <meshStandardMaterial color="#E9E1D3" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.16, 0]} castShadow>
          <cylinderGeometry args={[0.025, 0.032, 0.05, 16]} />
          <meshStandardMaterial color="#697A64" roughness={0.65} />
        </mesh>
      </group>

      {/* Multi-Tiered Architectural Pine / Cypress Trees */}
      {TREE_SPECS.map((tree, idx) => (
        <group key={idx} position={tree.pos} scale={tree.scale}>
          {/* Timber Trunk */}
          <mesh position={[0, 0.14, 0]} castShadow>
            <cylinderGeometry args={[0.03, 0.045, 0.28, 8]} />
            <meshStandardMaterial color="#6B5340" roughness={0.88} />
          </mesh>
          {/* Lower Foliage Tier */}
          <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
            <coneGeometry args={[0.24, 0.38, 9]} />
            <meshStandardMaterial color={tree.foliageColor} roughness={0.84} />
          </mesh>
          {/* Middle Foliage Tier */}
          <mesh position={[0.01, 0.52, -0.01]} castShadow receiveShadow>
            <coneGeometry args={[0.19, 0.34, 9]} />
            <meshStandardMaterial color={tree.foliageColor} roughness={0.82} />
          </mesh>
          {/* Crown Tip */}
          <mesh position={[0, 0.68, 0]} castShadow>
            <coneGeometry args={[0.12, 0.26, 9]} />
            <meshStandardMaterial color={tree.foliageColor} roughness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Sculpted River-Washed Limestone Boulders */}
      {BOULDER_SPECS.map((boulder, idx) => (
        <mesh
          key={idx}
          position={boulder.pos}
          scale={boulder.scale}
          rotation={[0.2, boulder.rot, 0.1]}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#C8C4B8" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
};
