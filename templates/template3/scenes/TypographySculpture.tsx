import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Center, Text3D, type FontData } from '@react-three/drei';
import * as THREE from 'three';
import helvetikerBoldRaw from '../assets/fonts/helvetiker_bold.typeface.json';
import droidSerifBoldRaw from '../assets/fonts/droid_serif_bold.typeface.json';

const helvetikerFont = helvetikerBoldRaw as unknown as FontData;
const droidSerifFont = droidSerifBoldRaw as unknown as FontData;

interface TypographySculptureProps {
  compact?: boolean;
  reducedMotion?: boolean;
  scrollProgress?: number;
}

export const TypographySculpture: React.FC<TypographySculptureProps> = ({
  compact = false,
  reducedMotion = false,
  scrollProgress = 0,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const topWordRef = useRef<THREE.Group>(null);
  const bottomWordRef = useRef<THREE.Group>(null);
  const plinthRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const chartreuseMarkerRef = useRef<THREE.Mesh>(null);

  const materials = useMemo(() => {
    const matteCarbon = new THREE.MeshStandardMaterial({
      color: '#111111',
      roughness: 0.72,
      metalness: 0.22,
    });
    const warmIvory = new THREE.MeshStandardMaterial({
      color: '#F4F1EA',
      roughness: 0.55,
      metalness: 0.08,
    });
    const satinGraphite = new THREE.MeshPhysicalMaterial({
      color: '#20201F',
      roughness: 0.34,
      metalness: 0.48,
      clearcoat: 0.45,
      clearcoatRoughness: 0.3,
    });
    const brushedAluminum = new THREE.MeshStandardMaterial({
      color: '#D9D4C9',
      roughness: 0.26,
      metalness: 0.85,
    });
    const concreteSlate = new THREE.MeshStandardMaterial({
      color: '#77746D',
      roughness: 0.88,
      metalness: 0.05,
    });
    const chartreuseAccent = new THREE.MeshStandardMaterial({
      color: '#C6E56B',
      emissive: '#C6E56B',
      emissiveIntensity: 0.28,
      roughness: 0.28,
      metalness: 0.2,
    });
    return {
      matteCarbon,
      warmIvory,
      satinGraphite,
      brushedAluminum,
      concreteSlate,
      chartreuseAccent,
    };
  }, []);

  React.useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      if (reducedMotion) {
        rootRef.current.rotation.y = -0.18 + scrollProgress * 0.25;
        rootRef.current.rotation.x = 0.06;
      } else {
        const targetRotY =
          -0.18 +
          Math.sin(t * 0.28) * 0.14 +
          state.pointer.x * 0.26 +
          scrollProgress * 0.35;
        const targetRotX =
          0.07 +
          Math.cos(t * 0.24) * 0.05 -
          state.pointer.y * 0.16 -
          scrollProgress * 0.08;

        rootRef.current.rotation.y = THREE.MathUtils.damp(
          rootRef.current.rotation.y,
          targetRotY,
          3.2,
          dt
        );
        rootRef.current.rotation.x = THREE.MathUtils.damp(
          rootRef.current.rotation.x,
          targetRotX,
          3.2,
          dt
        );
      }
    }

    if (!reducedMotion) {
      if (topWordRef.current) {
        topWordRef.current.position.z = THREE.MathUtils.damp(
          topWordRef.current.position.z,
          0.32 + Math.sin(t * 0.55) * 0.05 + state.pointer.x * 0.08,
          3.5,
          dt
        );
      }
      if (bottomWordRef.current) {
        bottomWordRef.current.position.z = THREE.MathUtils.damp(
          bottomWordRef.current.position.z,
          0.46 - Math.sin(t * 0.55) * 0.05 - state.pointer.x * 0.06,
          3.5,
          dt
        );
      }
      if (ringRef.current) {
        ringRef.current.rotation.z = 0.32 + Math.sin(t * 0.2) * 0.08;
      }
      if (chartreuseMarkerRef.current) {
        chartreuseMarkerRef.current.position.y =
          -0.84 + Math.sin(t * 0.7) * 0.03;
      }
    }
  });

  const scaleFactor = compact ? 0.78 : 0.94;

  return (
    <group ref={rootRef} scale={[scaleFactor, scaleFactor, scaleFactor]}>
      {/* Central Architectural Exhibition Plinth Slab (Matte Carbon) */}
      <mesh
        ref={plinthRef}
        position={[0, 0, -0.35]}
        castShadow
        receiveShadow
        material={materials.matteCarbon}
      >
        <boxGeometry args={[3.15, 2.05, 0.22]} />
      </mesh>

      {/* Stepped Warm Concrete Backing Plane */}
      <mesh
        position={[-0.36, 0.22, -0.14]}
        castShadow
        receiveShadow
        material={materials.concreteSlate}
      >
        <boxGeometry args={[2.1, 1.38, 0.12]} />
      </mesh>

      {/* Warm Ivory Monolithic Vertical Fin */}
      <mesh
        position={[1.18, -0.1, 0.05]}
        castShadow
        receiveShadow
        material={materials.warmIvory}
      >
        <boxGeometry args={[0.28, 2.25, 0.58]} />
      </mesh>

      {/* Layered Extruded 3D Typography: "MONO" (Warm Ivory front plane) */}
      <group ref={topWordRef} position={[-0.18, 0.36, 0.32]}>
        <Center>
          <Text3D
            font={helvetikerFont}
            size={0.44}
            height={0.22}
            curveSegments={10}
            bevelEnabled
            bevelThickness={0.018}
            bevelSize={0.012}
            bevelSegments={3}
            letterSpacing={0.04}
            castShadow
            receiveShadow
            material={materials.warmIvory}
          >
            MONO
          </Text3D>
        </Center>
      </group>

      {/* Layered Extruded 3D Typography: "GRAPH" (Satin Graphite interlocking plane) */}
      <group ref={bottomWordRef} position={[0.12, -0.32, 0.46]}>
        <Center>
          <Text3D
            font={droidSerifFont}
            size={0.39}
            height={0.26}
            curveSegments={10}
            bevelEnabled
            bevelThickness={0.02}
            bevelSize={0.012}
            bevelSegments={3}
            letterSpacing={0.05}
            castShadow
            receiveShadow
            material={materials.satinGraphite}
          >
            GRAPH
          </Text3D>
        </Center>
      </group>

      {/* Secondary Quiet Micro Extruded Index "03" */}
      <group position={[-1.12, 0.72, 0.12]}>
        <Center>
          <Text3D
            font={helvetikerFont}
            size={0.14}
            height={0.06}
            curveSegments={8}
            bevelEnabled
            bevelThickness={0.006}
            bevelSize={0.004}
            bevelSegments={2}
            material={materials.brushedAluminum}
          >
            03
          </Text3D>
        </Center>
      </group>

      {/* Brushed Aluminum Exhibition Frame Arc */}
      <mesh
        ref={ringRef}
        position={[0.05, 0.02, -0.02]}
        rotation={[0.25, -0.35, 0.32]}
        castShadow
        material={materials.brushedAluminum}
      >
        <torusGeometry args={[1.55, 0.022, 16, 84]} />
      </mesh>

      {/* Single Electric Chartreuse Registration Bar (Restrained Accent) */}
      <mesh
        ref={chartreuseMarkerRef}
        position={[-0.78, -0.84, 0.54]}
        material={materials.chartreuseAccent}
      >
        <boxGeometry args={[0.72, 0.036, 0.06]} />
      </mesh>
    </group>
  );
};
