import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export interface NorthstarSculptureProps {
  compact?: boolean;
  reducedMotion?: boolean;
  scrollProgress?: number;
}

export const NorthstarSculpture: React.FC<NorthstarSculptureProps> = ({
  compact = false,
  reducedMotion = false,
  scrollProgress = 0,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const outerRibbonRef = useRef<THREE.Mesh>(null);
  const orangeArcRef = useRef<THREE.Mesh>(null);
  const orbitRingRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  // 1. Central Turned Machined Graphite Spindle (LatheGeometry)
  const spindleGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.05),
      new THREE.Vector2(0.46, -1.05),
      new THREE.Vector2(0.42, -0.82),
      new THREE.Vector2(0.18, -0.32),
      new THREE.Vector2(0.36, 0.08),
      new THREE.Vector2(0.14, 0.56),
      new THREE.Vector2(0.28, 0.94),
      new THREE.Vector2(0.0, 1.08),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  // 2. Interwoven Twisted Charcoal Kinetic Ribbon (TubeGeometry on closed asymmetric curve)
  const charcoalRibbonGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const segments = 72;
    for (let i = 0; i < segments; i++) {
      const t = (i / segments) * Math.PI * 2;
      const x = Math.sin(t) * 1.18 + Math.cos(t * 2) * 0.24;
      const y = Math.cos(t * 2) * 0.78 + Math.sin(t) * 0.34;
      const z = Math.cos(t) * 0.92 - Math.sin(t * 2) * 0.26;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.5);
    return new THREE.TubeGeometry(curve, 140, 0.082, 16, true);
  }, []);

  // 3. Signal Orange Precision Trajectory Spine (Open Sculpted TubeGeometry)
  const orangeSplineGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, -0.85, 0.45),
      new THREE.Vector3(-0.62, 0.48, 0.92),
      new THREE.Vector3(0.25, 1.05, 0.18),
      new THREE.Vector3(1.12, 0.32, -0.68),
      new THREE.Vector3(1.26, -0.68, 0.25),
    ]);
    return new THREE.TubeGeometry(curve, 84, 0.044, 14, false);
  }, []);

  // 4. Architectural Beveled Fin Wing (ExtrudeGeometry)
  const finWingGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.55, -0.75);
    shape.lineTo(0.22, -0.82);
    shape.lineTo(0.68, 0.12);
    shape.lineTo(0.18, 0.88);
    shape.lineTo(-0.42, 0.45);
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.11,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3,
    });
  }, []);

  useEffect(() => {
    return () => {
      spindleGeo.dispose();
      charcoalRibbonGeo.dispose();
      orangeSplineGeo.dispose();
      finWingGeo.dispose();
    };
  }, [spindleGeo, charcoalRibbonGeo, orangeSplineGeo, finWingGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const targetRotY = reducedMotion
        ? 0.24
        : t * 0.14 + pointer.x * 0.28 + scrollProgress * 0.65;
      const targetRotX = reducedMotion
        ? 0.08
        : Math.sin(t * 0.32) * 0.08 - pointer.y * 0.18 + scrollProgress * 0.15;

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        dt * 2.5
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        dt * 2.5
      );
    }

    if (outerRibbonRef.current && !reducedMotion) {
      outerRibbonRef.current.rotation.z = Math.sin(t * 0.22) * 0.08;
    }

    if (orbitRingRef.current && !reducedMotion) {
      orbitRingRef.current.rotation.z = -t * 0.18;
    }

    if (orangeArcRef.current && !reducedMotion) {
      orangeArcRef.current.rotation.y = Math.cos(t * 0.25) * 0.1;
    }
  });

  return (
    <group
      ref={rootRef}
      position={[0, compact ? -0.05 : 0, 0]}
      scale={compact ? 0.78 : 0.96}
    >
      {/* Stepped Slate Plinth Base */}
      <mesh position={[0, -1.24, 0]} receiveShadow>
        <cylinderGeometry args={[1.38, 1.48, 0.16, 48]} />
        <meshStandardMaterial color="#191C20" roughness={0.78} metalness={0.2} />
      </mesh>
      <mesh position={[0, -1.14, 0]} receiveShadow>
        <cylinderGeometry args={[0.92, 0.96, 0.06, 48]} />
        <meshStandardMaterial color="#24282D" roughness={0.58} metalness={0.45} />
      </mesh>

      {/* Central Machined Graphite Monolith */}
      <mesh geometry={spindleGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color="#24282D"
          roughness={0.32}
          metalness={0.78}
        />
      </mesh>

      {/* Asymmetric Extruded Warm-Ivory Fin Wing */}
      <mesh
        geometry={finWingGeo}
        position={[-0.12, 0.02, -0.32]}
        rotation={[0.24, -0.52, 0.16]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#F3F1EB"
          roughness={0.35}
          metalness={0.08}
          clearcoat={0.55}
          clearcoatRoughness={0.22}
        />
      </mesh>

      {/* Interwoven Brushed Charcoal Kinetic Ribbon */}
      <mesh
        ref={outerRibbonRef}
        geometry={charcoalRibbonGeo}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#32373E"
          roughness={0.26}
          metalness={0.86}
        />
      </mesh>

      {/* Signal Orange Sculptural Trajectory Spine */}
      <mesh ref={orangeArcRef} geometry={orangeSplineGeo} castShadow>
        <meshPhysicalMaterial
          color="#FF613F"
          emissive="#FF613F"
          emissiveIntensity={0.14}
          roughness={0.22}
          metalness={0.18}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
        />
      </mesh>

      {/* Architectural Orbital Instrument Ring & Satellite Node */}
      <group ref={orbitRingRef} rotation={[Math.PI / 3, 0.35, 0]}>
        <mesh>
          <torusGeometry args={[1.48, 0.016, 18, 96]} />
          <meshStandardMaterial
            color="#F3F1EB"
            roughness={0.42}
            metalness={0.65}
          />
        </mesh>
        <mesh position={[1.48, 0, 0]}>
          <octahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial
            color="#FF613F"
            roughness={0.25}
            metalness={0.35}
          />
        </mesh>
      </group>
    </group>
  );
};

export default NorthstarSculpture;
