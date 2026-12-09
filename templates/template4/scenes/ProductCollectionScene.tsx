import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  PresentationControls,
} from '@react-three/drei';
import * as THREE from 'three';
import { SerumBottle3D } from './SerumBottle3D';
import { CreamJar3D } from './CreamJar3D';

export interface ProductCollectionSceneProps {
  interactive?: boolean;
  compact?: boolean;
}

const CollectionEnsemble: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      Math.sin(t * 0.24) * 0.18 - 0.14,
      dt * 2
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]} scale={compact ? 0.85 : 0.96}>
      {/* Dual architectural stone plinth */}
      <mesh position={[0, -1.04, 0]} receiveShadow>
        <cylinderGeometry args={[1.95, 2.05, 0.16, 56]} />
        <meshStandardMaterial color="#E5DED3" roughness={0.86} />
      </mesh>
      <mesh position={[-0.4, -0.88, -0.08]} receiveShadow castShadow>
        <boxGeometry args={[1.45, 0.18, 1.25]} />
        <meshStandardMaterial color="#DDD2C3" roughness={0.84} />
      </mesh>

      {/* Renewal Serum Flacon */}
      <Float speed={1} rotationIntensity={0.04} floatIntensity={0.06}>
        <SerumBottle3D
          position={[-0.42, 0.18, 0.04]}
          liquidColor="#CEB389"
          glassTint="#F6EFE5"
          scale={0.96}
        />
      </Float>

      {/* Night Ritual Oil Flacon */}
      <SerumBottle3D
        position={[0.42, 0.02, -0.35]}
        liquidColor="#7D5C3E"
        glassTint="#B98A5C"
        collarColor="#8C7456"
        scale={0.82}
      />

      {/* Cloud Barrier Cream Jar */}
      <CreamJar3D
        position={[0.72, -0.58, 0.42]}
        jarColor="#E8ECE3"
        lidColor="#C8B69B"
        scale={0.78}
      />
    </group>
  );
};

export const ProductCollectionScene: React.FC<ProductCollectionSceneProps> = ({
  interactive = true,
  compact = false,
}) => {
  const scene = <CollectionEnsemble compact={compact} />;

  return (
    <>
      <ambientLight intensity={0.82} color="#FBF7F1" />
      <directionalLight position={[4, 6, 4]} intensity={1.45} color="#FFF8EF" castShadow />
      <directionalLight position={[-4, 2, -2]} intensity={0.55} color="#E6DAC9" />

      {interactive ? (
        <PresentationControls
          global
          snap
          rotation={[0.06, 0.14, 0]}
          polar={[-Math.PI / 10, Math.PI / 10]}
          azimuth={[-Math.PI / 3, Math.PI / 3]}
        >
          {scene}
        </PresentationControls>
      ) : (
        scene
      )}

      <ContactShadows
        position={[0, -1.25, 0]}
        opacity={0.22}
        scale={6}
        blur={2.4}
        color="#30251F"
      />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.8}
          position={[0, 4, 3]}
          scale={[5, 3, 1]}
          color="#FFFBF5"
        />
        <Lightformer
          form="circle"
          intensity={1.1}
          position={[-3.5, 1.5, 2]}
          scale={[3, 3, 1]}
          color="#EAE0D2"
        />
      </Environment>
    </>
  );
};

export default ProductCollectionScene;
