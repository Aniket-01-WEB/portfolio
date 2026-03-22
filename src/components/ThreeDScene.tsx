import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Environment, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

// Animated Geometric Cube
function AnimatedCube({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial 
          color={color} 
          metalness={0.8} 
          roughness={0.2}
          wireframe={false}
        />
      </mesh>
    </Float>
  )
}

// Animated Sphere with distortion
function AnimatedSphere({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.2
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <MeshDistortMaterial 
          color={color}
          metalness={0.9}
          roughness={0.1}
          distort={0.3}
          speed={2}
        />
      </mesh>
    </Float>
  )
}

// Animated Torus
function AnimatedTorus({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <torusGeometry args={[0.6, 0.2, 16, 100]} />
        <meshStandardMaterial 
          color={color}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
    </Float>
  )
}

// Interactive Octahedron
function AnimatedOctahedron({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.4
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float speed={2.5} rotationIntensity={0.8} floatIntensity={1.2}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <octahedronGeometry args={[0.7]} />
        <meshStandardMaterial 
          color={color}
          metalness={0.6}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  )
}

// Icosahedron
function AnimatedIcosahedron({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.25
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.35
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[0.6]} />
        <meshStandardMaterial 
          color={color}
          metalness={0.8}
          roughness={0.15}
        />
      </mesh>
    </Float>
  )
}

// Mouse-following particle group
function MouseParticles() {
  const { mouse } = useThree()
  const particlesRef = useRef<THREE.Points>(null)
  
  const particleCount = 100
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return pos
  }, [])

  useFrame(() => {
    if (particlesRef.current) {
      particlesRef.current.rotation.x = mouse.y * 0.5
      particlesRef.current.rotation.y = mouse.x * 0.5
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00F0FF"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  )
}

// Main Scene Component
function Scene() {
  return (
    <>
      {/* Ambient and point lights */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00F0FF" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8B5CF6" />
      <spotLight 
        position={[0, 10, 0]} 
        angle={0.3} 
        penumbra={1} 
        intensity={1} 
        color="#00F0FF"
      />

      {/* 3D Geometric Shapes matching the new palette */}
      <AnimatedCube position={[-3, 1, -2]} color="#00F0FF" scale={0.6} />
      <AnimatedCube position={[3.5, -1, -3]} color="#8B5CF6" scale={0.5} />
      
      <AnimatedSphere position={[2, 2, -4]} color="#FF006E" scale={0.7} />
      <AnimatedSphere position={[-2.5, -2, -2]} color="#39FF14" scale={0.5} />
      
      <AnimatedTorus position={[3, 0, -5]} color="#00F0FF" scale={0.6} />
      <AnimatedTorus position={[-3.5, 1.5, -3]} color="#8B5CF6" scale={0.5} />
      
      <AnimatedOctahedron position={[0, -2.5, -4]} color="#FF006E" scale={0.6} />
      <AnimatedOctahedron position={[-1.5, 2.5, -3]} color="#39FF14" scale={0.4} />
      
      <AnimatedIcosahedron position={[2.5, -2, -2]} color="#00F0FF" scale={0.5} />
      <AnimatedIcosahedron position={[-3, -0.5, -4]} color="#8B5CF6" scale={0.4} />

      {/* Sparkles */}
      <Sparkles 
        count={50} 
        scale={10} 
        size={2} 
        speed={0.4} 
        color="#00F0FF"
      />

      {/* Mouse reactive particles */}
      <MouseParticles />

      {/* Environment for reflections */}
      <Environment preset="city" />
    </>
  )
}

// Main ThreeDScene Component
const ThreeDScene = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}

export default ThreeDScene
