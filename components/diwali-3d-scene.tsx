"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Text,
  Stars,
  Sparkles,
  Float,
} from "@react-three/drei";
import { useRef, useState, useMemo, useEffect } from "react";
import * as THREE from "three";

function Diya({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const lightRef = useRef<THREE.PointLight>(null!);
  const flameRef = useRef<THREE.Mesh>(null!);
  const glowRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Enhanced floating animation with multiple sine waves
    meshRef.current.position.y =
      position[1] +
      Math.sin(time * 2 + position[0]) * 0.15 +
      Math.cos(time * 3) * 0.05;

    // Advanced flickering light with color temperature changes
    if (lightRef.current) {
      const flicker = Math.sin(time * 12) * 0.4 + Math.cos(time * 8) * 0.3;
      lightRef.current.intensity = 3 + flicker;
      lightRef.current.color.setHSL(0.08 + flicker * 0.02, 0.9, 0.6);
    }

    // Flame animation with distortion
    if (flameRef.current) {
      flameRef.current.scale.setScalar(1 + Math.sin(time * 10) * 0.1);
      flameRef.current.rotation.z = Math.sin(time * 6) * 0.1;
    }

    // Glow effect
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1.5 + Math.sin(time * 4) * 0.3);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
      <group position={position} scale={scale}>
        <mesh ref={meshRef} castShadow receiveShadow>
          <cylinderGeometry args={[0.3, 0.4, 0.2, 12]} />
          <meshStandardMaterial
            color="#CD7F32"
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>

        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.02, 12]} />
          <meshStandardMaterial
            color="#1a1a1a"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Enhanced flame with glow */}
        <group position={[0, 0.2, 0]}>
          <mesh ref={flameRef}>
            <coneGeometry args={[0.08, 0.4, 8]} />
            <meshBasicMaterial color="#FF4500" />
          </mesh>
          <mesh ref={glowRef}>
            <sphereGeometry args={[0.15, 8, 8]} />
            <meshBasicMaterial color="#FF6B35" transparent opacity={0.3} />
          </mesh>
        </group>

        {/* Enhanced light with shadows */}
        <pointLight
          ref={lightRef}
          position={[0, 0.4, 0]}
          color="#FF8C42"
          intensity={3}
          distance={5}
          decay={2}
          castShadow
          shadow-mapSize-width={512}
          shadow-mapSize-height={512}
        />

        {/* Sparkles around the flame */}
        <Sparkles
          count={15}
          scale={[0.5, 0.8, 0.5]}
          size={2}
          speed={0.4}
          color="#FFD700"
        />
      </group>
    </Float>
  );
}

function AdvancedFireworks() {
  const particlesRef = useRef<THREE.Points>(null!);

  const [particles] = useState(() => {
    const count = 300; // Reduced particle count for better performance
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const lifetimes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Launch from multiple points
      const launchPoint = Math.floor(Math.random() * 3);
      const baseX = launchPoint === 0 ? -5 : launchPoint === 1 ? 0 : 5;

      positions[i3] = baseX + (Math.random() - 0.5) * 2;
      positions[i3 + 1] = Math.random() * 2;
      positions[i3 + 2] = (Math.random() - 0.5) * 8;

      // Vibrant colors
      const hue = Math.random();
      const color = new THREE.Color().setHSL(hue, 0.9, 0.7);
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      // Explosive velocities
      velocities[i3] = (Math.random() - 0.5) * 0.05;
      velocities[i3 + 1] = Math.random() * 0.08 + 0.02;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.05;

      lifetimes[i] = Math.random() * 100 + 50;
    }

    return { positions, colors, velocities, lifetimes, count };
  });

  useFrame(() => {
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position
        .array as Float32Array;

      for (let i = 0; i < particles.count; i++) {
        const i3 = i * 3;

        // Physics simulation
        positions[i3] += particles.velocities[i3];
        positions[i3 + 1] += particles.velocities[i3 + 1];
        positions[i3 + 2] += particles.velocities[i3 + 2];

        // Gravity
        particles.velocities[i3 + 1] -= 0.001;

        // Reset particles
        particles.lifetimes[i]--;
        if (particles.lifetimes[i] <= 0 || positions[i3 + 1] < -3) {
          const launchPoint = Math.floor(Math.random() * 3);
          const baseX = launchPoint === 0 ? -5 : launchPoint === 1 ? 0 : 5;

          positions[i3] = baseX + (Math.random() - 0.5) * 2;
          positions[i3 + 1] = Math.random() * 2;
          positions[i3 + 2] = (Math.random() - 0.5) * 8;

          particles.velocities[i3] = (Math.random() - 0.5) * 0.05;
          particles.velocities[i3 + 1] = Math.random() * 0.08 + 0.02;
          particles.velocities[i3 + 2] = (Math.random() - 0.5) * 0.05;

          particles.lifetimes[i] = Math.random() * 100 + 50;
        }
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particles.count}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function EnhancedRangoli({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null!);
  const ringsRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.3;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.y = -time * 0.2;
    }
  });

  const colors = ["#FF6B35", "#FFD23F", "#FF1744", "#E91E63"];

  return (
    <group position={position}>
      <group ref={groupRef}>
        {colors.map((color, index) => (
          <Float key={index} speed={1 + index * 0.2} rotationIntensity={0.1}>
            <mesh
              rotation={[-Math.PI / 2, 0, (index * Math.PI) / 6]}
              position={[0, 0.01 * index, 0]}
            >
              <ringGeometry args={[0.3 + index * 0.2, 0.8 + index * 0.3, 12]} />
              <meshStandardMaterial
                color={color}
                transparent
                opacity={0.8 - index * 0.1}
                emissive={color}
                emissiveIntensity={0.1}
              />
            </mesh>
          </Float>
        ))}
      </group>

      <group ref={ringsRef}>
        {Array.from({ length: 6 }, (_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const radius = 1.2;
          return (
            <Float key={i} speed={2} rotationIntensity={0.2}>
              <mesh
                position={[
                  Math.cos(angle) * radius,
                  0.1,
                  Math.sin(angle) * radius,
                ]}
              >
                <boxGeometry args={[0.1, 0.2, 0.1]} />
                <meshStandardMaterial
                  color="#FFD700"
                  metalness={0.6}
                  roughness={0.3}
                />
              </mesh>
            </Float>
          );
        })}
      </group>
    </group>
  );
}

function FloatingElements() {
  const groupRef = useRef<THREE.Group>(null!);

  const elements = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 20,
        Math.random() * 10 + 2,
        (Math.random() - 0.5) * 20,
      ] as [number, number, number],
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      ] as [number, number, number],
      speed: Math.random() * 0.5 + 0.3,
      type: Math.floor(Math.random() * 3),
      scale: Math.random() * 0.5 + 0.5,
    }));
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const element = elements[i];
        child.position.y =
          element.position[1] + Math.sin(time * element.speed + i) * 0.8;
        child.position.x =
          element.position[0] + Math.cos(time * element.speed * 0.5 + i) * 0.3;
        child.rotation.x = element.rotation[0] + time * 0.2;
        child.rotation.y = element.rotation[1] + time * 0.3;
        child.rotation.z = element.rotation[2] + time * 0.1;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {elements.map((element, i) => (
        <Float
          key={i}
          speed={element.speed}
          rotationIntensity={0.3}
          floatIntensity={0.5}
        >
          <mesh position={element.position} scale={element.scale}>
            {element.type === 0 && <planeGeometry args={[0.4, 0.6]} />}
            {element.type === 1 && <planeGeometry args={[0.3, 0.8]} />}
            {element.type === 2 && <sphereGeometry args={[0.05, 6, 6]} />}

            <meshStandardMaterial
              color={
                element.type === 0
                  ? "#FF69B4"
                  : element.type === 1
                  ? "#32CD32"
                  : "#FFD700"
              }
              transparent
              opacity={0.8}
              side={THREE.DoubleSide}
              emissive={element.type === 2 ? "#FFD700" : "#000000"}
              emissiveIntensity={element.type === 2 ? 0.2 : 0}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function CameraController() {
  const { camera } = useThree();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Subtle automatic camera movement
    camera.position.x = Math.sin(time * 0.1) * 2;
    camera.position.z = 8 + Math.cos(time * 0.1) * 2;
    camera.lookAt(0, 2, 0);
  });

  return null;
}

function GlowEffect() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = 0.05 + Math.sin(time * 2) * 0.02;
      material.transparent = true;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 3, 0]}>
      <sphereGeometry args={[15, 16, 16]} />
      <meshBasicMaterial
        color="#FFD700"
        transparent
        opacity={0.05}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      {/* Advanced lighting setup */}
      <Environment preset="night" />
      <ambientLight intensity={0.4} color="#4A148C" />
      <directionalLight
        position={[10, 10, 5]}
        intensity={0.5}
        color="#FFE082"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Enhanced starfield */}
      <Stars
        radius={150}
        depth={80}
        count={5000}
        factor={4}
        saturation={0.3}
        fade
        speed={2}
      />

      {/* Ground plane with reflection */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Enhanced Diyas in multiple formations */}
      {Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 4;
        return (
          <Diya
            key={i}
            position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
            scale={0.7 + Math.random() * 0.4}
          />
        );
      })}

      {/* Inner circle of diyas */}
      {Array.from({ length: 4 }, (_, i) => {
        const angle = (i / 4) * Math.PI * 2;
        const radius = 2;
        return (
          <Diya
            key={`inner-${i}`}
            position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
            scale={0.5 + Math.random() * 0.2}
          />
        );
      })}

      {/* Central magnificent diya */}
      <Diya position={[0, 0, 0]} scale={1.5} />

      {/* Enhanced Rangoli patterns */}
      <EnhancedRangoli position={[0, -0.8, 0]} />
      <EnhancedRangoli position={[5, -0.8, 5]} />
      <EnhancedRangoli position={[-5, -0.8, -5]} />

      {/* Advanced fireworks */}
      <AdvancedFireworks />

      {/* Floating elements */}
      <FloatingElements />

      {/* Custom glow effect */}
      <GlowEffect />

      {/* Enhanced 3D text with glow */}
      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
        <Text
          position={[0, 6, 0]}
          fontSize={1.5}
          color="#FFD700"
          anchorX="center"
          anchorY="middle"
        >
          शुभ दीपावली
        </Text>
      </Float>

      <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.15}>
        <Text
          position={[0, 4.5, 0]}
          fontSize={0.8}
          color="#FF6B35"
          anchorX="center"
          anchorY="middle"
        >
          Happy Diwali
        </Text>
      </Float>

      <Float speed={0.8} rotationIntensity={0.05} floatIntensity={0.1}>
        <Text
          position={[0, 3.5, 0]}
          fontSize={0.5}
          color="#FFE082"
          anchorX="center"
          anchorY="middle"
          // font="/fonts/Geist-Regular.ttf"
        >
          Festival of Lights & Joy
        </Text>
      </Float>

      {/* Camera controller */}
      <CameraController />
    </>
  );
}

export default function Diwali3DScene() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowControls(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full h-screen relative bg-gradient-to-b from-purple-900 via-indigo-900 to-black overflow-hidden">
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black z-10">
          <div className="text-center">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent border-t-yellow-400 border-r-orange-400 mx-auto mb-6"></div>
              <div className="absolute inset-0 animate-ping rounded-full h-16 w-16 border-2 border-yellow-400 opacity-20"></div>
            </div>
            <h2 className="text-2xl font-bold text-yellow-400 mb-2">
              🪔 Loading Diwali Magic
            </h2>
            <p className="text-orange-300 animate-pulse">
              Preparing the Festival of Lights...
            </p>
          </div>
        </div>
      )}

      {/* Enhanced 3D Canvas */}
      <Canvas
        camera={{ position: [0, 8, 10], fov: 65 }}
        onCreated={() => setIsLoaded(true)}
        className="w-full h-full"
        shadows
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <Scene />
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={3}
          maxDistance={25}
          minPolarAngle={Math.PI / 8}
          maxPolarAngle={Math.PI / 2.2}
          autoRotate={false}
          autoRotateSpeed={0.5}
        />
      </Canvas>

      {showControls && (
        <div className="absolute top-6 left-6 z-20 animate-fade-in">
          <div className="bg-black backdrop-blur-lg rounded-2xl p-6 border border-yellow-400/50 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-3xl">🪔</div>
              <div>
                <h1 className="text-2xl font-bold text-yellow-400">
                  Diwali 3D Experience
                </h1>
                <p className="text-orange-300 text-sm">
                  Interactive Festival Celebration
                </p>
              </div>
            </div>
            <div className="space-y-2 text-sm text-yellow-200">
              <p> Drag to rotate • Scroll to zoom</p>
              <p> Touch & drag on mobile</p>
              <p>Watch the magical animations ✨</p>
            </div>
          </div>
        </div>
      )}

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
        <div className="bg-black backdrop-blur-lg rounded-full px-8 py-3 border border-yellow-400/60">
          <p className="text-yellow-300 text-center font-medium text-xs">
            ✨ May this Diwali bring joy, prosperity, and endless happiness ✨
          </p>
        </div>
      </div>
    </div>
  );
}
