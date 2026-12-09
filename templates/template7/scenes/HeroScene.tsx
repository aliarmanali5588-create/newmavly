import React from 'react';
import {
  ContactShadows,
  Environment,
  Lightformer,
  PresentationControls,
} from '@react-three/drei';
import { ResortDiorama } from './ResortDiorama';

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
  const diorama = <ResortDiorama compact={compact} isVisible={isVisible} />;

  return (
    <>
      {/* Studio Architectural Daylight Rig */}
      <hemisphereLight args={['#F2F5F0', '#968B7C', 0.72]} />
      <directionalLight
        position={[4.5, 6.8, 4.2]}
        intensity={1.65}
        color="#FFF6E5"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-3.8}
        shadow-camera-right={3.8}
        shadow-camera-top={3.8}
        shadow-camera-bottom={-3.8}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-4, 3, -3.5]} intensity={0.48} color="#DCE6DC" />

      {interactive ? (
        <PresentationControls
          global
          snap
          rotation={[0.14, 0.1, 0]}
          polar={[-Math.PI / 11, Math.PI / 8]}
          azimuth={[-Math.PI / 2, Math.PI / 2]}
        >
          {diorama}
        </PresentationControls>
      ) : (
        diorama
      )}

      <ContactShadows
        position={[0, -0.52, 0]}
        opacity={0.28}
        scale={7.2}
        blur={2.4}
        color="#292C28"
      />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={1.7}
          position={[0, 5, 3]}
          scale={[6, 3, 1]}
          color="#F8F6F0"
        />
        <Lightformer
          form="rect"
          intensity={1.15}
          position={[-5, 2.5, 0]}
          scale={[4, 4, 1]}
          color="#DCE5DA"
        />
      </Environment>
    </>
  );
};

export default HeroScene;
