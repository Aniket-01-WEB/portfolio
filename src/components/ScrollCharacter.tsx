import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import { Avatar3D } from './Avatar3D';

export default function ScrollCharacter() {
  const { scrollYProgress } = useScroll();
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Using a slightly larger size for the 3D container
  const characterSize = 140; 
  const maxX = windowSize.width - characterSize;
  const maxY = windowSize.height - characterSize;

  const x = useTransform(scrollYProgress, [0, 1], [0, maxX]);

  const y = useTransform(scrollYProgress, (p) => {
    const progress = Math.max(0, Math.min(1, p));
    return maxY * Math.pow(1 - progress, 2);
  });

  const rotate = useTransform(scrollYProgress, (p) => {
    const progress = Math.max(0, Math.min(1, p));
    const dy = -2 * maxY * (1 - progress); 
    const dx = maxX;
    
    if (dx === 0) return 0;
    
    // Calculates angle the trajectory is making
    const angleRad = Math.atan2(dy, dx);
    const angleDeg = angleRad * (180 / Math.PI);
    
    // Smooth tilt to face direction
    return angleDeg * 0.3; 
  });

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || windowSize.width === 0) return null;

  return (
    <motion.div
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        x,
        y,
        rotate,
        zIndex: 50,
        pointerEvents: 'none',
        width: characterSize,
        height: characterSize,
      }}
      className="drop-shadow-2xl"
    >
      <Canvas camera={{ position: [0, 1, 6], fov: 45 }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} />
        <Suspense fallback={null}>
            <Avatar3D />
            <Environment preset="city" />
            <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={5} blur={2.5} far={4} />
        </Suspense>
      </Canvas>
    </motion.div>
  );
}
