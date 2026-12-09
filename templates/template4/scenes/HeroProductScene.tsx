import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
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

export interface HeroProductSceneProps {
  interactive?: boolean;
  compact?: boolean;
  reducedMotion?: boolean;
}

const ProductPackagingComposition: React.FC<{
  compact?: boolean;
  reducedMotion?: boolean;
}> = ({ compact = false, reducedMotion = false }) => {
  const stageRef = useRef<THREE.Group>(null);
  const dropletRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (stageRef.current) {
      const targetRotY = reducedMotion ? 0.18 : Math.sin(t * 0.28) * 0.14 + pointer.x * 0.14;
      const targetRotX = reducedMotion ? 0.04 : pointer.y * 0.06 + 0.04;
      stageRef.current.rotation.y = THREE.MathUtils.lerp(
        stageRef.current.rotation.y,
        targetRotY,
        dt * 2.4
      );
      stageRef.current.rotation.x = THREE.MathUtils.lerp(
        stageRef.current.rotation.x,
        targetRotX,
        dt * 2.4
      );
    }

    if (dropletRef.current && !reducedMotion) {
      dropletRef.current.position.y = 0.72 + Math.sin(t * 1.1) * 0.05;
    }
  });

  return (
    <group
      ref={stageRef}
      position={[0, compact ? -0.18 : -0.12, 0]}
      scale={compact ? 0.84 : 0.96}
    >
      {/* Architectural travertine stone plinth & stepped terrace */}
      <mesh position={[0.1, -1.18, -0.08]} receiveShadow>
        <boxGeometry args={[3.75, 0.24, 2.25]} />
        <meshStandardMaterial color="#E5DED3" roughness={0.88} metalness={0.02} />
      </mesh>
      <mesh position={[-0.65, -0.98, 0.06]} receiveShadow castShadow>
        <boxGeometry args={[1.65, 0.18, 1.48]} />
        <meshStandardMaterial color="#DFD6C7" roughness={0.85} metalness={0.02} />
      </mesh>
      <mesh position={[0.92, -1.03, 0.34]} receiveShadow castShadow>
        <cylinderGeometry args={[0.78, 0.8, 0.1, 48]} />
        <meshStandardMaterial color="#ECE4D8" roughness={0.82} metalness={0.02} />
      </mesh>

      {/* Primary Hero Vessel: Élan Renewal Serum */}
      <Float
        speed={reducedMotion ? 0 : 1.1}
        rotationIntensity={reducedMotion ? 0 : 0.04}
        floatIntensity={reducedMotion ? 0 : 0.08}
      >
        <SerumBottle3D
          position={[-0.58, 0.07, 0.12]}
          rotation={[0, 0.22, 0]}
          liquidColor="#CEB389"
          glassTint="#F6EFE5"
          collarColor="#C8B69B"
          scale={1.03}
        />
      </Float>

      {/* Secondary Sculpted Porcelain Jar: Daily Veil Moisturizer */}
      <CreamJar3D
        position={[0.88, -0.58, 0.38]}
        rotation={[0, -0.35, 0]}
        jarColor="#FBF8F3"
        lidColor="#C8B69B"
        scale={0.88}
      />

      {/* Minimalist Architectural Embossed Outer Packaging Box */}
      <group position={[0.25, -0.25, -0.68]} rotation={[0, -0.24, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.92, 1.62, 0.88]} />
          <meshStandardMaterial color="#EFE8DD" roughness={0.9} metalness={0.02} />
        </mesh>
        {/* Inner framed card relief */}
        <mesh position={[0, 0.05, 0.445]}>
          <planeGeometry args={[0.72, 1.24]} />
          <meshStandardMaterial color="#FBF9F5" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.38, 0.45]}>
          <planeGeometry args={[0.42, 0.015]} />
          <meshStandardMaterial color="#30251F" roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.36, 0.45]}>
          <planeGeometry args={[0.28, 0.01]} />
          <meshStandardMaterial color="#928575" roughness={0.6} />
        </mesh>
      </group>

      {/* Translucent Botanical Sage Dew Sphere */}
      <mesh ref={dropletRef} position={[-1.42, 0.72, 0.48]} castShadow>
        <sphereGeometry args={[0.17, 32, 32]} />
        <meshPhysicalMaterial
          color="#A7AE9A"
          roughness={0.08}
          metalness={0.04}
          clearcoat={1}
          transparent
          opacity={0.86}
        />
      </mesh>

      {/* Warm Brass Balancing Accent Ring */}
      <mesh position={[1.45, -0.84, -0.25]} rotation={[Math.PI / 2, 0.15, 0.2]} castShadow>
        <torusGeometry args={[0.22, 0.022, 20, 48]} />
        <meshStandardMaterial color="#C8B69B" roughness={0.28} metalness={0.82} />
      </mesh>
    </group>
  );
};

export const HeroProductScene: React.FC<HeroProductSceneProps> = ({
  interactive = true,
  compact = false,
  reducedMotion = false,
}) => {
  const composition = (
    <ProductPackagingComposition compact={compact} reducedMotion={reducedMotion} />
  );

  return (
    <>
      <ambientLight intensity={0.78} color="#FBF7F1" />
      <directionalLight
        position={[4.5, 6.5, 5]}
        intensity={1.55}
        color="#FFF7EC"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4.5, 2.5, -3]} intensity={0.62} color="#E6DCD0" />
      <pointLight position={[1.5, 1.5, 3.2]} intensity={0.45} color="#FFF9F2" />

      {interactive ? (
        <PresentationControls
          global
          snap
          rotation={[0.04, -0.08, 0]}
          polar={[-Math.PI / 10, Math.PI / 9]}
          azimuth={[-Math.PI / 4, Math.PI / 4]}
        >
          {composition}
        </PresentationControls>
      ) : (
        composition
      )}

      <ContactShadows
        position={[0, -1.32, 0]}
        opacity={0.24}
        scale={7.2}
        blur={2.5}
        far={3.5}
        color="#30251F"
      />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.9}
          position={[0, 4.2, 3.5]}
          scale={[6, 3.5, 1]}
          color="#FFFBF5"
        />
        <Lightformer
          form="circle"
          intensity={1.25}
          position={[-4, 1.8, 2.5]}
          scale={[3.2, 3.2, 1]}
          color="#EFE4D6"
        />
        <Lightformer
          form="rect"
          intensity={0.95}
          position={[4.2, 0.8, -1.5]}
          scale={[3, 4, 1]}
          color="#D8C9B5"
        />
      </Environment>
    </>
  );
};

export default HeroProductScene;
