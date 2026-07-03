"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { ParticleCrystal } from "./ParticleCrystal";

export const Scene = ({ stateRef }) => {
  return (
    <div className="w-full h-full bg-black select-none">
      <Canvas
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 5], fov: 55 }}
      >
        <color attach="background" args={["#000000"]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[8, 8, 8]} intensity={2.0} color="#ffffff" />
        
        {/* Active Shape-shifting Particle Swarm Layer */}
        <ParticleCrystal stateRef={stateRef} />

        <EffectComposer>
          <Bloom
            intensity={2.2} // High bloom threshold to simulate glowing holodeck visuals
            luminanceThreshold={0.05}
            luminanceSmoothing={0.8}
            mipmapBlur
          />
        </EffectComposer>

        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          enableRotate={true}
          makeDefault 
        />
      </Canvas>
    </div>
  );
};