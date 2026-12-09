import React from 'react';
import {
  ContactShadows,
  Environment,
  Lightformer,
  PresentationControls,
} from '@react-three/drei';
import { DiningTableComposition } from './DiningTableComposition';

export interface HeroSceneProps {
  interactive?: boolean;
  compact?: boolean;
  reducedMotion?: boolean;
}

export const HeroScene: React.FC<HeroSceneProps> = ({
  interactive = true,
  compact = false,
  reducedMotion = false,
}) => {
  const arrangement = (
    <DiningTableComposition
      compact={compact}
      reducedMotion={reducedMotion}
    />
  );

  return (
    <>
      <ambientLight intensity={0.65} color="#FFFCF5" />
      <directionalLight
        position={[4.5, 6.8, 4.2]}
        intensity={1.55}
        color="#FFF5E6"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        position={[-4.5, 3, -3]}
        intensity={0.55}
        color="#DCE2D7"
      />
      <pointLight position={[1.2, 2.2, 2.8]} intensity={0.42} color="#FFF8EC" />

      {interactive ? (
        <PresentationControls
          global
          snap
          rotation={[0.24, 0.12, 0]}
          polar={[-Math.PI / 10, Math.PI / 7]}
          azimuth={[-Math.PI / 3, Math.PI / 3]}
        >
          {arrangement}
        </PresentationControls>
      ) : (
        arrangement
      )}

      <ContactShadows
        position={[0, -0.45, 0]}
        opacity={0.26}
        scale={6.4}
        blur={2.4}
        color="#252622"
      />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.85}
          position={[0, 4.5, 3]}
          scale={[5.5, 3, 1]}
          color="#FFFCF5"
        />
        <Lightformer
          form="circle"
          intensity={1.15}
          position={[-4, 2, 2]}
          scale={[3, 3, 1]}
          color="#EAE1D2"
        />
      </Environment>
    </>
  );
};

export default HeroScene;
