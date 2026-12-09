import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface DataVisualizationSceneProps {
  mode?: 'velocity' | 'completion' | 'workload';
  reducedMotion?: boolean;
}

const MODE_HEIGHTS: Record<'velocity' | 'completion' | 'workload', number[]> = {
  velocity: [0.55, 0.72, 0.65, 0.88, 0.96, 1.12],
  completion: [1.05, 0.94, 0.88, 0.76, 0.68, 0.52],
  workload: [0.78, 0.82, 0.72, 0.76, 0.68, 0.74],
};

export const DataVisualizationScene: React.FC<DataVisualizationSceneProps> = ({
  mode = 'velocity',
  reducedMotion = false,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const barsRef = useRef<Array<THREE.Mesh | null>>([]);
  const targets = MODE_HEIGHTS[mode];

  const trendTube = useMemo(() => {
    const pts = targets.map(
      (h, i) => new THREE.Vector3(-1.15 + i * 0.46, -0.42 + h + 0.16, 0.18)
    );
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.TubeGeometry(curve, 32, 0.022, 8, false);
  }, [targets]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetY = reducedMotion
        ? -0.2
        : -0.2 + Math.sin(t * 0.35) * 0.08 + state.pointer.x * 0.15;
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        targetY,
        3.5,
        dt
      );
    }

    barsRef.current.forEach((bar, idx) => {
      if (!bar) return;
      const desiredScale = targets[idx] ?? 0.7;
      bar.scale.y = THREE.MathUtils.damp(bar.scale.y, desiredScale, 4.5, dt);
      bar.position.y = -0.52 + (bar.scale.y * 0.95) / 2;
    });
  });

  return (
    <>
      <color attach="background" args={['#17191F']} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 4]} intensity={1.5} color="#F5F5F3" />
      <pointLight position={[-3, 2, 2]} intensity={0.9} color="#9A8CFF" />

      <group ref={groupRef} position={[0, -0.05, 0]}>
        {/* Obsidian Reference Base Plane */}
        <mesh position={[0, -0.56, 0]} receiveShadow>
          <boxGeometry args={[3.1, 0.08, 1.5]} />
          <meshStandardMaterial color="#20232A" roughness={0.45} metalness={0.45} />
        </mesh>

        {/* Volumetric Metric Bars */}
        {targets.map((_, idx) => {
          const x = -1.15 + idx * 0.46;
          const isAccent = idx % 2 === 0;
          return (
            <mesh
              key={`metric-bar-${idx}`}
              ref={(el) => {
                barsRef.current[idx] = el;
              }}
              position={[x, -0.1, 0]}
            >
              <boxGeometry args={[0.24, 0.95, 0.24]} />
              <meshStandardMaterial
                color={isAccent ? '#9A8CFF' : '#76D9C7'}
                emissive={isAccent ? '#9A8CFF' : '#76D9C7'}
                emissiveIntensity={0.28}
                roughness={0.22}
                metalness={0.5}
              />
            </mesh>
          );
        })}

        {/* Floating Trend Curve */}
        <mesh geometry={trendTube}>
          <meshStandardMaterial
            color="#C4BAFF"
            emissive="#9A8CFF"
            emissiveIntensity={0.5}
            roughness={0.2}
          />
        </mesh>
      </group>

      <Environment resolution={128}>
        <Lightformer form="rect" intensity={1.5} position={[0, 4, 3]} scale={[5, 3, 1]} color="#76D9C7" />
      </Environment>
    </>
  );
};

export default DataVisualizationScene;
