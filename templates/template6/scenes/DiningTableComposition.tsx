import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export interface DiningTableCompositionProps {
  compact?: boolean;
  reducedMotion?: boolean;
}

export const DiningTableComposition: React.FC<DiningTableCompositionProps> = ({
  compact = false,
  reducedMotion = false,
}) => {
  const tableRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  // 1. Handcrafted Lathe Ceramic Plate & Charger
  const chargerGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.05),
      new THREE.Vector2(0.95, -0.05),
      new THREE.Vector2(1.18, 0.01),
      new THREE.Vector2(1.24, 0.05),
      new THREE.Vector2(1.21, 0.07),
      new THREE.Vector2(0.92, 0.02),
      new THREE.Vector2(0.0, 0.02),
    ];
    return new THREE.LatheGeometry(pts, 56);
  }, []);

  const dinnerPlateGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.025),
      new THREE.Vector2(0.72, 0.025),
      new THREE.Vector2(0.92, 0.09),
      new THREE.Vector2(0.95, 0.13),
      new THREE.Vector2(0.91, 0.145),
      new THREE.Vector2(0.72, 0.085),
      new THREE.Vector2(0.62, 0.075),
      new THREE.Vector2(0.0, 0.075),
    ];
    return new THREE.LatheGeometry(pts, 56);
  }, []);

  // 2. Sculptural Saffron Reduction Ribbon (TubeGeometry)
  const reductionRibbonGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.34, 0.095, 0.22),
      new THREE.Vector3(-0.14, 0.11, -0.2),
      new THREE.Vector3(0.18, 0.11, -0.14),
      new THREE.Vector3(0.32, 0.095, 0.2),
    ]);
    return new THREE.TubeGeometry(curve, 48, 0.045, 14, false);
  }, []);

  // 3. Stemmed Crystal Aperitif Vessel (LatheGeometry)
  const wineGlassGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.04),
      new THREE.Vector2(0.24, -0.04),
      new THREE.Vector2(0.22, -0.02),
      new THREE.Vector2(0.026, 0.01),
      new THREE.Vector2(0.026, 0.44),
      new THREE.Vector2(0.18, 0.56),
      new THREE.Vector2(0.24, 0.72),
      new THREE.Vector2(0.21, 0.94),
      new THREE.Vector2(0.195, 0.94),
      new THREE.Vector2(0.22, 0.72),
      new THREE.Vector2(0.16, 0.58),
      new THREE.Vector2(0.0, 0.5),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  // 4. Folded Cream Linen Napkin (ExtrudeGeometry)
  const napkinGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.34, -0.58);
    shape.lineTo(0.34, -0.58);
    shape.lineTo(0.34, 0.58);
    shape.lineTo(-0.34, 0.58);
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.016,
      bevelSegments: 3,
    });
  }, []);

  useEffect(() => {
    return () => {
      chargerGeo.dispose();
      dinnerPlateGeo.dispose();
      reductionRibbonGeo.dispose();
      wineGlassGeo.dispose();
      napkinGeo.dispose();
    };
  }, [chargerGeo, dinnerPlateGeo, reductionRibbonGeo, wineGlassGeo, napkinGeo]);

  useFrame((state, delta) => {
    if (!tableRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    const targetRotY = reducedMotion
      ? -0.22
      : Math.sin(t * 0.22) * 0.14 - 0.22 + pointer.x * 0.12;
    const targetRotX = reducedMotion
      ? 0.06
      : 0.06 + pointer.y * 0.05;

    tableRef.current.rotation.y = THREE.MathUtils.lerp(
      tableRef.current.rotation.y,
      targetRotY,
      dt * 2.2
    );
    tableRef.current.rotation.x = THREE.MathUtils.lerp(
      tableRef.current.rotation.x,
      targetRotX,
      dt * 2.2
    );
  });

  return (
    <group
      ref={tableRef}
      position={[0, -0.26, 0]}
      scale={compact ? 0.8 : 0.96}
    >
      {/* Natural Oiled Oak Dining Surface Slab */}
      <mesh position={[0, -0.11, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.12, 3.05]} />
        <meshStandardMaterial color="#6D5642" roughness={0.78} metalness={0.04} />
      </mesh>

      {/* Matte Cream Stoneware Charger */}
      <mesh geometry={chargerGeo} position={[0.05, 0, 0.08]} castShadow receiveShadow>
        <meshStandardMaterial color="#E6DFD2" roughness={0.74} metalness={0.02} />
      </mesh>

      {/* Ivory Porcelain Main Dinner Plate */}
      <mesh geometry={dinnerPlateGeo} position={[0.05, 0.01, 0.08]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#FFFCF5"
          roughness={0.28}
          metalness={0.02}
          clearcoat={0.55}
          clearcoatRoughness={0.18}
        />
      </mesh>

      {/* Fine-Dining Plated Composition */}
      <group position={[0.05, 0.02, 0.08]}>
        {/* Terracotta Saffron Reduction Ribbon */}
        <mesh geometry={reductionRibbonGeo} castShadow>
          <meshPhysicalMaterial
            color="#B96F50"
            roughness={0.26}
            clearcoat={0.75}
            clearcoatRoughness={0.12}
          />
        </mesh>

        {/* Primary Roasted Medallion Centerpiece */}
        <mesh position={[-0.08, 0.16, 0.02]} castShadow receiveShadow>
          <cylinderGeometry args={[0.21, 0.23, 0.16, 36]} />
          <meshStandardMaterial color="#C88D56" roughness={0.44} metalness={0.04} />
        </mesh>
        {/* Crisp Golden Glaze Crust */}
        <mesh position={[-0.08, 0.242, 0.02]}>
          <cylinderGeometry args={[0.205, 0.205, 0.015, 36]} />
          <meshStandardMaterial color="#9E6235" roughness={0.52} />
        </mesh>

        {/* Secondary Seasonal Garnish Medallion */}
        <mesh position={[0.22, 0.13, -0.08]} castShadow>
          <cylinderGeometry args={[0.14, 0.15, 0.11, 28]} />
          <meshStandardMaterial color="#D9A875" roughness={0.48} />
        </mesh>

        {/* Herb & Sage Quenelle Leaf Accents */}
        <mesh position={[-0.25, 0.12, -0.18]} rotation={[0.2, 0.5, 0.1]} scale={[1.4, 0.45, 0.8]} castShadow>
          <sphereGeometry args={[0.075, 20, 16]} />
          <meshStandardMaterial color="#343B2B" roughness={0.55} />
        </mesh>
        <mesh position={[0.06, 0.26, 0.08]} rotation={[-0.1, -0.4, 0.2]} scale={[1.2, 0.4, 0.65]} castShadow>
          <sphereGeometry args={[0.05, 18, 14]} />
          <meshStandardMaterial color="#6D7A56" roughness={0.52} />
        </mesh>
        <mesh position={[0.26, 0.1, 0.14]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshPhysicalMaterial color="#A5A88E" roughness={0.18} clearcoat={0.9} />
        </mesh>
      </group>

      {/* Folded Linen Napkin on Left */}
      <group position={[-1.42, 0.02, 0.12]} rotation={[-Math.PI / 2, 0, 0.08]}>
        <mesh geometry={napkinGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#EAE3D5" roughness={0.9} metalness={0.01} />
        </mesh>
        {/* Subtle olive twine band around napkin */}
        <mesh position={[0, 0, 0.032]}>
          <boxGeometry args={[0.7, 0.045, 0.068]} />
          <meshStandardMaterial color="#343B2B" roughness={0.7} />
        </mesh>
      </group>

      {/* Brushed Brass & Charcoal Fork (Left of Plate) */}
      <group position={[-1.0, -0.02, 0.14]}>
        <mesh position={[0, 0, 0.28]} castShadow>
          <boxGeometry args={[0.045, 0.018, 0.68]} />
          <meshStandardMaterial color="#252622" roughness={0.45} metalness={0.35} />
        </mesh>
        <mesh position={[0, 0.005, -0.14]} castShadow>
          <boxGeometry args={[0.028, 0.014, 0.26]} />
          <meshStandardMaterial color="#C8B18A" roughness={0.26} metalness={0.85} />
        </mesh>
        <mesh position={[-0.03, 0.005, -0.34]} castShadow>
          <boxGeometry args={[0.012, 0.01, 0.2]} />
          <meshStandardMaterial color="#C8B18A" roughness={0.26} metalness={0.85} />
        </mesh>
        <mesh position={[0, 0.005, -0.34]} castShadow>
          <boxGeometry args={[0.012, 0.01, 0.2]} />
          <meshStandardMaterial color="#C8B18A" roughness={0.26} metalness={0.85} />
        </mesh>
        <mesh position={[0.03, 0.005, -0.34]} castShadow>
          <boxGeometry args={[0.012, 0.01, 0.2]} />
          <meshStandardMaterial color="#C8B18A" roughness={0.26} metalness={0.85} />
        </mesh>
      </group>

      {/* Brushed Brass & Charcoal Dinner Knife (Right of Plate) */}
      <group position={[1.18, -0.02, 0.14]}>
        <mesh position={[0, 0, 0.26]} castShadow>
          <boxGeometry args={[0.048, 0.02, 0.66]} />
          <meshStandardMaterial color="#252622" roughness={0.45} metalness={0.35} />
        </mesh>
        <mesh position={[0, 0.004, -0.26]} castShadow>
          <boxGeometry args={[0.056, 0.01, 0.48]} />
          <meshStandardMaterial color="#C8B18A" roughness={0.22} metalness={0.88} />
        </mesh>
      </group>

      {/* Stemmed Aperitif Glass & Liquid (Upper Right) */}
      <group position={[1.28, 0, -0.78]}>
        <mesh geometry={wineGlassGeo} castShadow>
          <meshPhysicalMaterial
            color="#FFFFFF"
            roughness={0.08}
            metalness={0.02}
            clearcoat={1}
            ior={1.5}
            transparent
            opacity={0.48}
            depthWrite={false}
          />
        </mesh>
        {/* Amber-Terracotta Aperitif Liquid Inside Bowl */}
        <mesh position={[0, 0.68, 0]}>
          <cylinderGeometry args={[0.2, 0.13, 0.22, 32]} />
          <meshPhysicalMaterial
            color="#B96F50"
            roughness={0.1}
            clearcoat={0.9}
            transparent
            opacity={0.86}
          />
        </mesh>
      </group>

      {/* Hand-Thrown Olive Stoneware Water Carafe (Upper Left) */}
      <group position={[-1.08, -0.04, -0.82]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.17, 0.26, 0.66, 36]} />
          <meshStandardMaterial color="#343B2B" roughness={0.68} metalness={0.05} />
        </mesh>
        <mesh position={[0, 0.71, 0]} castShadow>
          <cylinderGeometry args={[0.11, 0.17, 0.14, 32]} />
          <meshStandardMaterial color="#343B2B" roughness={0.68} metalness={0.05} />
        </mesh>
        <mesh position={[0, 0.81, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.11, 0.07, 32]} />
          <meshStandardMaterial color="#4A523F" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
};

export default DiningTableComposition;
