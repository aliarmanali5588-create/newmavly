import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface DashboardSceneProps {
  activeLayer?: 'overview' | 'tasks' | 'timeline';
  reducedMotion?: boolean;
}

const LAYER_ORDER: Record<'overview' | 'tasks' | 'timeline', number> = {
  overview: 0,
  tasks: 1,
  timeline: 2,
};

export const DashboardScene: React.FC<DashboardSceneProps> = ({
  activeLayer = 'overview',
  reducedMotion = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const planeRefs = useRef<Array<THREE.Group | null>>([]);
  const activeIdx = LAYER_ORDER[activeLayer];

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      if (reducedMotion) {
        groupRef.current.rotation.y = -0.34;
        groupRef.current.rotation.x = 0.18;
      } else {
        const targetY = -0.34 + Math.sin(t * 0.4) * 0.08 + state.pointer.x * 0.14;
        const targetX = 0.18 - state.pointer.y * 0.07;
        groupRef.current.rotation.y = THREE.MathUtils.damp(
          groupRef.current.rotation.y,
          targetY,
          3.4,
          dt
        );
        groupRef.current.rotation.x = THREE.MathUtils.damp(
          groupRef.current.rotation.x,
          targetX,
          3.4,
          dt
        );
      }
    }

    planeRefs.current.forEach((plane, idx) => {
      if (!plane) return;
      const isFocused = idx === activeIdx;
      const baseZ = (idx - 1) * 0.42;
      const targetZ = baseZ + (isFocused ? 0.24 : 0);
      const targetScale = isFocused ? 1.04 : 0.96;
      plane.position.z = THREE.MathUtils.damp(plane.position.z, targetZ, 5, dt);
      plane.scale.setScalar(THREE.MathUtils.damp(plane.scale.x, targetScale, 5, dt));
    });
  });

  const layers = [
    { label: 'Overview', accent: '#9A8CFF', yOffset: 0.12 },
    { label: 'Tasks', accent: '#76D9C7', yOffset: 0 },
    { label: 'Timeline', accent: '#C4BAFF', yOffset: -0.12 },
  ];

  return (
    <>
      <color attach="background" args={['#17191F']} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 4]} intensity={1.4} color="#F5F5F3" />
      <pointLight position={[-3, 1, 3]} intensity={0.9} color="#9A8CFF" />
      <pointLight position={[3, -1, 3]} intensity={0.8} color="#76D9C7" />

      <group ref={groupRef}>
        {layers.map((layer, idx) => {
          const isActive = idx === activeIdx;
          return (
            <group
              key={layer.label}
              ref={(el) => {
                planeRefs.current[idx] = el;
              }}
              position={[0, layer.yOffset, (idx - 1) * 0.42]}
            >
              <mesh>
                <boxGeometry args={[2.35, 1.42, 0.045]} />
                <meshPhysicalMaterial
                  color={isActive ? '#262A32' : '#1A1D24'}
                  roughness={0.22}
                  metalness={0.45}
                  clearcoat={0.7}
                  transparent
                  opacity={isActive ? 0.96 : 0.68}
                />
              </mesh>
              <mesh position={[0, 0.56, 0.032]}>
                <boxGeometry args={[2.1, 0.08, 0.015]} />
                <meshStandardMaterial
                  color={layer.accent}
                  emissive={layer.accent}
                  emissiveIntensity={isActive ? 0.45 : 0.12}
                />
              </mesh>
              <mesh position={[-0.45, 0.1, 0.032]}>
                <boxGeometry args={[1.15, 0.48, 0.015]} />
                <meshStandardMaterial color="#14161B" roughness={0.4} />
              </mesh>
              <mesh position={[0.62, 0.1, 0.032]}>
                <boxGeometry args={[0.78, 0.48, 0.015]} />
                <meshStandardMaterial color="#20232A" roughness={0.35} />
              </mesh>
            </group>
          );
        })}
      </group>

      <Environment resolution={128}>
        <Lightformer form="rect" intensity={1.6} position={[0, 4, 3]} scale={[5, 3, 1]} color="#C4BAFF" />
      </Environment>
    </>
  );
};

export default DashboardScene;
