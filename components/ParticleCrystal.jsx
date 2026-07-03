import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { generateParticleLayouts } from "@/lib/particleLayouts";

export const ParticleCrystal = ({ stateRef }) => {
  const pointsRef = useRef(null);
  const particleCount = 2500;

  const shapesLayoutMatrix = useMemo(() => generateParticleLayouts(particleCount), []);

  // Set the default view array strictly to SPHERE layout configurations
  const initialPositions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < pos.length; i++) pos[i] = shapesLayoutMatrix.SPHERE[i];
    return pos;
  }, [shapesLayoutMatrix]);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const s = stateRef.current;
    const elapsed = state.clock.getElapsedTime();
    const geo = pointsRef.current.geometry;
    const currentPositionsAttr = geo.attributes.position.array;

    const activeTargetLayout = shapesLayoutMatrix[s.currentShape] || shapesLayoutMatrix.SPHERE;

    for (let i = 0; i < particleCount * 3; i += 3) {
      currentPositionsAttr[i] = THREE.MathUtils.lerp(currentPositionsAttr[i], activeTargetLayout[i], 0.09);
      currentPositionsAttr[i + 1] = THREE.MathUtils.lerp(currentPositionsAttr[i + 1], activeTargetLayout[i + 1], 0.09);
      currentPositionsAttr[i + 2] = THREE.MathUtils.lerp(currentPositionsAttr[i + 2], activeTargetLayout[i + 2], 0.09);
    }
    geo.attributes.position.needsUpdate = true;

    // Smooth position interpolation
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, s.targetX, 0.1);
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y, 
      s.targetY + Math.sin(elapsed * 2.0) * 0.06 + s.floatOffset, 
      0.1
    );

    // Rotation variables locked flush with viewpoint context. No rotational drift.
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(pointsRef.current.rotation.x, 0, 0.1);
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(pointsRef.current.rotation.y, 0, 0.1);
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(pointsRef.current.rotation.z, s.targetRotationZ, 0.1);

    const mat = pointsRef.current.material;
    switch (s.currentShape) {
      case "SPHERE":
        mat.color.setHex(0x00ffcc); // Pristine Cyan Round Circle Base
        break;
      case "SCATTER":
        mat.color.setHex(0xff3366); // Dispersion Crimson
        break;
      case "LETTER_M":
        mat.color.setHex(0x2563eb); // Vivid Cobalt Blue M
        break;
      case "LETTER_F":
        mat.color.setHex(0x9333ea); // Vivid Royal Purple F
        break;
      case "RING":
        mat.color.setHex(0xd97706); // Amber Cyber Ring
        break;
      case "DNA_HELIX":
        mat.color.setHex(0xdb2777); // Pink Double Helix
        break;
      default:
        mat.color.setHex(0x00ffcc);
        break;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[initialPositions, 3]}
          count={particleCount}
          array={initialPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#00ffcc"
        transparent
        opacity={0.95}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};