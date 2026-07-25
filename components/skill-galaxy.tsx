"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Stars } from "@react-three/drei";
import * as THREE from "three";

import type { Skill } from "@/types";

type OrbitNodeProps = {
  skill: Skill;
  radius: number;
  speed: number;
  inclination: number;
  phase: number;
  color: string;
};

function OrbitNode({ skill, radius, speed, inclination, phase, color }: OrbitNodeProps) {
  const groupRef = React.useRef<THREE.Group>(null);
  const meshRef = React.useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = React.useState(false);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime * speed + phase;
    if (groupRef.current) {
      groupRef.current.position.set(
        Math.cos(t) * radius,
        Math.sin(t * 0.6) * radius * Math.sin(inclination),
        Math.sin(t) * radius,
      );
    }
    if (meshRef.current) {
      const targetScale = hovered ? 1.7 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        Math.min(delta * 6, 1),
      );
    }
  });

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      {hovered ? (
        <Html center distanceFactor={8} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-md border border-border/60 bg-card/90 px-2 py-1 font-mono text-xs text-foreground shadow-glow-sm backdrop-blur">
            {skill.name}
          </div>
        </Html>
      ) : null}
    </group>
  );
}

function JavaCore({ label }: { label: string }) {
  const meshRef = React.useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.05);
  });

  return (
    <group>
      <pointLight color="#60a5fa" intensity={12} distance={8} />
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#3b82f6"
          emissiveIntensity={1.4}
          roughness={0.25}
        />
      </mesh>
      <Html center distanceFactor={8} style={{ pointerEvents: "none" }}>
        <div className="whitespace-nowrap rounded-md border border-primary/40 bg-card/90 px-2 py-1 font-mono text-xs font-medium text-foreground shadow-glow-md backdrop-blur">
          {label}
        </div>
      </Html>
    </group>
  );
}

function GalaxyScene({ skills }: { skills: Skill[] }) {
  const groupRef = React.useRef<THREE.Group>(null);
  const [core, ...orbiting] = skills;

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.05;
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <Stars radius={40} depth={30} count={1200} factor={2} fade speed={0.4} />
      <group ref={groupRef}>
        {core ? <JavaCore label={core.name} /> : null}
        {orbiting.map((skill, index) => (
          <OrbitNode
            key={skill.id}
            skill={skill}
            radius={2.2 + (index % 4) * 0.55}
            speed={0.12 + (index % 5) * 0.025}
            inclination={((index * 37) % 60) * (Math.PI / 180)}
            phase={(index / orbiting.length) * Math.PI * 2}
            color={index % 2 === 0 ? "#60a5fa" : "#a78bfa"}
          />
        ))}
      </group>
    </>
  );
}

type SkillGalaxyProps = {
  skills: Skill[];
  className?: string;
};

/**
 * Decorative 3D visualization only — the accessible skill list lives in
 * the SkillCard grid rendered alongside this in sections/skills.tsx.
 */
export function SkillGalaxy({ skills, className }: SkillGalaxyProps) {
  return (
    <div aria-hidden="true" className={className}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.4, 8.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <GalaxyScene skills={skills} />
      </Canvas>
    </div>
  );
}
