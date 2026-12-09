import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface AbstractFormSceneProps {
  reducedMotion?: boolean;
}

export const AbstractFormScene: React.FC<AbstractFormSceneProps> = ({
  reducedMotion = false,
}) => {
  const sculptureRef = useRef<THREE.Group>(null);
  const discRef = useRef<THREE.Mesh>(null);

  const materials = useMemo(() => {
    const carbon = new THREE.MeshStandardMaterial({
      color: '#111111',
      roughness: 0.6,
      metalness: 0.28,
    });
    const ivory = new THREE.MeshStandardMaterial({
      color: '#F4F1EA',
      roughness: 0.5,
      metalness: 0.1,
    });
    const chartreuse = new THREE.MeshStandardMaterial({
      color: '#C6E56B',
      roughness: 0.25,
      metalness: 0.25,
    });
    return { carbon, ivory, chartreuse };
  }, []);

  React.useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    if (sculptureRef.current) {
      if (reducedMotion) {
        sculptureRef.current.rotation.y = 0.35;
      } else {
        sculptureRef.current.rotation.y = THREE.MathUtils.damp(
          sculptureRef.current.rotation.y,
          0.35 + Math.sin(t * 0.28) * 0.25 + state.pointer.x * 0.22,
          3.0,
          dt
        );
      }
    }
    if (!reducedMotion && discRef.current) {
      discRef.current.rotation.z = t * 0.14;
    }
  });

  return (
    <>
      <color attach="background" args={['#E7E3DA']} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 4]} intensity={1.55} color="#FBFAF7" />
      <pointLight position={[-3, 0, 3]} intensity={0.45} color="#C6E56B" />

      <group ref={sculptureRef}>
        <mesh position={[-0.45, 0, 0]} material={materials.carbon}>
          <cylinderGeometry args={[0.42, 0.42, 1.55, 48]} />
        </mesh>
        <mesh position={[0.42, 0.18, 0.2]} material={materials.ivory}>
          <boxGeometry args={[0.72, 1.18, 0.45]} />
        </mesh>
        <mesh
          ref={discRef}
          position={[0.08, -0.05, 0]}
          rotation={[0.45, 0.25, 0]}
          material={materials.chartreuse}
        >
          <torusGeometry args={[1.05, 0.025, 16, 72]} />
        </mesh>
      </group>

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.5}
          position={[0, 4, 3]}
          scale={[5, 3, 1]}
          color="#FBFAF7"
        />
      </Environment>
    </>
  );
};

export default AbstractFormScene;
