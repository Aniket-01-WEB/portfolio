import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function StarField() {
  const ref = useRef<THREE.Points>(null);
  
  // Create random points for a denser floating dust/particle effect in the foreground
  const [sphere] = useState(() => {
    const positions = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      const r = 20 * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  });

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 30;
      ref.current.rotation.y -= delta / 40;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00F0FF"
          size={0.03}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      {/* Background deeper stars */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={1} fade speed={1} />
    </group>
  );
}

// Global cyber grid overlay applied via CSS
export default function CyberBackground() {
  return (
    <div className="fixed inset-0 z-0 bg-background overflow-hidden">
      {/* 3D Canvas Context */}
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} style={{ position: 'absolute', top: 0, left: 0, zIndex: 1 }}>
        <fog attach="fog" args={["#050510", 10, 30]} />
        <StarField />
      </Canvas>
      
      {/* Scanline and Grid overlays */}
      <div className="absolute inset-0 z-10 scanline-overlay pointer-events-none opacity-40"></div>
      <div className="absolute inset-0 z-10 cyber-grid pointer-events-none opacity-20"></div>
      
      {/* Bottom neon glow gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[rgba(0,240,255,0.05)] to-transparent z-10 pointer-events-none"></div>
    </div>
  );
}
