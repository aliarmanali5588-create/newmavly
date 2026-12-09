import React from 'react';
import { Environment, Lightformer } from '@react-three/drei';

interface EnvironmentSceneProps {
  compact?: boolean;
}

export const EnvironmentScene: React.FC<EnvironmentSceneProps> = ({ compact = false }) => {
  return (
    <>
      <color attach="background" args={['#F6F4EF']} />
      <fog attach="fog" args={['#F6F4EF', 8, 18]} />

      {/* Warm Nordic Morning Sun Key Light */}
      <directionalLight
        position={[5.5, 8.2, 4.4]}
        intensity={1.75}
        color="#FFF4E3"
        castShadow={!compact}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />

      {/* Cool Sky / Warm Limestone Ground Hemisphere Fill */}
      <hemisphereLight args={['#EDF2F4', '#C1B8A9', 0.65]} />

      {/* Gentle Backlight Rim */}
      <directionalLight position={[-4.5, 3.6, -4.5]} intensity={0.48} color="#DFE7E2" />

      {/* Procedural Studio Lightformers (Zero external HDRI CDN dependency) */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.1}
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 4, 1]}
          color="#FFF8EE"
        />
        <Lightformer
          form="rect"
          intensity={1.15}
          position={[-5, 2.5, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[5, 4, 1]}
          color="#E5ECE9"
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          position={[5, 1.5, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[5, 3, 1]}
          color="#F3ECE1"
        />
      </Environment>
    </>
  );
};
