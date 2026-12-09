import React, { Component, Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { SceneFallback } from './SceneFallback';

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

interface CanvasErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface CanvasErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  CanvasErrorBoundaryProps,
  CanvasErrorBoundaryState
> {
  state: CanvasErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export interface SceneCanvasProps {
  children: React.ReactNode;
  fallbackTitle?: string;
  fallbackTone?: 'dark' | 'light';
  className?: string;
  camera?: { position?: [number, number, number]; fov?: number };
  shadows?: boolean;
  compact?: boolean;
}

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  children,
  fallbackTitle,
  fallbackTone = 'dark',
  className = 'h-[400px] w-full',
  camera = { position: [0, 0, 5], fov: 45 },
  shadows = true,
  compact = false,
}) => {
  const [webglSupported, setWebglSupported] = useState(true);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setWebglSupported(detectWebGLSupport());
  }, []);

  if (!webglSupported) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <SceneFallback
          title={fallbackTitle}
          subtitle="WebGL is unavailable in this browser"
          tone={fallbackTone}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!isReady && (
        <div className="pointer-events-none absolute inset-0 z-10">
          <SceneFallback
            title={fallbackTitle}
            subtitle="Loading 3D scene..."
            tone={fallbackTone}
          />
        </div>
      )}
      <CanvasErrorBoundary
        fallback={
          <SceneFallback
            title={fallbackTitle}
            subtitle="3D preview fallback active"
            tone={fallbackTone}
          />
        }
      >
        <Suspense
          fallback={
            <SceneFallback
              title={fallbackTitle}
              subtitle="Initializing 3D canvas..."
              tone={fallbackTone}
            />
          }
        >
          <Canvas
            shadows={shadows}
            camera={camera}
            dpr={compact ? [1, 1.35] : [1, 1.75]}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
            }}
            onCreated={({ gl }) => {
              setIsReady(true);
              gl.domElement.addEventListener('webglcontextlost', (e) => {
                e.preventDefault();
              });
            }}
          >
            <Suspense fallback={null}>{children}</Suspense>
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
};
