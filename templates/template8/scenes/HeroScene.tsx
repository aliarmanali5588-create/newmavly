import React from 'react';
import {
  ContactShadows,
  Environment,
  Lightformer,
  PresentationControls,
} from '@react-three/drei';
import { MeridianSculpture } from './MeridianSculpture';

export interface HeroSceneProps {
  interactive?: boolean;
  compact?: boolean;
  isVisible?: boolean;
}

export const HeroScene: React.FC<HeroSceneProps> = ({
  interactive = true,
  compact = false,
  isVisible = true,
}) => {
  const sculpture = <MeridianSculpture compact={compact} isVisible={isVisible} />;

  return (
    <>
      <hemisphereLight args={['#F7F9FC', '#7A8694', 0.78]} />
      <directionalLight
        position={[4.8, 7.2, 4.4]}
        intensity={1.6}
        color="#FFFFFF"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-3.6}
        shadow-camera-right={3.6}
        shadow-camera-top={3.6}
        shadow-camera-bottom={-3.6}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-4, 3, -3]} intensity={0.55} color="#D8E3F8" />

      {interactive ? (
        <PresentationControls
          global
          snap
          rotation={[0.14, 0.1, 0]}
          polar={[-Math.PI / 10, Math.PI / 9]}
          azimuth={[-Math.PI / 2, Math.PI / 2]}
        >
          {sculpture}
        </PresentationControls>
      ) : (
        sculpture
      )}

      <ContactShadows
        position={[0, -1.06, 0]}
        opacity={0.28}
        scale={6.8}
        blur={2.3}
        color="#101E29"
      />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.85}
          position={[0, 5, 3]}
          scale={[6, 3, 1]}
          color="#FFFFFF"
        />
        <Lightformer
          form="rect"
          intensity={1.25}
          position={[-5, 2.5, 0]}
          scale={[4, 4, 1]}
          color="#E8EEF9"
        />
      </Environment>
    </>
  );
};

export default HeroScene;
