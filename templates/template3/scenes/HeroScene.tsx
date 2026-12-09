import React from 'react';
import {
  ContactShadows,
  Environment,
  Lightformer,
  PresentationControls,
} from '@react-three/drei';
import { TypographySculpture } from './TypographySculpture';

interface HeroSceneProps {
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
  const sculpture = (
    <TypographySculpture
      compact={compact}
      reducedMotion={reducedMotion}
      scrollProgress={scrollProgress}
    />
  );

  return (
    <>
      <color attach="background" args={['#E7E3DA']} />
      <fog attach="fog" args={['#E7E3DA', 6.5, 13]} />

      {/* Exhibition Studio 3-Point Lighting Rig */}
      <ambientLight intensity={0.48} color="#F4F1EA" />
      <directionalLight
        position={[4.5, 6.2, 5.2]}
        intensity={1.75}
        color="#FFFDF8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <directionalLight
        position={[-4.5, 2.0, -3.5]}
        intensity={0.85}
        color="#E7E3DA"
      />
      <pointLight position={[2.2, -1.8, 3.4]} intensity={0.42} color="#C6E56B" />

      {interactive ? (
        <PresentationControls
          global
          snap
          rotation={[0.04, -0.1, 0]}
          polar={[-Math.PI / 6, Math.PI / 6]}
          azimuth={[-Math.PI / 4, Math.PI / 4]}
        >
          {sculpture}
        </PresentationControls>
      ) : (
        sculpture
      )}

      <ContactShadows
        position={[0, -1.45, 0]}
        opacity={0.28}
        scale={6.2}
        blur={2.4}
        color="#111111"
      />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.8}
          position={[0, 5, 3]}
          scale={[6, 3, 1]}
          color="#FBFAF7"
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          position={[-5, 1, 2]}
          scale={[4, 4, 1]}
          color="#E7E3DA"
        />
        <Lightformer
          form="rect"
          intensity={0.75}
          position={[4, -2, -3]}
          scale={[3, 2, 1]}
          color="#C6E56B"
        />
      </Environment>
    </>
  );
};

export default HeroScene;
