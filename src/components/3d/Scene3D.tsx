import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import FloatingParticles from "./FloatingParticles";
import FloatingSpheres from "./FloatingSpheres";

function Scene3D() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#f97316" />
          <directionalLight position={[-10, -10, -5]} intensity={0.8} color="#8b5cf6" />
          <pointLight position={[0, 5, 0]} intensity={1} color="#06b6d4" />
          <FloatingSpheres />
          <FloatingParticles count={150} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default Scene3D;
