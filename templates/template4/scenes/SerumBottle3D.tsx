import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';

export interface SerumBottle3DProps {
  liquidColor?: string;
  glassTint?: string;
  collarColor?: string;
  labelColor?: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

export const SerumBottle3D: React.FC<SerumBottle3DProps> = ({
  liquidColor = '#D2BA95',
  glassTint = '#F2EBE1',
  collarColor = '#C8B69B',
  labelColor = '#FBF9F5',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) => {
  const outerGlassGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.95),
      new THREE.Vector2(0.42, -0.95),
      new THREE.Vector2(0.5, -0.89),
      new THREE.Vector2(0.52, -0.78),
      new THREE.Vector2(0.52, 0.34),
      new THREE.Vector2(0.46, 0.5),
      new THREE.Vector2(0.24, 0.64),
      new THREE.Vector2(0.24, 0.78),
      new THREE.Vector2(0.21, 0.8),
      new THREE.Vector2(0.0, 0.8),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  const innerLiquidGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.84),
      new THREE.Vector2(0.44, -0.84),
      new THREE.Vector2(0.45, -0.74),
      new THREE.Vector2(0.45, 0.24),
      new THREE.Vector2(0.39, 0.35),
      new THREE.Vector2(0.0, 0.35),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  const pipetteBulbGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.15, 0.02),
      new THREE.Vector2(0.16, 0.22),
      new THREE.Vector2(0.12, 0.42),
      new THREE.Vector2(0.05, 0.51),
      new THREE.Vector2(0.0, 0.53),
    ];
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  useEffect(() => {
    return () => {
      outerGlassGeo.dispose();
      innerLiquidGeo.dispose();
      pipetteBulbGeo.dispose();
    };
  }, [outerGlassGeo, innerLiquidGeo, pipetteBulbGeo]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Heavy-base sculpted glass vessel */}
      <mesh geometry={outerGlassGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={glassTint}
          roughness={0.14}
          metalness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.08}
          ior={1.5}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Botanical oil / serum liquid interior */}
      <mesh geometry={innerLiquidGeo}>
        <meshPhysicalMaterial
          color={liquidColor}
          roughness={0.12}
          metalness={0.05}
          clearcoat={0.9}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Glass dropper stem suspended inside vessel */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.028, 0.022, 1.32, 18]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          roughness={0.1}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Tactile linen paper wrap label */}
      <mesh position={[0, -0.22, 0]} castShadow>
        <cylinderGeometry args={[0.526, 0.526, 0.84, 48, 1, true]} />
        <meshStandardMaterial color={labelColor} roughness={0.86} metalness={0.02} />
      </mesh>

      {/* Minimal espresso hairline ring on label top & bottom */}
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.529, 0.529, 0.015, 48, 1, true]} />
        <meshStandardMaterial color="#30251F" roughness={0.6} />
      </mesh>
      <mesh position={[0, -0.58, 0]}>
        <cylinderGeometry args={[0.529, 0.529, 0.012, 48, 1, true]} />
        <meshStandardMaterial color="#30251F" roughness={0.6} />
      </mesh>

      {/* Brushed champagne metal dropper collar */}
      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[0.255, 0.265, 0.24, 40]} />
        <meshStandardMaterial color={collarColor} roughness={0.28} metalness={0.84} />
      </mesh>
      <mesh position={[0, 0.71, 0]}>
        <cylinderGeometry args={[0.275, 0.275, 0.03, 40]} />
        <meshStandardMaterial color="#A89375" roughness={0.32} metalness={0.86} />
      </mesh>

      {/* Soft-touch espresso dropper bulb */}
      <mesh geometry={pipetteBulbGeo} position={[0, 0.93, 0]} castShadow>
        <meshStandardMaterial color="#30251F" roughness={0.55} metalness={0.08} />
      </mesh>
    </group>
  );
};

export default SerumBottle3D;
