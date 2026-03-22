import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sphere, Cylinder, Cone, Torus } from '@react-three/drei';
import * as THREE from 'three';

export function Avatar3D() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating and breathing animation
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  const skinColor = "#e3b59b"; // Warm skin tone
  const hairColor = "#1a1a1a"; // Dark hair
  const blouseColor = "#e91e63"; // Bright pink top
  const sareeColor = "#0b1d2e"; // Dark blue saree drape
  const earringColor = "#e0e0e0"; // Silver big Jhumkas
  
  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5} floatingRange={[-0.1, 0.1]}>
      <group ref={groupRef} dispose={null} scale={1.2} position={[0, -0.4, 0]}>
        
        {/* Head */}
        <Sphere args={[0.45, 32, 32]} position={[0, 1.2, 0]}>
          <meshStandardMaterial color={skinColor} roughness={0.4} />
        </Sphere>
        
        {/* Face Details */}
        {/* Eyes */}
        <Sphere args={[0.04, 16, 16]} position={[-0.15, 1.25, 0.41]}>
          <meshBasicMaterial color="#000000" />
        </Sphere>
        <Sphere args={[0.04, 16, 16]} position={[0.15, 1.25, 0.41]}>
          <meshBasicMaterial color="#000000" />
        </Sphere>
        {/* Smile */}
        <Torus args={[0.1, 0.02, 16, 32, Math.PI]} position={[0, 1.15, 0.43]} rotation={[0, 0, Math.PI]}>
           <meshBasicMaterial color="#8b0000" />
        </Torus>
        {/* Bindi (forehead dot) */}
        <Sphere args={[0.03, 16, 16]} position={[0, 1.35, 0.43]}>
          <meshBasicMaterial color="#8b0000" />
        </Sphere>
        
        {/* Hair */}
        <Sphere args={[0.5, 32, 32]} position={[0, 1.3, -0.1]} scale={[1, 0.9, 1.1]}>
          <meshStandardMaterial color={hairColor} roughness={0.9} />
        </Sphere>
        {/* Flowing Hair back */}
        <Cylinder args={[0.4, 0.45, 0.8, 32]} position={[0, 0.8, -0.25]} rotation={[0.1, 0, 0]}>
          <meshStandardMaterial color={hairColor} roughness={0.9} />
        </Cylinder>

        {/* Earrings (Big Jhumkas) */}
        {/* Left Earring */}
        <group position={[-0.5, 1.0, 0]}>
           {/* Top stud */}
           <Sphere args={[0.06, 16, 16]} position={[0, 0.1, 0]}>
             <meshStandardMaterial color={earringColor} metalness={0.8} roughness={0.2} />
           </Sphere>
           {/* Bell/Cone main Jhumka body */}
           <Cone args={[0.15, 0.25, 16]} position={[0, -0.1, 0]}>
             <meshStandardMaterial color={earringColor} metalness={0.6} roughness={0.2} />
           </Cone>
        </group>
        {/* Right Earring */}
        <group position={[0.5, 1.0, 0]}>
           <Sphere args={[0.06, 16, 16]} position={[0, 0.1, 0]}>
             <meshStandardMaterial color={earringColor} metalness={0.8} roughness={0.2} />
           </Sphere>
           <Cone args={[0.15, 0.25, 16]} position={[0, -0.1, 0]}>
             <meshStandardMaterial color={earringColor} metalness={0.6} roughness={0.2} />
           </Cone>
        </group>

        {/* Neck */}
        <Cylinder args={[0.15, 0.18, 0.2, 16]} position={[0, 0.85, 0]}>
           <meshStandardMaterial color={skinColor} roughness={0.4} />
        </Cylinder>

        {/* Body / Torso (Pink blouse) */}
        <Cylinder args={[0.3, 0.35, 0.6, 32]} position={[0, 0.5, 0]}>
          <meshStandardMaterial color={blouseColor} roughness={0.7} />
        </Cylinder>

        {/* Saree Drape Covering Left Shoulder */}
        {/* Scaled sphere overlapping the shoulder */}
        <Sphere args={[0.4, 32, 32]} position={[0.2, 0.5, 0.1]} scale={[1, 1.2, 0.6]} rotation={[0, 0, -0.3]}>
           <meshStandardMaterial color={sareeColor} roughness={0.9} />
        </Sphere>

        {/* Lower Body Saree Wrapping */}
        <Cylinder args={[0.36, 0.45, 0.8, 32]} position={[0, -0.2, 0]}>
          <meshStandardMaterial color={sareeColor} roughness={0.9} />
        </Cylinder>

        {/* Arms */}
        {/* Right Arm (Viewing Left) */}
        <group position={[-0.4, 0.6, 0]} rotation={[0, 0, 0.4]}>
           {/* Sleeve (Pink) */}
           <Cylinder args={[0.1, 0.09, 0.3, 16]} position={[0, -0.15, 0]}>
              <meshStandardMaterial color={blouseColor} roughness={0.7} />
           </Cylinder>
           {/* Skin / Lower Arm */}
           <Cylinder args={[0.08, 0.06, 0.4, 16]} position={[0, -0.5, 0]}>
              <meshStandardMaterial color={skinColor} roughness={0.4} />
           </Cylinder>
           {/* Hand */}
           <Sphere args={[0.07, 16, 16]} position={[0, -0.7, 0]}>
              <meshStandardMaterial color={skinColor} roughness={0.4} />
           </Sphere>
        </group>
        
        {/* Left Arm (Viewing Right) covered partly by Saree pallu */}
        <group position={[0.4, 0.6, 0]} rotation={[0, 0, -0.3]}>
           {/* Saree drape covering shoulder/arm */}
           <Cylinder args={[0.12, 0.1, 0.3, 16]} position={[0, -0.15, 0]}>
              <meshStandardMaterial color={sareeColor} roughness={0.9} />
           </Cylinder>
           {/* Skin / Lower Arm */}
           <Cylinder args={[0.08, 0.06, 0.4, 16]} position={[0, -0.5, 0]}>
              <meshStandardMaterial color={skinColor} roughness={0.4} />
           </Cylinder>
           {/* Hand */}
           <Sphere args={[0.07, 16, 16]} position={[0, -0.7, 0]}>
              <meshStandardMaterial color={skinColor} roughness={0.4} />
           </Sphere>
        </group>

      </group>
    </Float>
  );
}
