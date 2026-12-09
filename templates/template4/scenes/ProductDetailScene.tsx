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

export type ProductVesselType =
  | 'serum'
  | 'moisturizer'
  | 'cleanser'
  | 'oil'
  | 'cream'
  | 'essence'
  | 'set';

export interface ProductDetailSceneProps {
  vesselType?: ProductVesselType;
  compact?: boolean;
}

const ProductVesselModel: React.FC<{ vesselType: ProductVesselType }> = ({ vesselType }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      t * 0.22,
      dt * 3
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.08, 0]}>
      {/* Sculpted limestone plinth */}
      <mesh position={[0, -1.06, 0]} receiveShadow>
        <cylinderGeometry args={[1.38, 1.46, 0.16, 48]} />
        <meshStandardMaterial color="#E5DED3" roughness={0.86} />
      </mesh>

      {vesselType === 'serum' && (
        <Float speed={1} rotationIntensity={0.04} floatIntensity={0.06}>
          <SerumBottle3D
            position={[0, 0.05, 0]}
            liquidColor="#CEB389"
            glassTint="#F6EFE5"
            collarColor="#C8B69B"
            scale={1.08}
          />
        </Float>
      )}

      {vesselType === 'oil' && (
        <Float speed={1} rotationIntensity={0.04} floatIntensity={0.06}>
          <SerumBottle3D
            position={[0, 0.05, 0]}
            liquidColor="#6F4F32"
            glassTint="#B4814E"
            collarColor="#8D7556"
            scale={1.08}
          />
        </Float>
      )}

      {vesselType === 'moisturizer' && (
        <Float speed={0.9} rotationIntensity={0.03} floatIntensity={0.05}>
          <CreamJar3D
            position={[0, -0.45, 0]}
            jarColor="#FBF8F3"
            lidColor="#C8B69B"
            scale={1.25}
          />
        </Float>
      )}

      {vesselType === 'cream' && (
        <Float speed={0.9} rotationIntensity={0.03} floatIntensity={0.05}>
          <CreamJar3D
            position={[0, -0.45, 0]}
            jarColor="#DDE2D6"
            lidColor="#9E8C76"
            scale={1.25}
          />
        </Float>
      )}

      {vesselType === 'cleanser' && (
        <Float speed={0.9} rotationIntensity={0.03} floatIntensity={0.05}>
          <group position={[0, 0.02, 0]} scale={1.04}>
            {/* Frosted pump flacon */}
            <mesh position={[0, -0.15, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.56, 0.56, 1.55, 48]} />
              <meshPhysicalMaterial
                color="#797268"
                roughness={0.32}
                clearcoat={0.5}
                transparent
                opacity={0.86}
              />
            </mesh>
            <mesh position={[0, -0.14, 0]}>
              <cylinderGeometry args={[0.566, 0.566, 0.85, 48, 1, true]} />
              <meshStandardMaterial color="#FBF9F5" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.72, 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.24, 0.22, 32]} />
              <meshStandardMaterial color="#30251F" roughness={0.42} />
            </mesh>
            <mesh position={[0, 0.94, 0]} castShadow>
              <cylinderGeometry args={[0.14, 0.15, 0.24, 32]} />
              <meshStandardMaterial color="#30251F" roughness={0.42} />
            </mesh>
            <mesh position={[0.18, 0.99, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.045, 0.055, 0.34, 18]} />
              <meshStandardMaterial color="#30251F" roughness={0.42} />
            </mesh>
          </group>
        </Float>
      )}

      {vesselType === 'essence' && (
        <Float speed={0.9} rotationIntensity={0.03} floatIntensity={0.05}>
          <group position={[0, 0.02, 0]} scale={1.04}>
            <mesh position={[0, -0.12, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.54, 0.54, 1.56, 48]} />
              <meshPhysicalMaterial
                color="#D6DDD0"
                roughness={0.18}
                clearcoat={0.9}
                transparent
                opacity={0.82}
              />
            </mesh>
            <mesh position={[0, -0.15, 0]}>
              <cylinderGeometry args={[0.546, 0.546, 0.82, 48, 1, true]} />
              <meshStandardMaterial color="#FBF9F5" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.76, 0]} castShadow>
              <cylinderGeometry args={[0.25, 0.25, 0.2, 32]} />
              <meshStandardMaterial color="#C8B69B" roughness={0.28} metalness={0.82} />
            </mesh>
            <mesh position={[0, 1.01, 0]} castShadow>
              <cylinderGeometry args={[0.28, 0.28, 0.32, 36]} />
              <meshStandardMaterial color="#B9AA98" roughness={0.48} />
            </mesh>
          </group>
        </Float>
      )}

      {vesselType === 'set' && (
        <Float speed={0.9} rotationIntensity={0.03} floatIntensity={0.05}>
          <group>
            <SerumBottle3D position={[-0.48, 0.05, 0.1]} liquidColor="#CEB389" scale={0.88} />
            <CreamJar3D position={[0.48, -0.58, 0.28]} jarColor="#FBF8F3" lidColor="#C8B69B" scale={0.78} />
            <mesh position={[0.08, -0.15, -0.48]} rotation={[0, -0.18, 0]} castShadow>
              <boxGeometry args={[0.75, 1.35, 0.7]} />
              <meshStandardMaterial color="#EFE8DD" roughness={0.88} />
            </mesh>
          </group>
        </Float>
      )}
    </group>
  );
};

export const ProductDetailScene: React.FC<ProductDetailSceneProps> = ({
  vesselType = 'serum',
  compact = false,
}) => {
  return (
    <>
      <ambientLight intensity={0.82} color="#FBF7F1" />
      <directionalLight position={[4, 6, 4.5]} intensity={1.5} color="#FFF8EF" castShadow />
      <directionalLight position={[-4, 2, -2]} intensity={0.55} color="#E6DAC9" />

      <PresentationControls
        global
        snap
        rotation={[0.06, 0.12, 0]}
        polar={[-Math.PI / 8, Math.PI / 8]}
        azimuth={[-Math.PI, Math.PI]}
      >
        <group scale={compact ? 0.88 : 1}>
          <ProductVesselModel vesselType={vesselType} />
        </group>
      </PresentationControls>

      <ContactShadows
        position={[0, -1.22, 0]}
        opacity={0.22}
        scale={5.2}
        blur={2.4}
        color="#30251F"
      />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.9}
          position={[0, 4, 3]}
          scale={[5, 3, 1]}
          color="#FFFBF5"
        />
        <Lightformer
          form="circle"
          intensity={1.15}
          position={[-3.5, 1.5, 2]}
          scale={[3, 3, 1]}
          color="#EAE0D2"
        />
      </Environment>
    </>
  );
};

export default ProductDetailScene;
