import { useRef, useMemo, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars, Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

/* ─── Holographic Wireframe Cube ──────────────────────────────── */
function HoloCube({
  size = 1,
  color = '#00F0FF',
  speed = 0.3,
  dir = 1,
  opacity = 0.5,
  glitchColor,
}: {
  size?: number
  color?: string
  speed?: number
  dir?: number
  opacity?: number
  glitchColor?: string
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const matRef = useRef<THREE.MeshStandardMaterial>(null)
  const baseColor = useMemo(() => new THREE.Color(color), [color])
  const altColor = useMemo(() => new THREE.Color(glitchColor || color), [glitchColor, color])

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * speed * dir * 0.6
      meshRef.current.rotation.y += delta * speed * dir
      meshRef.current.rotation.z += delta * speed * dir * 0.2
    }
    // Glitch color shift
    if (matRef.current && glitchColor) {
      const t = state.clock.elapsedTime
      const glitch = Math.sin(t * 8) > 0.85 ? 1 : 0
      matRef.current.color.lerpColors(baseColor, altColor, glitch)
      matRef.current.emissive.lerpColors(baseColor, altColor, glitch)
    }
  })

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial
        ref={matRef}
        color={color}
        wireframe
        transparent
        opacity={opacity}
        emissive={color}
        emissiveIntensity={0.5}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

/* ─── Pulsing White Orb ───────────────────────────────────────── */
function PulsingOrb() {
  const meshRef = useRef<THREE.Mesh>(null)
  const lightRef = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const pulse = 1 + Math.sin(t * 1.8) * 0.25
    if (meshRef.current) meshRef.current.scale.setScalar(pulse)
    if (lightRef.current) lightRef.current.intensity = 2 + Math.sin(t * 1.8) * 1.5
  })

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
      <pointLight ref={lightRef} color="#ffffff" intensity={3} distance={6} decay={2} />
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <MeshDistortMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={3}
          distort={0.25}
          speed={5}
          transparent
          opacity={0.95}
        />
      </mesh>
      {/* Outer bloom halo */}
      <mesh>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshBasicMaterial
          color="#00F0FF"
          transparent
          opacity={0.05}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshBasicMaterial
          color="#8B5CF6"
          transparent
          opacity={0.02}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </Float>
  )
}

/* ─── Anamorphic Lens Flares (vertical light streaks) ─────────── */
function AnamorphicFlares() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.08) * 0.15
      // Subtle breathing scale
      const breath = 1 + Math.sin(state.clock.elapsedTime * 0.4) * 0.05
      groupRef.current.scale.setScalar(breath)
    }
  })

  const flares = useMemo(
    () =>
      Array.from({ length: 10 }, () => ({
        x: (Math.random() - 0.5) * 12,
        z: (Math.random() - 0.5) * 6 - 3,
        height: 8 + Math.random() * 12,
        opacity: 0.015 + Math.random() * 0.03,
        color: Math.random() > 0.6 ? '#8B5CF6' : '#00F0FF',
        width: 0.01 + Math.random() * 0.025,
      })),
    [],
  )

  return (
    <group ref={groupRef}>
      {flares.map((f, i) => (
        <mesh key={i} position={[f.x, 0, f.z]}>
          <planeGeometry args={[f.width, f.height]} />
          <meshBasicMaterial
            color={f.color}
            transparent
            opacity={f.opacity}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ─── Bokeh Particles (large soft circles) ────────────────────── */
function BokehParticles({ count = 30 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null)

  const { positions, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const sz = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2
      sz[i] = 0.08 + Math.random() * 0.2
    }
    return { positions: pos, sizes: sz }
  }, [count])

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02
      pointsRef.current.rotation.x += delta * 0.01
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-size" count={count} array={sizes} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        color="#00F0FF"
        transparent
        opacity={0.15}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

/* ─── Digital Dust (tiny fast particles) ──────────────────────── */
function DigitalDust({ count = 80 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1
    }
    return pos
  }, [count])

  useFrame((state) => {
    if (pointsRef.current) {
      const arr = pointsRef.current.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < count; i++) {
        arr[i * 3 + 1] += Math.sin(state.clock.elapsedTime + i) * 0.001
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.03
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#ffffff"
        transparent
        opacity={0.4}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

/* ─── Orbital Ring Particles ──────────────────────────────────── */
function OrbitalRing({ radius = 2, count = 60, color = '#8B5CF6' }: { radius?: number; count?: number; color?: string }) {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const r = radius + (Math.random() - 0.5) * 0.4
      pos[i * 3] = Math.cos(angle) * r
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.3
      pos[i * 3 + 2] = Math.sin(angle) * r
    }
    return pos
  }, [count, radius])

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.35
      pointsRef.current.rotation.x += delta * 0.05
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color={color}
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

/* ─── Post-processing style fog plane ─────────────────────────── */
function AtmosphericFog() {
  return (
    <>
      {/* Bottom gradient fog */}
      <mesh position={[0, -3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshBasicMaterial color="#050510" transparent opacity={0.6} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      {/* Top gradient fog */}
      <mesh position={[0, 3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshBasicMaterial color="#050510" transparent opacity={0.4} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </>
  )
}

/* ─── Camera subtle drift ─────────────────────────────────────── */
function CameraDrift() {
  const { camera } = useThree()
  useFrame((state) => {
    const t = state.clock.elapsedTime
    camera.position.x = Math.sin(t * 0.15) * 0.3
    camera.position.y = 0.5 + Math.sin(t * 0.2) * 0.15
    camera.lookAt(0, 0, 0)
  })
  return null
}

/* ─── Main 3D Scene ───────────────────────────────────────────── */
function CinematicScene() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.06
    }
  })

  return (
    <>
      {/* Scene-wide fog */}
      <fog attach="fog" args={['#050510', 6, 18]} />

      {/* Lighting */}
      <ambientLight intensity={0.08} />
      <pointLight position={[0, 0, 0]} intensity={1.5} color="#ffffff" distance={6} decay={2} />
      <pointLight position={[4, 3, 3]} intensity={0.6} color="#00F0FF" distance={12} />
      <pointLight position={[-4, -2, -4]} intensity={0.4} color="#8B5CF6" distance={12} />
      <pointLight position={[0, -3, 2]} intensity={0.3} color="#FF006E" distance={8} />

      {/* Deep space */}
      <Stars radius={100} depth={80} count={4000} factor={5} saturation={0.1} fade speed={0.3} />

      {/* Camera drift */}
      <CameraDrift />

      {/* Atmospheric elements */}
      <AnamorphicFlares />
      <BokehParticles count={35} />
      <DigitalDust count={100} />
      <AtmosphericFog />

      {/* Sparkle dust near center */}
      <Sparkles count={40} scale={5} size={1.5} speed={0.3} color="#00F0FF" opacity={0.3} />

      {/* Main holographic construct */}
      <group ref={groupRef}>
        {/* Outer cube — cyan, slow */}
        <HoloCube size={2.8} color="#00F0FF" speed={0.15} dir={1} opacity={0.2} glitchColor="#FF006E" />

        {/* Middle cube — electric blue, counter-rotating */}
        <HoloCube size={2.1} color="#4488FF" speed={0.25} dir={-1} opacity={0.3} glitchColor="#00F0FF" />

        {/* Inner cube — magenta, faster */}
        <HoloCube size={1.4} color="#FF006E" speed={0.4} dir={1} opacity={0.35} glitchColor="#8B5CF6" />

        {/* Innermost cube — violet, fast counter-rotate */}
        <HoloCube size={0.8} color="#8B5CF6" speed={0.55} dir={-1} opacity={0.3} glitchColor="#FF006E" />

        {/* Central pulsing white orb */}
        <PulsingOrb />

        {/* Orbital particle rings */}
        <OrbitalRing radius={2.2} count={70} color="#00F0FF" />
        <OrbitalRing radius={1.6} count={45} color="#8B5CF6" />
      </group>
    </>
  )
}

/* ─── Progress Bar ────────────────────────────────────────────── */
function ProgressBar() {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.8 }}
      animate={{ opacity: 1, scaleX: 1 }}
      transition={{ delay: 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="w-56 mt-4"
    >
      <div className="h-[1.5px] w-full bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #00F0FF 0%, #8B5CF6 50%, #FF006E 100%)',
            boxShadow: '0 0 12px rgba(0,240,255,0.5), 0 0 30px rgba(0,240,255,0.2)',
          }}
        />
      </div>
    </motion.div>
  )
}

/* ─── Main Loading Component ──────────────────────────────────── */
const Loading = () => {
  return (
    <div className="min-h-screen bg-[#050510] flex items-center justify-center relative overflow-hidden">
      {/* Full-screen 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0.5, 4.5], fov: 45 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.2,
          }}
          style={{ background: '#050510' }}
        >
          <Suspense fallback={null}>
            <CinematicScene />
          </Suspense>
        </Canvas>
      </div>

      {/* Radial center glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 40% 50% at center, rgba(0,240,255,0.07) 0%, rgba(139,92,246,0.04) 25%, transparent 55%)',
        }}
      />

      {/* Scanline overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.008) 2px, rgba(0,240,255,0.008) 4px)',
        }}
      />

      {/* Foreground text content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.05 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center relative z-10 pointer-events-none"
      >
        {/* Logo — "ANIKET DUTTA" */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, filter: 'blur(16px)', y: -30 }}
          animate={{ scale: 1, opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-44"
        >
          <h1
            className="text-5xl md:text-6xl font-display font-bold tracking-[0.15em] text-center"
            style={{
              background: 'linear-gradient(135deg, #00F0FF 0%, #66FFFF 40%, #00F0FF 60%, #88DDFF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 20px rgba(0,240,255,0.6)) drop-shadow(0 0 60px rgba(0,240,255,0.3)) drop-shadow(0 0 100px rgba(0,240,255,0.15))',
            }}
          >
            ANIKET DUTTA
          </h1>
        </motion.div>

        {/* Initializing text + progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-3"
        >
          <div className="flex items-center gap-2.5">
            <span
              className="text-[11px] font-mono tracking-[0.35em] uppercase"
              style={{
                color: 'rgba(0,240,255,0.5)',
                textShadow: '0 0 10px rgba(0,240,255,0.3)',
              }}
            >
              Initializing
            </span>
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              className="text-xs font-mono"
              style={{
                color: '#00F0FF',
                textShadow: '0 0 8px #00F0FF',
              }}
            >
              ▊
            </motion.span>
          </div>

          <ProgressBar />
        </motion.div>
      </motion.div>

      {/* Heavy vignette for cinematic feel */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 65% at center, transparent 30%, rgba(5,5,16,0.6) 65%, rgba(5,5,16,0.95) 100%)',
        }}
      />
    </div>
  )
}

export default Loading
