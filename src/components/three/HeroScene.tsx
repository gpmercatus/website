import { Environment, Float, Lightformer, MeshDistortMaterial, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import type { Group, Points } from "three";

const GOLD = "#f0b429" as const;
const INK = "#141414" as const;

/** Slow, cursor-following rotation of the whole composition. */
function ParallaxRig({ children }: { children: ReactNode }) {
  const group = useRef<Group>(null);
  const target = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const k = Math.min(1, delta * 2.6);
    g.rotation.y += (target.current.x * 0.3 - g.rotation.y) * k;
    g.rotation.x += (target.current.y * 0.16 - g.rotation.x) * k;
  });

  return <group ref={group}>{children}</group>;
}

/** Constant slow spin so the scene never feels frozen. */
function AutoRotate({ children }: { children: ReactNode }) {
  const group = useRef<Group>(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.055;
  });
  return <group ref={group}>{children}</group>;
}

/** Central golden orb with a living, distorted surface. */
function CoreOrb() {
  return (
    <Float speed={1.5} rotationIntensity={0.45} floatIntensity={0.9}>
      <mesh>
        <sphereGeometry args={[1.22, 96, 96]} />
        <MeshDistortMaterial color={GOLD} distort={0.34} speed={1.7} roughness={0.16} metalness={0.32} />
      </mesh>
    </Float>
  );
}

type OrbitRingProps = {
  radius: number;
  tube: number;
  color: string;
  tilt: [number, number, number];
  speed: number;
  satelliteColor: string;
  satelliteSize?: number;
};

/** Tilted orbit ring with a small satellite travelling along it. */
function OrbitRing({ radius, tube, color, tilt, speed, satelliteColor, satelliteSize = 0.09 }: OrbitRingProps) {
  const spin = useRef<Group>(null);
  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.z += delta * speed;
  });

  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, tube, 16, 128]} />
        <meshStandardMaterial color={color} metalness={0.55} roughness={0.3} />
      </mesh>
      <group ref={spin}>
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[satelliteSize, 24, 24]} />
          <meshStandardMaterial color={satelliteColor} metalness={0.5} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

/** Sparse constellation of dark particles around the composition. */
function ParticleShell() {
  const ref = useRef<Points>(null);

  const positions = useMemo(() => {
    const count = 150;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 1.15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={INK} size={0.028} sizeAttenuation transparent opacity={0.4} depthWrite={false} />
    </points>
  );
}

/** Small floating accent shapes: golden cube, ink sphere, wireframe icosahedron. */
function Accents() {
  return (
    <>
      <Float speed={2} rotationIntensity={1.2} floatIntensity={1.6}>
        <RoundedBox args={[0.5, 0.5, 0.5]} radius={0.09} smoothness={4} position={[-2.3, 1.15, 0.4]} rotation={[0.4, 0.7, 0.2]}>
          <meshStandardMaterial color={GOLD} metalness={0.35} roughness={0.25} />
        </RoundedBox>
      </Float>
      <Float speed={1.7} rotationIntensity={0.8} floatIntensity={1.2}>
        <mesh position={[2.35, -1.05, 0.5]}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial color={INK} metalness={0.7} roughness={0.18} />
        </mesh>
      </Float>
      <Float speed={2.4} rotationIntensity={1.4} floatIntensity={1.4}>
        <mesh position={[1.75, 1.55, -0.6]}>
          <icosahedronGeometry args={[0.42, 0]} />
          <meshBasicMaterial wireframe color={INK} transparent opacity={0.35} />
        </mesh>
      </Float>
    </>
  );
}

type HeroSceneProps = {
  /** Render loop runs only while the hero is on screen. */
  active?: boolean;
  onReady?: () => void;
};

/**
 * Brand 3D composition for the homepage hero: a living golden orb wrapped in
 * orbit rings, satellites and a particle constellation. Transparent background
 * so the aurora backdrop shows through.
 */
export default function HeroScene({ active = true, onReady }: HeroSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.2, 7], fov: 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={() => onReady?.()}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} />

      <ParallaxRig>
        <AutoRotate>
          <CoreOrb />
          <OrbitRing radius={2.15} tube={0.035} color={INK} tilt={[1.15, 0.35, 0]} speed={0.35} satelliteColor={GOLD} />
          <OrbitRing radius={2.55} tube={0.02} color={GOLD} tilt={[1.35, -0.4, 0.2]} speed={-0.22} satelliteColor={INK} satelliteSize={0.07} />
          <ParticleShell />
          <Accents />
        </AutoRotate>
      </ParallaxRig>

      <Environment resolution={64}>
        <Lightformer position={[0, 4, 3]} scale={[7, 3, 1]} intensity={2.2} color="#ffffff" />
        <Lightformer position={[-4, -1, -3]} scale={[4, 2, 1]} intensity={1.4} color="#ffd75e" />
        <Lightformer position={[4, 1, 2]} scale={[3, 3, 1]} intensity={1} color="#fff7df" />
      </Environment>
    </Canvas>
  );
}
