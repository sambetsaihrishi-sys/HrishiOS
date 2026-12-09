"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Network() {
  const group = useRef<THREE.Group>(null);

  const { nodes, connections } = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    const connections: number[] = [];

    for (let i = 0; i < 180; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 180);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const radius = 2.4;

      nodes.push(
        new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        )
      );
    }

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 0.85) {
          connections.push(
            ...nodes[i].toArray(),
            ...nodes[j].toArray()
          );
        }
      }
    }

    return {
      nodes: new Float32Array(nodes.flatMap((v) => v.toArray())),
      connections: new Float32Array(connections),
    };
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.y += delta * 0.12;

    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.35,
      0.04
    );

    group.current.position.x = THREE.MathUtils.lerp(
      group.current.position.x,
      state.pointer.x * 0.2,
      0.04
    );
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodes, 3]}
          />
        </bufferGeometry>

        <pointsMaterial
          color="#a78bfa"
          size={0.055}
          transparent
          opacity={0.95}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[connections, 3]}
          />
        </bufferGeometry>

        <lineBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.3}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

export default function NeuralNetwork() {
  return (
    <div className="relative h-full w-full min-w-0 overflow-hidden">
      <Canvas
        camera={{
          position: [0, 0, 7.5],
          fov: 50,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
        }}
        style={{
          width: "100%",
          height: "100%",
        }}
        fallback={
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            AI Engineering
          </div>
        }
      >
        <Network />
      </Canvas>
    </div>
  );
}