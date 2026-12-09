import React from 'react';
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  PresentationControls,
} from '@react-three/drei';
import { NorthstarSculpture } from './NorthstarSculpture';

export interface HeroSceneProps {
  interactive?: boolean;
  compact?: boolean;
  reducedMotion?: boolean;
  scrollProgress?: number;
}

export const HeroScene: React.FC<HeroSceneProps> = ({
  interactive = true,
  compact = false,
  reducedMotion = false,
  scrollProgress = 0,
}) => {
  const artwork = (
    <Float
      speed={reducedMotion ? 0 : 1.15}
      rotationIntensity={reducedMotion ? 0 : 0.08}
      floatIntensity={reducedMotion ? 0 : 0.14}
    >
      <NorthstarSculpture
        compact={compact}
        reducedMotion={reducedMotion}
        scrollProgress={scrollProgress}
      />
    </Float>
  );

  return (
    <>
      <ambientLight intensity={0.5} color="#E6E3DC" />
      <directionalLight
        position={[5.2, 6.8, 4.5]}
        intensity={1.9}
        color="#FFF9F2"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        position={[-4.5, 2.2, -3.5]}
        intensity={0.95}
        color="#C2CAD4"
      />
      <pointLight
        position={[-2.2, -1.8, 3.2]}
        intensity={0.85}
        color="#FF613F"
      />

      {interactive ? (
        <PresentationControls
          global
          snap
          rotation={[0.08, -0.18, 0]}
          polar={[-Math.PI / 7, Math.PI / 6]}
          azimuth={[-Math.PI / 2, Math.PI / 2]}
        >
          {artwork}
        </PresentationControls>
      ) : (
        artwork
      )}

      <ContactShadows
        position={[0, -1.36, 0]}
        opacity={0.45}
        scale={6.4}
        blur={2.4}
        color="#050607"
      />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.1}
          position={[0, 4.5, 3]}
          scale={[6, 2.6, 1]}
          color="#F3F1EB"
        />
        <Lightformer
          form="circle"
          intensity={1.5}
          position={[-4.2, 1.2, 2]}
          scale={[3, 3, 1]}
          color="#D5DBE3"
        />
        <Lightformer
          form="rect"
          intensity={1.35}
          position={[4, -1.5, -2]}
          scale={[3, 2, 1]}
          color="#FF613F"
        />
      </Environment>
    </>
  );
};

export default HeroScene;
