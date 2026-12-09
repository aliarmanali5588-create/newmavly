import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ArchitectureModelProps {
  compact?: boolean;
  reducedMotion?: boolean;
}

const TREE_SPECS: Array<{ pos: [number, number, number]; scale: number; lean: number }> = [
  { pos: [-1.85, -0.42, -0.75], scale: 1.05, lean: 0.04 },
  { pos: [-1.52, -0.42, 0.92], scale: 0.85, lean: -0.03 },
  { pos: [1.88, -0.42, -0.82], scale: 0.96, lean: 0.02 },
];

export const ArchitectureModel: React.FC<ArchitectureModelProps> = ({
  compact = false,
  reducedMotion = false,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const waterRef = useRef<THREE.Mesh>(null);
  const targetRot = useMemo(() => ({ x: 0.04, y: -0.32 }), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (rootRef.current) {
      if (reducedMotion) {
        rootRef.current.rotation.y = targetRot.y;
        rootRef.current.rotation.x = targetRot.x;
      } else {
        const t = state.clock.getElapsedTime();
        const px = state.pointer.x * 0.14;
        const py = state.pointer.y * 0.06;
        const desiredY = targetRot.y + Math.sin(t * 0.22) * 0.08 + px;
        const desiredX = targetRot.x - py;
        rootRef.current.rotation.y = THREE.MathUtils.damp(
          rootRef.current.rotation.y,
          desiredY,
          3.2,
          dt
        );
        rootRef.current.rotation.x = THREE.MathUtils.damp(
          rootRef.current.rotation.x,
          desiredX,
          3.2,
          dt
        );
      }
    }

    if (waterRef.current && !reducedMotion) {
      const t = state.clock.getElapsedTime();
      waterRef.current.position.y = -0.315 + Math.sin(t * 1.1) * 0.0025;
    }
  });

  // Procedural canvas grain texture for travertine / limestone realism
  const stoneTexture = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#E5DFD3';
    ctx.fillRect(0, 0, 256, 256);

    for (let y = 0; y < 256; y += 3) {
      const shade = 216 + Math.floor(Math.sin(y * 0.17) * 8 + (y % 7));
      ctx.fillStyle = `rgba(${shade}, ${shade - 6}, ${shade - 15}, 0.28)`;
      ctx.fillRect(0, y, 256, 1.5);
    }

    for (let i = 0; i < 420; i++) {
      const x = (i * 73) % 256;
      const y = (i * 137) % 256;
      const w = (i % 5) + 1;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(139,132,120,0.14)' : 'rgba(251,250,247,0.22)';
      ctx.fillRect(x, y, w, 1);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    return tex;
  }, []);

  return (
    <group ref={rootRef} position={[0, -0.18, 0]} scale={compact ? 0.88 : 1}>
      {/* 1. Subtle Terrain Elevation Plane */}
      <mesh position={[0, -0.58, 0]} receiveShadow>
        <boxGeometry args={[5.4, 0.14, 4.2]} />
        <meshStandardMaterial color="#D8D1C5" roughness={0.92} metalness={0.02} />
      </mesh>
      <mesh position={[0.15, -0.49, -0.08]} receiveShadow>
        <boxGeometry args={[4.4, 0.08, 3.25]} />
        <meshStandardMaterial color="#CEC6B8" roughness={0.88} metalness={0.02} />
      </mesh>

      {/* 2. Main Limestone Plinth & Travertine Terrace */}
      <mesh position={[0.05, -0.4, 0.04]} receiveShadow castShadow>
        <boxGeometry args={[3.55, 0.16, 2.55]} />
        <meshStandardMaterial
          color="#D8D1C5"
          map={stoneTexture}
          roughness={0.78}
          metalness={0.03}
        />
      </mesh>

      {/* Stepped Courtyard Entry Pavers */}
      {[-0.25, 0.08, 0.41].map((zPos, i) => (
        <mesh key={`step-${i}`} position={[-1.42, -0.34, zPos]} receiveShadow castShadow>
          <boxGeometry args={[0.42, 0.04, 0.24]} />
          <meshStandardMaterial color="#C1B8A9" roughness={0.82} />
        </mesh>
      ))}

      {/* 3. Calm Courtyard Water Reflection Basin */}
      <mesh position={[-0.78, -0.33, 0.56]} receiveShadow>
        <boxGeometry args={[1.42, 0.04, 1.12]} />
        <meshStandardMaterial color="#2D3631" roughness={0.35} metalness={0.15} />
      </mesh>
      <mesh ref={waterRef} position={[-0.78, -0.315, 0.56]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.38, 1.08]} />
        <meshPhysicalMaterial
          color="#6C7D76"
          roughness={0.08}
          metalness={0.28}
          clearcoat={1}
          clearcoatRoughness={0.05}
          transparent
          opacity={0.86}
        />
      </mesh>

      {/* 4. Primary Monolithic Stone & Plaster Ground Volume */}
      <mesh position={[0.62, 0.06, -0.32]} castShadow receiveShadow>
        <boxGeometry args={[1.88, 0.78, 1.54]} />
        <meshStandardMaterial
          color="#FBFAF7"
          map={stoneTexture}
          roughness={0.72}
          metalness={0.02}
        />
      </mesh>

      {/* Recessed Warm Oak Interior Core */}
      <mesh position={[0.14, 0.03, 0.16]} castShadow receiveShadow>
        <boxGeometry args={[1.05, 0.72, 0.92]} />
        <meshStandardMaterial color="#9D7D5F" roughness={0.62} metalness={0.05} />
      </mesh>

      {/* Interior Warm Architectural Light Wash */}
      <mesh position={[0.02, 0.34, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.85, 0.65]} />
        <meshStandardMaterial
          color="#FFF3DF"
          emissive="#FFE7C2"
          emissiveIntensity={0.45}
          roughness={0.9}
        />
      </mesh>

      {/* Hearth Masonry Pier */}
      <mesh position={[0.92, 0.38, -0.58]} castShadow receiveShadow>
        <boxGeometry args={[0.34, 1.44, 0.36]} />
        <meshStandardMaterial color="#C1B8A9" roughness={0.8} metalness={0.03} />
      </mesh>

      {/* 5. Physical Glass Curtain Wall & Brushed Bronze Mullions */}
      <mesh position={[-0.48, 0.04, -0.26]}>
        <boxGeometry args={[0.96, 0.74, 1.32]} />
        <meshPhysicalMaterial
          color="#E6ECE9"
          roughness={0.06}
          metalness={0.08}
          clearcoat={1}
          ior={1.52}
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </mesh>

      {/* Vertical Bronze Mullions */}
      {[-0.95, -0.48, -0.02].map((xPos, idx) => (
        <mesh key={`mullion-f-${idx}`} position={[xPos, 0.04, 0.4]} castShadow>
          <boxGeometry args={[0.026, 0.74, 0.032]} />
          <meshStandardMaterial color="#3F3932" roughness={0.32} metalness={0.72} />
        </mesh>
      ))}
      {[-0.86, -0.26, 0.34].map((zPos, idx) => (
        <mesh key={`mullion-s-${idx}`} position={[-0.96, 0.04, zPos]} castShadow>
          <boxGeometry args={[0.032, 0.74, 0.026]} />
          <meshStandardMaterial color="#3F3932" roughness={0.32} metalness={0.72} />
        </mesh>
      ))}

      {/* 6. Sculptural Colonnade Piers Supporting Cantilever */}
      {[-1.36, -0.78, -0.2].map((xPos, idx) => (
        <mesh key={`pillar-${idx}`} position={[xPos, 0.06, 0.94]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 0.78, 0.1]} />
          <meshStandardMaterial color="#C1B8A9" roughness={0.76} metalness={0.03} />
        </mesh>
      ))}

      {/* 7. Dramatic Cantilevered Roof Slab & Oak Soffit Underside */}
      <mesh position={[-0.08, 0.5, 0.06]} castShadow receiveShadow>
        <boxGeometry args={[3.22, 0.08, 2.22]} />
        <meshStandardMaterial color="#A38364" roughness={0.6} metalness={0.04} />
      </mesh>
      <mesh position={[-0.08, 0.59, 0.06]} castShadow receiveShadow>
        <boxGeometry args={[3.32, 0.13, 2.3]} />
        <meshStandardMaterial
          color="#D8D1C5"
          map={stoneTexture}
          roughness={0.72}
          metalness={0.04}
        />
      </mesh>

      {/* Minimalist Terrace Parapet Rail */}
      <mesh position={[-0.08, 0.72, 1.16]}>
        <boxGeometry args={[3.2, 0.018, 0.018]} />
        <meshStandardMaterial color="#3F3932" roughness={0.35} metalness={0.7} />
      </mesh>
      {[-1.58, -0.8, 0, 0.8, 1.52].map((xPos, idx) => (
        <mesh key={`post-${idx}`} position={[xPos, 0.68, 1.16]}>
          <boxGeometry args={[0.018, 0.09, 0.018]} />
          <meshStandardMaterial color="#3F3932" roughness={0.35} metalness={0.7} />
        </mesh>
      ))}

      {/* 8. Upper Clerestory Studio Volume */}
      <mesh position={[0.42, 0.92, -0.34]} castShadow receiveShadow>
        <boxGeometry args={[1.52, 0.54, 1.12]} />
        <meshStandardMaterial color="#EAE4DA" roughness={0.7} metalness={0.03} />
      </mesh>
      <mesh position={[0.42, 0.94, 0.23]}>
        <boxGeometry args={[1.18, 0.32, 0.04]} />
        <meshPhysicalMaterial
          color="#DCE5E1"
          roughness={0.08}
          metalness={0.1}
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh position={[0.42, 1.21, -0.34]} castShadow receiveShadow>
        <boxGeometry args={[1.64, 0.07, 1.24]} />
        <meshStandardMaterial color="#C1B8A9" roughness={0.7} metalness={0.05} />
      </mesh>
      <mesh position={[0.42, 1.26, -0.34]}>
        <boxGeometry args={[0.88, 0.04, 0.56]} />
        <meshStandardMaterial color="#38483D" roughness={0.45} metalness={0.35} />
      </mesh>

      {/* 9. Minimalist Multi-Part Nordic Trees (Grounded on Terrain) */}
      {TREE_SPECS.map((tree, idx) => (
        <group
          key={`tree-${idx}`}
          position={tree.pos}
          scale={tree.scale}
          rotation={[0, idx * 0.9, tree.lean]}
        >
          {/* Tapered Trunk */}
          <mesh position={[0, 0.36, 0]} castShadow>
            <cylinderGeometry args={[0.022, 0.038, 0.72, 8]} />
            <meshStandardMaterial color="#8B8478" roughness={0.88} />
          </mesh>
          {/* Lower Foliage Tier */}
          <mesh position={[0.04, 0.66, 0.02]} castShadow>
            <icosahedronGeometry args={[0.24, 1]} />
            <meshStandardMaterial color="#889583" roughness={0.86} />
          </mesh>
          {/* Upper Foliage Crown */}
          <mesh position={[-0.03, 0.86, -0.02]} castShadow>
            <icosahedronGeometry args={[0.19, 1]} />
            <meshStandardMaterial color="#A8B2A4" roughness={0.84} />
          </mesh>
        </group>
      ))}

      {/* Sculptural Courtyard Bench */}
      <mesh position={[0.25, -0.27, 0.85]} castShadow receiveShadow>
        <boxGeometry args={[0.56, 0.06, 0.18]} />
        <meshStandardMaterial color="#A38364" roughness={0.62} />
      </mesh>
    </group>
  );
};
