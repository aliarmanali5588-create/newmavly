import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  Lightformer,
  PresentationControls,
} from '@react-three/drei';
import * as THREE from 'three';

export interface KineticFormSceneProps {
  compact?: boolean;
  reducedMotion?: boolean;
  scrollProgress?: number;
}

const SLAT_COUNT = 24;
const _dummy = new THREE.Object3D();

const KineticWaveStrata: React.FC<{
  compact?: boolean;
  reducedMotion?: boolean;
  scrollProgress?: number;
}> = ({ compact = false, reducedMotion = false, scrollProgress = 0 }) => {
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const lensRef = useRef<THREE.Mesh>(null);
  const frameRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const slatGeo = useMemo(() => new THREE.BoxGeometry(0.11, 1.55, 1.05), []);

  useEffect(() => {
    return () => {
      slatGeo.dispose();
    };
  }, [slatGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (instancedRef.current) {
      for (let i = 0; i < SLAT_COUNT; i++) {
        const norm = (i / (SLAT_COUNT - 1)) * 2 - 1;
        const wave = reducedMotion
          ? Math.sin(norm * 2.2) * 0.2
          : Math.sin(norm * 2.6 + t * 1.15 + scrollProgress * 3.0) * 0.34;
        const twist = reducedMotion
          ? norm * 0.25
          : Math.cos(norm * 2.0 + t * 0.85) * 0.32 + pointer.x * 0.28;

        _dummy.position.set(norm * 2.25, wave, Math.cos(norm * 1.8) * 0.16);
        _dummy.rotation.set(twist * 0.45, norm * 0.18, twist * 0.22);
        const hScale = 0.72 + Math.cos(norm * 1.5) * 0.38;
        _dummy.scale.set(1, hScale, 1);
        _dummy.updateMatrix();
        instancedRef.current.setMatrixAt(i, _dummy.matrix);
      }
      instancedRef.current.instanceMatrix.needsUpdate = true;
    }

    if (lensRef.current && !reducedMotion) {
      lensRef.current.position.x = THREE.MathUtils.lerp(
        lensRef.current.position.x,
        pointer.x * 0.85,
        dt * 3
      );
      lensRef.current.position.y = THREE.MathUtils.lerp(
        lensRef.current.position.y,
        pointer.y * 0.45 + 0.12,
        dt * 3
      );
      lensRef.current.rotation.z = t * 0.18;
    }

    if (frameRef.current) {
      const targetRotY = reducedMotion ? -0.15 : pointer.x * 0.14 - 0.12;
      frameRef.current.rotation.y = THREE.MathUtils.lerp(
        frameRef.current.rotation.y,
        targetRotY,
        dt * 2.2
      );
    }
  });

  return (
    <group ref={frameRef} scale={compact ? 0.78 : 0.95}>
      {/* Dynamic Kinetic Architectural Louvers */}
      <instancedMesh
        ref={instancedRef}
        args={[slatGeo, undefined, SLAT_COUNT]}
        castShadow
        receiveShadow
        frustumCulled={false}
      >
        <meshStandardMaterial
          color="#24282D"
          roughness={0.34}
          metalness={0.74}
        />
      </instancedMesh>

      {/* Suspended Optical Signal-Orange Refractive Disc */}
      <mesh
        ref={lensRef}
        position={[0.15, 0.12, 0.85]}
        rotation={[0.1, -0.25, 0]}
      >
        <cylinderGeometry args={[0.56, 0.56, 0.08, 48]} />
        <meshPhysicalMaterial
          color="#FF613F"
          roughness={0.14}
          metalness={0.08}
          clearcoat={1}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Tensioned Ivory Frame Horizon Line */}
      <mesh position={[0, -1.15, 0]}>
        <boxGeometry args={[5.2, 0.024, 0.024]} />
        <meshStandardMaterial color="#F3F1EB" roughness={0.4} metalness={0.4} />
      </mesh>
    </group>
  );
};

export const KineticFormScene: React.FC<KineticFormSceneProps> = ({
  compact = false,
  reducedMotion = false,
  scrollProgress = 0,
}) => {
  return (
    <>
      <ambientLight intensity={0.45} color="#E6E3DC" />
      <directionalLight position={[4, 6, 4]} intensity={1.75} color="#F4F2ED" />
      <directionalLight position={[-4, -2, -3]} intensity={0.75} color="#FF613F" />

      <PresentationControls
        global
        snap
        rotation={[0.06, -0.1, 0]}
        polar={[-Math.PI / 9, Math.PI / 9]}
        azimuth={[-Math.PI / 4, Math.PI / 4]}
      >
        <KineticWaveStrata
          compact={compact}
          reducedMotion={reducedMotion}
          scrollProgress={scrollProgress}
        />
      </PresentationControls>

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2}
          position={[0, 4, 3]}
          scale={[6, 2.5, 1]}
          color="#F3F1EB"
        />
        <Lightformer
          form="circle"
          intensity={1.2}
          position={[3.5, 0, 2]}
          scale={[2.5, 2.5, 1]}
          color="#FF613F"
        />
      </Environment>
    </>
  );
};

export default KineticFormScene;
