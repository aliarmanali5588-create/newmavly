import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  PresentationControls,
} from '@react-three/drei';
import * as THREE from 'three';

interface HeroSceneProps {
  interactive?: boolean;
  compact?: boolean;
  reducedMotion?: boolean;
}

const CHART_BARS = [
  { height: 0.36, color: '#262A32', emissive: '#9A8CFF', intensity: 0.14 },
  { height: 0.54, color: '#76D9C7', emissive: '#76D9C7', intensity: 0.28 },
  { height: 0.44, color: '#9A8CFF', emissive: '#9A8CFF', intensity: 0.32 },
  { height: 0.68, color: '#76D9C7', emissive: '#76D9C7', intensity: 0.32 },
  { height: 0.78, color: '#9A8CFF', emissive: '#C4BAFF', intensity: 0.38 },
  { height: 0.88, color: '#C4BAFF', emissive: '#9A8CFF', intensity: 0.44 },
];

const WORKFLOW_NODES: Array<{ pos: [number, number, number]; color: string }> = [
  { pos: [-1.42, -0.58, 0.36], color: '#9A8CFF' },
  { pos: [-0.05, -0.78, 0.46], color: '#76D9C7' },
  { pos: [1.32, -0.52, 0.38], color: '#C4BAFF' },
];

export const HeroScene: React.FC<HeroSceneProps> = ({
  interactive = true,
  compact = false,
  reducedMotion = false,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const leftCardRef = useRef<THREE.Group>(null);
  const rightCardRef = useRef<THREE.Group>(null);
  const barsRef = useRef<Array<THREE.Mesh | null>>([]);
  const pulseDotRef = useRef<THREE.Mesh>(null);

  // Curved 3D workflow connection tubes
  const { conduitA, conduitB } = useMemo(() => {
    const curveA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.42, -0.58, 0.36),
      new THREE.Vector3(-0.74, -0.74, 0.44),
      new THREE.Vector3(-0.05, -0.78, 0.46),
    ]);
    const curveB = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.05, -0.78, 0.46),
      new THREE.Vector3(0.64, -0.7, 0.44),
      new THREE.Vector3(1.32, -0.52, 0.38),
    ]);
    return {
      conduitA: new THREE.TubeGeometry(curveA, 28, 0.014, 8, false),
      conduitB: new THREE.TubeGeometry(curveB, 28, 0.014, 8, false),
    };
  }, []);

  // Subtle etched grid canvas texture for main obsidian panel
  const screenGridTex = useMemo(() => {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#14161C';
    ctx.fillRect(0, 0, 512, 320);

    ctx.strokeStyle = 'rgba(255,255,255,0.045)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 320);
      ctx.stroke();
    }
    for (let y = 0; y <= 320; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Subtle top glow line
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, 'rgba(154,140,255,0.05)');
    grad.addColorStop(0.5, 'rgba(154,140,255,0.28)');
    grad.addColorStop(1, 'rgba(118,217,199,0.12)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 3);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      if (reducedMotion) {
        rootRef.current.rotation.y = -0.18;
        rootRef.current.rotation.x = 0.08;
        rootRef.current.position.y = 0;
      } else {
        const px = state.pointer.x * 0.14;
        const py = state.pointer.y * 0.07;
        const targetY = -0.18 + Math.sin(t * 0.35) * 0.07 + px;
        const targetX = 0.08 - py + Math.cos(t * 0.25) * 0.025;
        rootRef.current.rotation.y = THREE.MathUtils.damp(
          rootRef.current.rotation.y,
          targetY,
          3.4,
          dt
        );
        rootRef.current.rotation.x = THREE.MathUtils.damp(
          rootRef.current.rotation.x,
          targetX,
          3.4,
          dt
        );
        rootRef.current.position.y = Math.sin(t * 0.7) * 0.045;
      }
    }

    if (!reducedMotion) {
      if (leftCardRef.current) {
        leftCardRef.current.position.y = 0.66 + Math.sin(t * 0.9 + 0.5) * 0.04;
      }
      if (rightCardRef.current) {
        rightCardRef.current.position.y = -0.08 + Math.cos(t * 0.85) * 0.04;
      }
      barsRef.current.forEach((bar, i) => {
        if (!bar) return;
        const wave = 1 + Math.sin(t * 1.4 + i * 0.55) * 0.08;
        bar.scale.y = wave;
      });
      if (pulseDotRef.current) {
        const phase = (t * 0.32) % 1;
        pulseDotRef.current.position.x = -1.42 + phase * 2.74;
        pulseDotRef.current.position.y = -0.56 - Math.sin(phase * Math.PI) * 0.22;
      }
    }
  });

  const workspace = (
    <group ref={rootRef} scale={compact ? 0.82 : 1}>
      {/* 1. Back Structural Obsidian Frame Plate */}
      <mesh position={[0, 0.06, -0.16]} castShadow receiveShadow>
        <boxGeometry args={[3.35, 2.08, 0.06]} />
        <meshStandardMaterial color="#17191F" roughness={0.5} metalness={0.62} />
      </mesh>

      {/* Subtle Violet Accent Backlit Rim */}
      <mesh position={[0, 0.06, -0.19]}>
        <boxGeometry args={[3.4, 2.12, 0.02]} />
        <meshStandardMaterial
          color="#9A8CFF"
          emissive="#9A8CFF"
          emissiveIntensity={0.22}
          roughness={0.35}
          metalness={0.5}
        />
      </mesh>

      {/* 2. Main Dashboard Display Panel */}
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <boxGeometry args={[3.22, 1.96, 0.08]} />
        <meshStandardMaterial
          color="#17191F"
          map={screenGridTex}
          roughness={0.28}
          metalness={0.45}
        />
      </mesh>

      {/* Top Window Chrome & Header Bar */}
      <mesh position={[0, 0.9, 0.055]}>
        <boxGeometry args={[3.04, 0.16, 0.02]} />
        <meshStandardMaterial color="#20232A" roughness={0.42} metalness={0.35} />
      </mesh>
      {[-1.34, -1.24, -1.14].map((x, idx) => (
        <mesh key={`dot-${idx}`} position={[x, 0.9, 0.07]}>
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshStandardMaterial
            color={idx === 0 ? '#9A8CFF' : idx === 1 ? '#76D9C7' : '#A2A5AE'}
            emissive={idx === 0 ? '#9A8CFF' : '#76D9C7'}
            emissiveIntensity={0.35}
          />
        </mesh>
      ))}

      {/* Left Sidebar Panel Inside Workspace */}
      <mesh position={[-1.22, -0.04, 0.055]}>
        <boxGeometry args={[0.58, 1.56, 0.025]} />
        <meshStandardMaterial color="#1B1E25" roughness={0.45} metalness={0.3} />
      </mesh>
      {[0.46, 0.28, 0.1, -0.08, -0.26].map((y, idx) => (
        <mesh key={`nav-${idx}`} position={[-1.22, y, 0.075]}>
          <boxGeometry args={[0.42, 0.075, 0.015]} />
          <meshStandardMaterial
            color={idx === 1 ? '#9A8CFF' : '#262A32'}
            emissive={idx === 1 ? '#9A8CFF' : '#000000'}
            emissiveIntensity={idx === 1 ? 0.35 : 0}
            roughness={0.35}
          />
        </mesh>
      ))}

      {/* 3. Dimensional Timeline Tracks (Center-Top Workspace) */}
      <mesh position={[0.32, 0.45, 0.06]}>
        <boxGeometry args={[2.28, 0.56, 0.03]} />
        <meshStandardMaterial color="#20232A" roughness={0.4} metalness={0.3} />
      </mesh>
      {[
        { y: 0.58, x: -0.1, w: 1.05, color: '#9A8CFF' },
        { y: 0.44, x: 0.25, w: 1.24, color: '#76D9C7' },
        { y: 0.3, x: 0.55, w: 0.88, color: '#C4BAFF' },
      ].map((bar, idx) => (
        <mesh key={`timeline-${idx}`} position={[bar.x, bar.y, 0.095]}>
          <boxGeometry args={[bar.w, 0.072, 0.028]} />
          <meshStandardMaterial
            color={bar.color}
            emissive={bar.color}
            emissiveIntensity={0.28}
            roughness={0.22}
            metalness={0.4}
          />
        </mesh>
      ))}

      {/* 4. Layered Data Visualization Surface (Bottom-Center) */}
      <mesh position={[0.32, -0.32, 0.06]}>
        <boxGeometry args={[2.28, 0.78, 0.03]} />
        <meshStandardMaterial color="#1E2128" roughness={0.38} metalness={0.3} />
      </mesh>
      {CHART_BARS.map((spec, idx) => {
        const x = -0.42 + idx * 0.29;
        return (
          <mesh
            key={`chart-bar-${idx}`}
            ref={(el) => {
              barsRef.current[idx] = el;
            }}
            position={[x, -0.62 + spec.height * 0.35, 0.14]}
          >
            <boxGeometry args={[0.16, spec.height * 0.7, 0.09]} />
            <meshStandardMaterial
              color={spec.color}
              emissive={spec.emissive}
              emissiveIntensity={spec.intensity}
              roughness={0.24}
              metalness={0.45}
            />
          </mesh>
        );
      })}

      {/* 5. Suspended Floating Project Card (Top-Left Foreground Layer) */}
      <group ref={leftCardRef} position={[-1.28, 0.66, 0.34]} rotation={[0.04, 0.14, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.18, 0.68, 0.05]} />
          <meshPhysicalMaterial
            color="#262A32"
            roughness={0.18}
            metalness={0.35}
            clearcoat={0.85}
            clearcoatRoughness={0.12}
          />
        </mesh>
        <mesh position={[0, 0.2, 0.035]}>
          <boxGeometry args={[0.92, 0.065, 0.015]} />
          <meshStandardMaterial color="#C4BAFF" emissive="#9A8CFF" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[-0.14, 0.02, 0.035]}>
          <boxGeometry args={[0.64, 0.05, 0.012]} />
          <meshStandardMaterial color="#76D9C7" emissive="#76D9C7" emissiveIntensity={0.25} />
        </mesh>
        <mesh position={[-0.22, -0.14, 0.035]}>
          <boxGeometry args={[0.48, 0.045, 0.012]} />
          <meshStandardMaterial color="#A2A5AE" roughness={0.5} />
        </mesh>
      </group>

      {/* 6. Suspended Floating Assignment Card (Right Foreground Layer) */}
      <group ref={rightCardRef} position={[1.44, -0.08, 0.42]} rotation={[-0.03, -0.16, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.08, 0.78, 0.05]} />
          <meshPhysicalMaterial
            color="#20232A"
            roughness={0.16}
            metalness={0.38}
            clearcoat={0.9}
            clearcoatRoughness={0.1}
          />
        </mesh>
        {[0.2, 0.02, -0.16].map((y, idx) => (
          <group key={`row-${idx}`} position={[0, y, 0.034]}>
            <mesh position={[-0.32, 0, 0]}>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshStandardMaterial
                color={idx === 1 ? '#76D9C7' : '#9A8CFF'}
                emissive={idx === 1 ? '#76D9C7' : '#9A8CFF'}
                emissiveIntensity={0.35}
              />
            </mesh>
            <mesh position={[0.08, 0, 0]}>
              <boxGeometry args={[0.56, 0.045, 0.012]} />
              <meshStandardMaterial color="#F5F5F3" roughness={0.45} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 7. 3D Workflow Nodes & Connection Conduits */}
      <mesh geometry={conduitA}>
        <meshStandardMaterial
          color="#9A8CFF"
          emissive="#9A8CFF"
          emissiveIntensity={0.4}
          roughness={0.25}
        />
      </mesh>
      <mesh geometry={conduitB}>
        <meshStandardMaterial
          color="#76D9C7"
          emissive="#76D9C7"
          emissiveIntensity={0.4}
          roughness={0.25}
        />
      </mesh>

      {WORKFLOW_NODES.map((node, idx) => (
        <group key={`wf-node-${idx}`} position={node.pos}>
          <mesh>
            <octahedronGeometry args={[0.085, 0]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.45}
              roughness={0.2}
              metalness={0.5}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.135, 0.012, 12, 32]} />
            <meshStandardMaterial color="#A2A5AE" roughness={0.3} metalness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Traveling Data Signal Sphere */}
      <mesh ref={pulseDotRef} position={[-1.42, -0.58, 0.44]}>
        <sphereGeometry args={[0.036, 14, 14]} />
        <meshStandardMaterial
          color="#F5F5F3"
          emissive="#C4BAFF"
          emissiveIntensity={0.85}
        />
      </mesh>
    </group>
  );

  return (
    <>
      <color attach="background" args={['#101114']} />
      <fog attach="fog" args={['#101114', 7, 16]} />

      <ambientLight intensity={0.45} color="#D8DCFA" />
      <directionalLight
        position={[4.5, 6.5, 5]}
        intensity={1.55}
        color="#F5F5F3"
        castShadow={!compact}
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-3.5, 1.5, 3.2]} intensity={1.1} color="#9A8CFF" />
      <pointLight position={[3.5, -1.2, 3.2]} intensity={0.95} color="#76D9C7" />

      {interactive ? (
        <PresentationControls
          global={false}
          snap
          rotation={[0.04, -0.06, 0]}
          polar={[-Math.PI / 8, Math.PI / 8]}
          azimuth={[-Math.PI / 4, Math.PI / 4]}
        >
          {workspace}
        </PresentationControls>
      ) : (
        workspace
      )}

      <ContactShadows
        position={[0, -1.24, 0]}
        opacity={0.45}
        scale={7.5}
        blur={2.4}
        far={3}
        color="#000000"
      />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={1.8}
          position={[0, 4, 4]}
          scale={[7, 2.5, 1]}
          color="#C4BAFF"
        />
        <Lightformer
          form="circle"
          intensity={1.3}
          position={[-4, 1, 2]}
          scale={[3.5, 3.5, 1]}
          color="#76D9C7"
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          position={[4, -1, 2]}
          scale={[4, 3, 1]}
          color="#9A8CFF"
        />
      </Environment>
    </>
  );
};

export default HeroScene;
