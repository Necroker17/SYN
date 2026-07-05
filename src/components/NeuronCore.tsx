"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function Dendrites({ color }: { color: string }) {
  const group = useRef<THREE.Group>(null);
  const lines = useMemo(() => {
    const count = 14;
    const arr: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r1 = 1.05;
      const r2 = 1.85 + (Math.sin(i * 12.9898) * 0.5 + 0.5) * 0.5;
      const dir = new THREE.Vector3(
        Math.cos(theta) * Math.sin(phi),
        Math.sin(theta) * Math.sin(phi),
        Math.cos(phi)
      );
      arr.push([dir.clone().multiplyScalar(r1), dir.clone().multiplyScalar(r2)]);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.06;
  });

  return (
    <group ref={group}>
      {lines.map(([a, b], i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array([a.x, a.y, a.z, b.x, b.y, b.z]), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color={color} transparent opacity={0.35} />
        </line>
      ))}
    </group>
  );
}

function Core({ interactive }: { interactive: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.y = t * 0.18;
      mesh.current.rotation.x = Math.sin(t * 0.3) * 0.15;
    }
    if (group.current) {
      if (interactive) {
        const targetX = (state.pointer.y * viewport.height) / 40;
        const targetY = (state.pointer.x * viewport.width) / 40;
        group.current.rotation.x += (targetX - group.current.rotation.x) * 0.04;
        group.current.rotation.y += (targetY - group.current.rotation.y) * 0.04;
      }
    }
  });

  return (
    <group ref={group}>
      <Dendrites color="#9061f9" />
      <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.7}>
        <mesh ref={mesh}>
          <icosahedronGeometry args={[1.05, 12]} />
          <MeshDistortMaterial
            color="#8a4ff0"
            emissive="#5b2fc9"
            emissiveIntensity={0.6}
            distort={0.32}
            speed={1.8}
            roughness={0.15}
            metalness={0.3}
          />
        </mesh>
      </Float>
      <mesh>
        <sphereGeometry args={[0.62, 32, 32]} />
        <meshBasicMaterial color="#f3b8ff" transparent opacity={0.85} />
      </mesh>
      <Sparkles count={40} scale={4.2} size={2.2} speed={0.35} color="#c9a6ff" opacity={0.7} />
    </group>
  );
}

export default function NeuronCore({
  className,
  interactive = true,
  dim = false,
}: {
  className?: string;
  interactive?: boolean;
  dim?: boolean;
}) {
  return (
    <div
      className={className}
      style={{ opacity: dim ? 0.22 : 1, filter: dim ? "blur(2px)" : undefined }}
    >
      <Canvas
        camera={{ position: [0, 0, 4.4], fov: 42 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[3, 2, 4]} intensity={40} color="#c9a6ff" />
        <pointLight position={[-3, -2, -3]} intensity={20} color="#3b82f6" />
        <Suspense fallback={null}>
          <Core interactive={interactive} />
        </Suspense>
      </Canvas>
    </div>
  );
}
