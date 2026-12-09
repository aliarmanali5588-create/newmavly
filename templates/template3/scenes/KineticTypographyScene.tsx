import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Center, Environment, Lightformer, Text3D, type FontData } from '@react-three/drei';
import * as THREE from 'three';
import helvetikerBoldRaw from '../assets/fonts/helvetiker_bold.typeface.json';

const helvetikerFont = helvetikerBoldRaw as unknown as FontData;

export type KineticStudyMode = 'equilibrium' | 'perspective' | 'elevation';

interface KineticTypographySceneProps {
  studyMode?: KineticStudyMode;
  scrollProgress?: number;
  reducedMotion?: boolean;
}

export const KineticTypographyScene: React.FC<KineticTypographySceneProps> = ({
  studyMode = 'equilibrium',
  scrollProgress = 0,
  reducedMotion = false,
}) => {
  const stageRef = useRef<THREE.Group>(null);
  const glyphARef = useRef<THREE.Group>(null);
  const glyphBRef = useRef<THREE.Group>(null);
  const glyphCRef = useRef<THREE.Group>(null);

  const materials = useMemo(() => {
    const ivory = new THREE.MeshStandardMaterial({
      color: '#F4F1EA',
      roughness: 0.48,
      metalness: 0.1,
    });
    const charcoal = new THREE.MeshPhysicalMaterial({
      color: '#20201F',
      roughness: 0.32,
      metalness: 0.55,
      clearcoat: 0.5,
    });
    const chartreuse = new THREE.MeshStandardMaterial({
      color: '#C6E56B',
      emissive: '#C6E56B',
      emissiveIntensity: 0.3,
      roughness: 0.25,
    });
    const concrete = new THREE.MeshStandardMaterial({
      color: '#77746D',
      roughness: 0.8,
      metalness: 0.08,
    });
    return { ivory, charcoal, chartreuse, concrete };
  }, []);

  React.useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    const targetStageY =
      studyMode === 'perspective'
        ? 0.48
        : studyMode === 'elevation'
          ? -0.42
          : 0.08;
    const targetStageX =
      studyMode === 'perspective'
        ? 0.22
        : studyMode === 'elevation'
          ? -0.14
          : 0.04;

    if (stageRef.current) {
      if (reducedMotion) {
        stageRef.current.rotation.y = targetStageY + scrollProgress * 0.25;
        stageRef.current.rotation.x = targetStageX;
      } else {
        stageRef.current.rotation.y = THREE.MathUtils.damp(
          stageRef.current.rotation.y,
          targetStageY + state.pointer.x * 0.28 + scrollProgress * 0.35,
          3.4,
          dt
        );
        stageRef.current.rotation.x = THREE.MathUtils.damp(
          stageRef.current.rotation.x,
          targetStageX - state.pointer.y * 0.18,
          3.4,
          dt
        );
      }
    }

    if (!reducedMotion) {
      if (glyphARef.current) {
        glyphARef.current.position.y = Math.sin(t * 0.5) * 0.08;
      }
      if (glyphBRef.current) {
        glyphBRef.current.position.y = Math.cos(t * 0.45) * 0.08;
      }
      if (glyphCRef.current) {
        glyphCRef.current.position.z =
          (studyMode === 'elevation' ? 0.55 : 0.15) + Math.sin(t * 0.4) * 0.05;
      }
    }
  });

  return (
    <>
      <color attach="background" args={['#111111']} />
      <fog attach="fog" args={['#111111', 5.5, 11.5]} />

      <ambientLight intensity={0.38} />
      <directionalLight position={[4, 5, 4]} intensity={1.7} color="#F4F1EA" />
      <pointLight position={[-3, -2, 3]} intensity={0.85} color="#C6E56B" />
      <directionalLight position={[0, -4, -3]} intensity={0.6} color="#E7E3DA" />

      <group ref={stageRef}>
        {/* Horizontal Dark Exhibition Datum Plane */}
        <mesh position={[0, -0.95, 0]} material={materials.charcoal}>
          <boxGeometry args={[3.4, 0.06, 1.8]} />
        </mesh>

        {/* Monolith Glyph M */}
        <group ref={glyphARef} position={[-0.96, 0, -0.18]}>
          <Center>
            <Text3D
              font={helvetikerFont}
              size={0.72}
              height={0.32}
              bevelEnabled
              bevelThickness={0.02}
              bevelSize={0.012}
              bevelSegments={3}
              material={materials.ivory}
            >
              M
            </Text3D>
          </Center>
        </group>

        {/* Intersecting Monolith Glyph G */}
        <group ref={glyphBRef} position={[0, 0.05, 0.22]}>
          <Center>
            <Text3D
              font={helvetikerFont}
              size={0.76}
              height={0.28}
              bevelEnabled
              bevelThickness={0.02}
              bevelSize={0.012}
              bevelSegments={3}
              material={materials.concrete}
            >
              &amp;
            </Text3D>
          </Center>
        </group>

        {/* Foreground Dimensional Plane + Glyph F */}
        <group ref={glyphCRef} position={[0.96, -0.02, 0.15]}>
          <Center>
            <Text3D
              font={helvetikerFont}
              size={0.72}
              height={0.32}
              bevelEnabled
              bevelThickness={0.02}
              bevelSize={0.012}
              bevelSegments={3}
              material={materials.ivory}
            >
              F
            </Text3D>
          </Center>
        </group>

        {/* Razor-Thin Electric Chartreuse Datum Line */}
        <mesh position={[0, -0.68, 0.45]} material={materials.chartreuse}>
          <boxGeometry args={[2.75, 0.025, 0.035]} />
        </mesh>
      </group>

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.5}
          position={[0, 4, 4]}
          scale={[5, 3, 1]}
          color="#F4F1EA"
        />
        <Lightformer
          form="rect"
          intensity={0.7}
          position={[-4, 1, 2]}
          scale={[3, 3, 1]}
          color="#C6E56B"
        />
      </Environment>
    </>
  );
};

export default KineticTypographyScene;
