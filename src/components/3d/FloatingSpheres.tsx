import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SphereProps {
  position: [number, number, number];
  color: string;
  size: number;
  speed: number;
  phase: number;
}

function AnimatedSphere({ position, color, size, speed, phase }: SphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime();
      meshRef.current.position.y = position[1] + Math.sin(t * speed + phase) * 0.4;
      meshRef.current.position.x = position[0] + Math.cos(t * speed * 0.7 + phase) * 0.2;
      meshRef.current.rotation.x = t * 0.3;
      meshRef.current.rotation.z = t * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.15}
        wireframe={false}
        roughness={0.1}
        metalness={0.8}
      />
    </mesh>
  );
}

function WireframeSphere({ position, color, size, speed, phase }: SphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime();
      meshRef.current.position.y = position[1] + Math.sin(t * speed + phase) * 0.3;
      meshRef.current.rotation.y = t * speed * 0.5;
      meshRef.current.rotation.x = t * speed * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[size, 1]} />
      <meshStandardMaterial
        color={color}
        wireframe
        transparent
        opacity={0.25}
      />
    </mesh>
  );
}

function TorusShape({ position, color, size, speed, phase }: SphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime();
      meshRef.current.rotation.x = t * speed * 0.6;
      meshRef.current.rotation.y = t * speed * 0.4;
      meshRef.current.position.y = position[1] + Math.cos(t * speed * 0.5 + phase) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[size, size * 0.3, 16, 100]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.2}
        roughness={0.2}
        metalness={0.7}
      />
    </mesh>
  );
}

function OctahedronShape({ position, color, size, speed, phase }: SphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime();
      meshRef.current.rotation.x = t * speed;
      meshRef.current.rotation.y = t * speed * 0.7;
      meshRef.current.position.y = position[1] + Math.sin(t * speed * 0.8 + phase) * 0.25;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <octahedronGeometry args={[size]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.3}
        wireframe
      />
    </mesh>
  );
}

function FloatingSpheres() {
  const shapes = useMemo(
    () => [
      { type: "sphere", position: [-6, 3, -4] as [number, number, number], color: "#f97316", size: 1.2, speed: 0.4, phase: 0 },
      { type: "wire", position: [6, -2, -5] as [number, number, number], color: "#8b5cf6", size: 1.5, speed: 0.3, phase: 1 },
      { type: "torus", position: [-4, -4, -3] as [number, number, number], color: "#06b6d4", size: 0.8, speed: 0.5, phase: 2 },
      { type: "sphere", position: [5, 4, -6] as [number, number, number], color: "#10b981", size: 0.9, speed: 0.35, phase: 3 },
      { type: "octa", position: [0, -5, -4] as [number, number, number], color: "#f59e0b", size: 0.7, speed: 0.6, phase: 4 },
      { type: "wire", position: [-7, 0, -6] as [number, number, number], color: "#ec4899", size: 1.0, speed: 0.25, phase: 5 },
      { type: "torus", position: [7, 2, -7] as [number, number, number], color: "#f97316", size: 1.0, speed: 0.45, phase: 6 },
      { type: "octa", position: [3, -6, -5] as [number, number, number], color: "#8b5cf6", size: 0.6, speed: 0.55, phase: 7 },
    ],
    []
  );

  return (
    <>
      {shapes.map((s, i) => {
        if (s.type === "sphere")
          return <AnimatedSphere key={i} position={s.position} color={s.color} size={s.size} speed={s.speed} phase={s.phase} />;
        if (s.type === "wire")
          return <WireframeSphere key={i} position={s.position} color={s.color} size={s.size} speed={s.speed} phase={s.phase} />;
        if (s.type === "torus")
          return <TorusShape key={i} position={s.position} color={s.color} size={s.size} speed={s.speed} phase={s.phase} />;
        return <OctahedronShape key={i} position={s.position} color={s.color} size={s.size} speed={s.speed} phase={s.phase} />;
      })}
    </>
  );
}

export default FloatingSpheres;
