import React from 'react';
import { ContactShadows, PresentationControls } from '@react-three/drei';
import { ArchitectureModel } from './ArchitectureModel';
import { EnvironmentScene } from './EnvironmentScene';

interface HeroSceneProps {
  interactive?: boolean;
  compact?: boolean;
  reducedMotion?: boolean;
}

export const HeroScene: React.FC<HeroSceneProps> = ({
  interactive = true,
  compact = false,
  reducedMotion = false,
}) => {
  const model = <ArchitectureModel compact={compact} reducedMotion={reducedMotion} />;

  return (
    <>
      <EnvironmentScene compact={compact} />

      {interactive ? (
        <PresentationControls
          global={false}
          snap
          rotation={[0.08, 0.12, 0]}
          polar={[-Math.PI / 8, Math.PI / 5]}
          azimuth={[-Math.PI / 3, Math.PI / 3]}
        >
          {model}
        </PresentationControls>
      ) : (
        model
      )}

      <ContactShadows
        position={[0, -0.86, 0]}
        opacity={0.34}
        scale={8.2}
        blur={2.4}
        far={3.5}
        color="#20231F"
      />
    </>
  );
};

export default HeroScene;
