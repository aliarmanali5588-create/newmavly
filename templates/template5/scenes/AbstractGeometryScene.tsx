import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

export interface AbstractGeometrySceneProps {
  compact?: boolean;
}

const GeometricCluster: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const clusterRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!clusterRef.current) return;
    const t = state.clock.getElapsedTime();
    clusterRef.current.rotation.y = t * 0.2;
    clusterRef.current.rotation.x = Math.sin(t * 0.3) * 0.14;
  });

  return (
    <group ref={clusterRef} scale={compact ? 0.85 : 1}>
      <mesh position={[0, 0, 0]}>
        <dodecahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial color="#24282D" roughness={0.32} metalness={0.82} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.38, 0.032, 18, 72]} />
        <meshStandardMaterial color="#FF613F" roughness={0.25} metalness={0.25} />
      </mesh>
      <mesh position={[0.92, -0.55, 0.45]}>
        <boxGeometry args={[0.38, 0.38, 0.38]} />
        <meshStandardMaterial color="#F3F1EB" roughness={0.4} metalness={0.1} />
      </mesh>
    </group>
  );
};

export const AbstractGeometryScene: React.FC<AbstractGeometrySceneProps> = ({
  compact = false,
}) => {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 4]} intensity={1.6} color="#F3F1EB" />
      <pointLight position={[-3, -2, 2]} intensity={0.85} color="#FF613F" />
      <GeometricCluster compact={compact} />
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.8}
          position={[0, 3.5, 3]}
          scale={[5, 2, 1]}
          color="#F3F1EB"
        />
      </Environment>
    </>
  );
};

export default AbstractGeometryScene;
