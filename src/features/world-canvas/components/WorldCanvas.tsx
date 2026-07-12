"use client";

import React, { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function BackgroundParticles({ currentStage }: { currentStage: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 1200;

  // Generate particle positions and base colors
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Create a cylindrical or spherical galaxy distribution
      const r = 15 + Math.random() * 35;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Cyber cyan (#00CFFF) or secondary purple (#7C4DFF) colors
      const isCyan = Math.random() > 0.4;
      if (isCyan) {
        cols[i * 3] = 0.0;     // R
        cols[i * 3 + 1] = 0.81; // G
        cols[i * 3 + 2] = 1.0;  // B
      } else {
        cols[i * 3] = 0.48;    // R
        cols[i * 3 + 1] = 0.30; // G
        cols[i * 3 + 2] = 1.0;  // B
      }
    }
    return [pos, cols];
  }, []);

  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    // Slowly rotate the particle cloud
    const speed = 0.02 + currentStage * 0.02; // Speeds up during transitions
    pointsRef.current.rotation.y += speed * delta;
    pointsRef.current.rotation.x += speed * 0.5 * delta;

    // Gently push particles based on cursor hover
    const targetX = pointer.x * 3.5;
    const targetY = pointer.y * 3.5;
    
    // Smooth damp towards pointer
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, targetX, 0.05);
    pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, targetY, 0.05);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.18}
        sizeAttenuation={true}
        vertexColors
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function GeodesicShell({ currentStage }: { currentStage: number }) {
  const meshRef = useRef<THREE.LineSegments>(null);

  // Generate geodesic lines (using a custom Icosahedron wireframe)
  const geometry = useMemo(() => {
    const icosa = new THREE.IcosahedronGeometry(6, 2);
    return new THREE.EdgesGeometry(icosa);
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    // Rotate shell
    meshRef.current.rotation.y += 0.15 * delta;
    meshRef.current.rotation.x += 0.08 * delta;

    // Transition position and scale based on active stage
    // For Stage 1 (Home Base), it is central and large.
    // In later stages, it moves off-screen or shrinks.
    const targetScale = currentStage === 0 ? 1 : 0.25;
    const targetY = currentStage === 0 ? 0 : 25; // Send up into space
    
    meshRef.current.scale.setScalar(
      THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.08)
    );
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      targetY,
      0.08
    );
  });

  return (
    <lineSegments ref={meshRef} geometry={geometry}>
      <lineBasicMaterial
        color="#00CFFF"
        transparent
        opacity={0.25}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

import { CameraDirector } from "@/lib/camera-director";

function CameraDirectorController() {
  const { camera } = useThree();

  useEffect(() => {
    CameraDirector.registerCamera(camera);
    return () => {
      CameraDirector.unregisterCamera();
    };
  }, [camera]);

  return null;
}

export default function WorldCanvas({ currentStage }: { currentStage: number }) {
  const [isMobile, setIsMobile] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!mounted || isMobile) return null;

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 20], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.5} />
        <CameraDirectorController />
        <BackgroundParticles currentStage={currentStage} />
        <GeodesicShell currentStage={currentStage} />
      </Canvas>
    </div>
  );
}
