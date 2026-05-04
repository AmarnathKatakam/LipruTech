import { useRef, useMemo, useCallback, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 120;
const ORB_COUNT = 5;

function Particles() {
  const mesh = useRef<THREE.Points>(null);
  const { viewport } = useThree();

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const sz = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * viewport.width * 2.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * viewport.height * 2.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
      sz[i] = Math.random() * 2 + 0.5;
    }
    return [pos, sz];
  }, [viewport.width, viewport.height]);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime() * 0.15;
    const geo = mesh.current.geometry;
    const posAttr = geo.getAttribute("position");
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3;
      posAttr.array[ix + 1] += Math.sin(t + i * 0.5) * 0.003;
      posAttr.array[ix] += Math.cos(t + i * 0.3) * 0.002;
    }
    posAttr.needsUpdate = true;
    mesh.current.rotation.z = t * 0.05;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={2.5}
        color="#8b5cf6"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function GlowOrb({ position, color, scale }: { position: [number, number, number]; color: string; scale: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime();
    mesh.current.position.y = position[1] + Math.sin(t * 0.4 + offset) * 0.8;
    mesh.current.position.x = position[0] + Math.cos(t * 0.3 + offset) * 0.5;
    mesh.current.scale.setScalar(scale + Math.sin(t * 0.6 + offset) * 0.15);
  });

  return (
    <mesh ref={mesh} position={position}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshBasicMaterial color={color} transparent opacity={0.12} />
    </mesh>
  );
}

function MouseFollower() {
  const light = useRef<THREE.PointLight>(null);
  const { viewport } = useThree();

  const handlePointerMove = useCallback(
    (e: { clientX: number; clientY: number }) => {
      if (!light.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * viewport.width;
      const y = -(e.clientY / window.innerHeight - 0.5) * viewport.height;
      light.current.position.x += (x - light.current.position.x) * 0.05;
      light.current.position.y += (y - light.current.position.y) * 0.05;
    },
    [viewport]
  );

  useEffect(() => {
    window.addEventListener("mousemove", handlePointerMove);
    return () => window.removeEventListener("mousemove", handlePointerMove);
  }, [handlePointerMove]);

  return <pointLight ref={light} position={[0, 0, 3]} intensity={2} color="#a78bfa" distance={12} />;
}

function GridPlane() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    (mesh.current.material as THREE.ShaderMaterial).uniforms.uTime.value = clock.getElapsedTime();
  });

  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          varying vec2 vUv;
          void main() {
            vec2 grid = fract(vUv * 20.0);
            float line = step(0.96, grid.x) + step(0.96, grid.y);
            float fade = 1.0 - length(vUv - 0.5) * 1.5;
            fade = clamp(fade, 0.0, 1.0);
            float pulse = 0.5 + 0.5 * sin(uTime * 0.5 + vUv.y * 6.0);
            gl_FragColor = vec4(0.55, 0.36, 0.96, line * fade * pulse * 0.08);
          }
        `,
      }),
    []
  );

  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -3, -2]} material={shaderMaterial}>
      <planeGeometry args={[30, 30, 1, 1]} />
    </mesh>
  );
}

function Scene() {
  const orbs = useMemo(
    () => [
      { position: [-3, 1.5, -1] as [number, number, number], color: "#8b5cf6", scale: 1.2 },
      { position: [3.5, -1, -2] as [number, number, number], color: "#3b82f6", scale: 1.5 },
      { position: [-1.5, -2, -1.5] as [number, number, number], color: "#6366f1", scale: 0.9 },
      { position: [2, 2.5, -1] as [number, number, number], color: "#a78bfa", scale: 1.1 },
      { position: [0, 0, -3] as [number, number, number], color: "#818cf8", scale: 1.8 },
    ],
    []
  );

  return (
    <>
      <ambientLight intensity={0.3} />
      <Particles />
      {orbs.map((orb, i) => (
        <GlowOrb key={i} {...orb} />
      ))}
      <GridPlane />
      <MouseFollower />
    </>
  );
}

const HeroBackground = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  if (isMobile) {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full filter blur-3xl animate-blob" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/15 rounded-full filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-glow/10 rounded-full filter blur-3xl animate-blob animation-delay-4000" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};

export default HeroBackground;
