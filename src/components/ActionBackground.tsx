import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion'

const ActionBackground = () => {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const { scrollY } = useScroll()

  const springConfig = { damping: 50, stiffness: 80, mass: 1.2 }
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  const orb1Y = useTransform(scrollY, [0, 3000], [0, -400])
  const orb2Y = useTransform(scrollY, [0, 3000], [0, 300])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      const x = (e.clientX / innerWidth - 0.5) * 30
      const y = (e.clientY / innerHeight - 0.5) * 30
      mouseX.set(x)
      mouseY.set(y)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  // Stars
  const stars = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    duration: Math.random() * 4 + 2,
    delay: Math.random() * 3,
  }))

  // Data stream particles
  const dataStreams = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    duration: Math.random() * 6 + 4,
    delay: Math.random() * 5,
    height: Math.random() * 80 + 40,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Deep space gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#050520] to-background" />

      {/* Cyber grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,240,255,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,240,255,0.4) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Perspective grid floor */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[40vh] opacity-[0.04]"
        style={{
          background: `
            linear-gradient(rgba(0,240,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,240,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'bottom center',
        }}
      />

      {/* Animated gradient orbs with mouse parallax */}
      <motion.div
        style={{ x: springX, y: springY }}
        className="absolute inset-0"
      >
        <motion.div
          style={{ y: orb1Y }}
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.08, 0.14, 0.08],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-[200px] -left-[200px] w-[700px] h-[700px] bg-gradient-to-r from-accent/20 via-neon-violet/10 to-transparent rounded-full blur-[150px] will-change-transform"
        />

        <motion.div
          style={{ y: orb2Y }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.06, 0.11, 0.06],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-[200px] -right-[200px] w-[600px] h-[600px] bg-gradient-to-l from-neon-magenta/15 via-neon-violet/10 to-transparent rounded-full blur-[130px] will-change-transform"
        />

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.04, 0.07, 0.04],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-r from-accent/10 via-neon-violet/5 to-neon-magenta/5 rounded-full blur-[100px] will-change-transform"
        />
      </motion.div>

      {/* Starfield */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          animate={{
            opacity: [0.15, 0.7, 0.15],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
        />
      ))}

      {/* Falling data streams */}
      {dataStreams.map((stream) => (
        <motion.div
          key={stream.id}
          animate={{
            y: ['-10%', '110%'],
            opacity: [0, 0.4, 0.4, 0],
          }}
          transition={{
            duration: stream.duration,
            repeat: Infinity,
            delay: stream.delay,
            ease: 'linear',
          }}
          className="absolute w-px"
          style={{
            left: `${stream.x}%`,
            height: stream.height,
            background: 'linear-gradient(to bottom, transparent, rgba(0,240,255,0.3), transparent)',
          }}
        />
      ))}

      {/* Floating hexagons */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`hex-${i}`}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 60, 0],
            opacity: [0.02, 0.06, 0.02],
          }}
          transition={{
            duration: 10 + i * 3,
            repeat: Infinity,
            delay: i * 2,
            ease: 'easeInOut',
          }}
          className="absolute"
          style={{
            left: `${15 + i * 18}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
        >
          <svg width={60 + i * 15} height={60 + i * 15} viewBox="0 0 100 100">
            <polygon
              points="50,2 93,25 93,75 50,98 7,75 7,25"
              fill="none"
              stroke="rgba(0,240,255,0.15)"
              strokeWidth="1"
            />
          </svg>
        </motion.div>
      ))}

      {/* Horizontal scan line */}
      <motion.div
        animate={{ top: ['0%', '100%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="absolute left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.15), transparent)',
        }}
      />

      {/* Noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.012]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}

export default ActionBackground
