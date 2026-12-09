import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  PresentationControls,
} from '@react-three/drei';
import * as THREE from 'three';

const CeramicsTrio: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.16;
  });

  return (
    <group ref={groupRef} position={[0, -0.22, 0]} scale={compact ? 0.85 : 1}>
      <mesh position={[0, -0.52, 0]} receiveShadow>
        <boxGeometry args={[3.2, 0.12, 2.0]} />
        <meshStandardMaterial color="#E5DFD3" roughness={0.85} />
      </mesh>
      {/* Stoneware Pitchers */}
      <mesh position={[-0.65, -0.05, 0.1]} castShadow>
        <cylinderGeometry args={[0.24, 0.34, 0.82, 36]} />
        <meshStandardMaterial color="#343B2B" roughness={0.72} />
      </mesh>
      <mesh position={[0.15, -0.18, -0.15]} castShadow>
        <cylinderGeometry args={[0.38, 0.28, 0.56, 36]} />
        <meshStandardMaterial color="#B96F50" roughness={0.68} />
      </mesh>
      <mesh position={[0.78, -0.28, 0.22]} castShadow>
        <cylinderGeometry args={[0.22, 0.18, 0.36, 32]} />
        <meshStandardMaterial color="#FFFCF5" roughness={0.45} />
      </mesh>
    </group>
  );
};

export const SecondaryScene: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  return (
    <>
      <ambientLight intensity={0.72} color="#FFFCF5" />
      <directionalLight position={[4, 6, 4]} intensity={1.4} color="#FFF5E6" castShadow />
      <PresentationControls
        global
        snap
        rotation={[0.14, 0.12, 0]}
        polar={[-Math.PI / 9, Math.PI / 9]}
        azimuth={[-Math.PI / 3, Math.PI / 3]}
      >
        <CeramicsTrio compact={compact} />
      </PresentationControls>
      <ContactShadows position={[0, -0.62, 0]} opacity={0.2} scale={5} blur={2.4} color="#252622" />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={1.7} position={[0, 4, 3]} scale={[5, 3, 1]} color="#FFFCF5" />
      </Environment>
    </>
  );
};

export default SecondaryScene;
