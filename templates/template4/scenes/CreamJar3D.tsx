import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';

export interface CreamJar3DProps {
  jarColor?: string;
  lidColor?: string;
  accentColor?: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}

export const CreamJar3D: React.FC<CreamJar3DProps> = ({
  jarColor = '#F3ECE2',
  lidColor = '#C8B69B',
  accentColor = '#30251F',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) => {
  const jarBodyGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.38),
      new THREE.Vector2(0.56, -0.38),
      new THREE.Vector2(0.66, -0.33),
      new THREE.Vector2(0.7, -0.22),
      new THREE.Vector2(0.7, 0.22),
      new THREE.Vector2(0.64, 0.28),
      new THREE.Vector2(0.57, 0.3),
      new THREE.Vector2(0.0, 0.3),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  useEffect(() => {
    return () => {
      jarBodyGeo.dispose();
    };
  }, [jarBodyGeo]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Matte porcelain ceramic jar vessel */}
      <mesh geometry={jarBodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={jarColor}
          roughness={0.38}
          metalness={0.03}
          clearcoat={0.42}
          clearcoatRoughness={0.28}
        />
      </mesh>

      {/* Linen wrap label band */}
      <mesh position={[0, -0.02, 0]} castShadow>
        <cylinderGeometry args={[0.706, 0.706, 0.34, 48, 1, true]} />
        <meshStandardMaterial color="#FBF9F5" roughness={0.84} />
      </mesh>

      {/* Hairline espresso accent band */}
      <mesh position={[0, 0.13, 0]}>
        <cylinderGeometry args={[0.709, 0.709, 0.014, 48, 1, true]} />
        <meshStandardMaterial color={accentColor} roughness={0.55} />
      </mesh>

      {/* Recessed neck trim */}
      <mesh position={[0, 0.29, 0]}>
        <cylinderGeometry args={[0.63, 0.65, 0.05, 44]} />
        <meshStandardMaterial color="#A89375" roughness={0.32} metalness={0.78} />
      </mesh>

      {/* Satin-matte champagne / timber sculpted lid */}
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.67, 0.68, 0.22, 48]} />
        <meshPhysicalMaterial
          color={lidColor}
          roughness={0.34}
          metalness={0.35}
          clearcoat={0.35}
          clearcoatRoughness={0.22}
        />
      </mesh>

      {/* Flush beveled top crest */}
      <mesh position={[0, 0.535, 0]}>
        <cylinderGeometry args={[0.62, 0.66, 0.02, 48]} />
        <meshStandardMaterial color={lidColor} roughness={0.3} metalness={0.4} />
      </mesh>
    </group>
  );
};

export default CreamJar3D;
