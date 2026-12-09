import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface ProductSceneProps {
  reducedMotion?: boolean;
}

export const ProductScene: React.FC<ProductSceneProps> = ({
  reducedMotion = false,
}) => {
  const coreRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (coreRef.current) {
      if (reducedMotion) {
        coreRef.current.rotation.y = 0.45;
      } else {
        coreRef.current.rotation.y = THREE.MathUtils.damp(
          coreRef.current.rotation.y,
          0.45 + Math.sin(t * 0.4) * 0.25 + state.pointer.x * 0.2,
          3.2,
          dt
        );
      }
    }
    if (!reducedMotion) {
      if (ringARef.current) ringARef.current.rotation.z = t * 0.25;
      if (ringBRef.current) ringBRef.current.rotation.x = t * 0.18;
    }
  });

  return (
    <>
      <color attach="background" args={['#17191F']} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 4]} intensity={1.5} color="#F5F5F3" />
      <pointLight position={[-3, 1, 3]} intensity={1.0} color="#9A8CFF" />
      <pointLight position={[3, -1, 3]} intensity={0.9} color="#76D9C7" />

      <group ref={coreRef}>
        {/* Central Obsidian Synchronization Core */}
        <mesh>
          <boxGeometry args={[0.92, 0.92, 0.92]} />
          <meshPhysicalMaterial
            color="#20232A"
            roughness={0.2}
            metalness={0.65}
            clearcoat={0.85}
          />
        </mesh>

        {/* Internal Violet Accent Slabs */}
        <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[1.18, 0.26, 0.26]} />
          <meshStandardMaterial
            color="#9A8CFF"
            emissive="#9A8CFF"
            emissiveIntensity={0.35}
            roughness={0.25}
          />
        </mesh>

        {/* Orbital Workflow Rings */}
        <mesh ref={ringARef} rotation={[0.5, 0.2, 0]}>
          <torusGeometry args={[1.32, 0.024, 16, 64]} />
          <meshStandardMaterial
            color="#76D9C7"
            emissive="#76D9C7"
            emissiveIntensity={0.45}
          />
        </mesh>
        <mesh ref={ringBRef} rotation={[-0.4, 0.6, 0.3]}>
          <torusGeometry args={[1.56, 0.018, 16, 64]} />
          <meshStandardMaterial
            color="#C4BAFF"
            emissive="#9A8CFF"
            emissiveIntensity={0.35}
          />
        </mesh>
      </group>

      <Environment resolution={128}>
        <Lightformer form="rect" intensity={1.6} position={[0, 4, 3]} scale={[5, 3, 1]} color="#C4BAFF" />
      </Environment>
    </>
  );
};

export default ProductScene;
