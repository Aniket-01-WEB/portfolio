import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useScroll, useTransform, useVelocity } from 'framer-motion'

// Floating characters/symbols that appear on scroll
const scrollCharacters = [
  { symbol: '{ }', color: 'text-accent' },
  { symbol: '</>', color: 'text-texas-yellow' },
  { symbol: '[]', color: 'text-purple-400' },
  { symbol: '()', color: 'text-blue-400' },
  { symbol: '//', color: 'text-green-400' },
  { symbol: '**', color: 'text-pink-400' },
  { symbol: '=>', color: 'text-cyan-400' },
  { symbol: '&&', color: 'text-orange-400' },
  { symbol: '||', color: 'text-red-400' },
  { symbol: '??', color: 'text-indigo-400' },
  { symbol: '++', color: 'text-teal-400' },
  { symbol: '--', color: 'text-rose-400' },
]

// Floating Character Component - Always visible with dynamic scroll animation
const FloatingCharacter = () => {
  const { scrollY, scrollYProgress } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  
  // Parallax movement based on scroll position
  const yTransform = useTransform(scrollY, [0, 3000], [0, -500])
  
  // Smooth spring animation for scroll-based movement
  const springY = useSpring(yTransform, { damping: 20, stiffness: 80 })
  
  // Subtle horizontal movement based on scroll direction
  const xTransform = useTransform(scrollYProgress, [0, 0.5, 1], [0, 30, 0])
  const springX = useSpring(xTransform, { damping: 25, stiffness: 100 })
  
  // Rotation based on scroll velocity
  const rotateTransform = useTransform(scrollVelocity, [-800, 800], [-15, 15])
  const springRotate = useSpring(rotateTransform, { damping: 20, stiffness: 150 })

  return (
    <motion.div
      style={{
        y: springY,
        x: springX,
        rotate: springRotate,
      }}
      className="fixed right-[5%] top-[30%] md:top-[35%] z-20 pointer-events-none"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
      }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      {/* Character Container */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0, -5, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        {/* Glow effect behind character */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-accent/20 blur-3xl rounded-full"
          style={{ width: 200, height: 200, top: -50, left: -50 }}
        />
        
        {/* Main Character Body - Geometric Robot */}
        <div className="relative w-32 h-40 md:w-40 md:h-52">
          {/* Head */}
          <motion.div
            animate={{
              y: [0, -3, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-accent to-texas-yellow rounded-2xl"
            style={{
              boxShadow: '0 0 30px rgba(254, 245, 128, 0.4), inset 0 0 20px rgba(255,255,255,0.1)',
            }}
          >
            {/* Eyes */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-3">
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-3 h-3 md:w-4 md:h-4 bg-background rounded-full"
                style={{ boxShadow: '0 0 10px #FEF580' }}
              />
              <motion.div
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="w-3 h-3 md:w-4 md:h-4 bg-background rounded-full"
                style={{ boxShadow: '0 0 10px #FEF580' }}
              />
            </div>
            
            {/* Antenna */}
            <motion.div
              animate={{ height: [12, 18, 12] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-1 bg-accent rounded-full"
            />
            <motion.div
              animate={{ 
                scale: [1, 1.5, 1],
                boxShadow: ['0 0 5px #FEF580', '0 0 15px #FEF580', '0 0 5px #FEF580']
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-accent rounded-full"
            />
          </motion.div>
          
          {/* Body */}
          <motion.div
            animate={{
              scaleX: [1, 1.02, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-14 md:top-16 left-1/2 -translate-x-1/2 w-20 h-24 md:w-24 md:h-28 bg-gradient-to-b from-dark-gray to-background rounded-2xl border border-accent/30"
            style={{
              boxShadow: '0 0 20px rgba(254, 245, 128, 0.2)',
            }}
          >
            {/* Chest Display */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-8 md:w-14 md:h-10 bg-accent/10 rounded-lg border border-accent/20">
              <motion.div
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-full h-1 bg-accent/50 rounded-full mb-1"
              />
              <motion.div
                animate={{ opacity: [0.8, 0.3, 0.8] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
                className="w-2/3 h-1 bg-accent/50 rounded-full mx-auto"
              />
              <motion.div
                animate={{ opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
                className="w-1/2 h-1 bg-accent/50 rounded-full mx-auto mt-1"
              />
            </div>
            
            {/* Arms */}
            <motion.div
              animate={{ rotate: [0, -10, 0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-3 top-4 w-4 h-16 md:h-20 bg-gradient-to-b from-accent/50 to-accent/20 rounded-full"
            />
            <motion.div
              animate={{ rotate: [0, 10, 0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -right-3 top-4 w-4 h-16 md:h-20 bg-gradient-to-b from-accent/50 to-accent/20 rounded-full"
            />
          </motion.div>
          
          {/* Legs */}
          <motion.div
            animate={{ 
              y: [0, -5, 0],
              rotate: [0, 5, 0, -5, 0],
            }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="absolute bottom-0 left-4 w-4 h-8 md:h-10 bg-accent/30 rounded-full"
          />
          <motion.div
            animate={{ 
              y: [0, -5, 0],
              rotate: [0, -5, 0, 5, 0],
            }}
            transition={{ duration: 0.5, repeat: Infinity, delay: 0.25 }}
            className="absolute bottom-0 right-4 w-4 h-8 md:h-10 bg-accent/30 rounded-full"
          />
        </div>
        
        {/* Floating particles around character */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.sin(i) * 20, 0],
              opacity: [0, 0.8, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
            className="absolute w-2 h-2 bg-accent rounded-full"
            style={{
              left: `${20 + i * 10}%`,
              top: `${30 + (i % 3) * 20}%`,
              boxShadow: '0 0 10px #FEF580',
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}

const ActionBackground = () => {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const { scrollY } = useScroll()
  
  const springConfig = { damping: 25, stiffness: 150 }
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  // Transform scroll value for parallax effects
  const orb1Y = useTransform(scrollY, [0, 2000], [0, -300])
  const orb2Y = useTransform(scrollY, [0, 2000], [0, 200])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      const x = (e.clientX / innerWidth - 0.5) * 2
      const y = (e.clientY / innerHeight - 0.5) * 2
      mouseX.set(x)
      mouseY.set(y)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  // Generate random particles
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }))

  // Generate floating shapes
  const shapes = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    size: Math.random() * 100 + 50,
    x: Math.random() * 80 + 10,
    y: Math.random() * 80 + 10,
    rotation: Math.random() * 360,
    duration: Math.random() * 15 + 15,
    delay: Math.random() * 3,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-dark-gray to-background" />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Animated gradient orbs with scroll parallax */}
      <motion.div
        style={{
          x: springX,
          y: springY,
        }}
        className="absolute inset-0"
      >
        <motion.div
          style={{ y: orb1Y }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.15, 0.25, 0.15],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-r from-accent/20 to-transparent rounded-full blur-[120px]"
        />
        
        <motion.div
          style={{ y: orb2Y }}
          animate={{
            scale: [1.5, 1, 1.5],
            opacity: [0.1, 0.2, 0.1],
            x: [0, -30, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-l from-texas-yellow/20 to-transparent rounded-full blur-[100px]"
        />
        
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.08, 0.15, 0.08],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full blur-[80px]"
        />
      </motion.div>

      {/* Floating particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.8, 0],
            y: [0, -100, 0],
            x: [0, Math.sin(particle.id) * 30, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-accent/40"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
        />
      ))}

      {/* Animated geometric shapes */}
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          initial={{ opacity: 0, rotate: 0 }}
          animate={{
            opacity: [0.03, 0.08, 0.03],
            rotate: [shape.rotation, shape.rotation + 180, shape.rotation],
            x: [0, 20, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: 'easeInOut',
          }}
          className="absolute border border-accent/20"
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            width: shape.size,
            height: shape.size,
            borderRadius: shape.id % 3 === 0 ? '50%' : shape.id % 3 === 1 ? '0%' : '30%',
          }}
        />
      ))}

      {/* Floating Character - Always visible with dynamic scroll animation */}
      <FloatingCharacter />

      {/* Scroll-triggered floating characters */}
      <ScrollCharacters />

      {/* Glowing lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.05]">
        <motion.line
          animate={{
            strokeDashoffset: [0, 1000],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          x1="0" y1="25%" x2="100%" y2="25%"
          stroke="url(#gradient)"
          strokeWidth="1"
          strokeDasharray="1000"
        />
        <motion.line
          animate={{
            strokeDashoffset: [1000, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          x1="0" y1="75%" x2="100%" y2="75%"
          stroke="url(#gradient)"
          strokeWidth="1"
          strokeDasharray="1000"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#FEF580" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>

      {/* Noise overlay for texture */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}

// Separate component for scroll-triggered characters
const ScrollCharacters = () => {
  const { scrollY } = useScroll()
  
  // Create different Y transforms for each character
  const char0Y = useTransform(scrollY, [0, 500], [100, -100])
  const char1Y = useTransform(scrollY, [200, 700], [150, -150])
  const char2Y = useTransform(scrollY, [400, 900], [100, -200])
  const char3Y = useTransform(scrollY, [100, 600], [120, -80])
  const char4Y = useTransform(scrollY, [300, 800], [80, -180])
  const char5Y = useTransform(scrollY, [500, 1000], [100, -220])
  const char6Y = useTransform(scrollY, [0, 400], [150, -100])
  const char7Y = useTransform(scrollY, [250, 650], [100, -160])
  const char8Y = useTransform(scrollY, [450, 850], [120, -140])
  const char9Y = useTransform(scrollY, [150, 550], [80, -120])
  const char10Y = useTransform(scrollY, [350, 750], [100, -180])
  const char11Y = useTransform(scrollY, [50, 450], [120, -100])

  const char0Opacity = useTransform(scrollY, [0, 100, 400, 500], [0, 0.6, 0.6, 0])
  const char1Opacity = useTransform(scrollY, [150, 250, 600, 700], [0, 0.6, 0.6, 0])
  const char2Opacity = useTransform(scrollY, [350, 450, 800, 900], [0, 0.6, 0.6, 0])
  const char3Opacity = useTransform(scrollY, [50, 150, 500, 600], [0, 0.5, 0.5, 0])
  const char4Opacity = useTransform(scrollY, [250, 350, 700, 800], [0, 0.6, 0.6, 0])
  const char5Opacity = useTransform(scrollY, [450, 550, 900, 1000], [0, 0.5, 0.5, 0])
  const char6Opacity = useTransform(scrollY, [0, 80, 350, 450], [0, 0.7, 0.7, 0])
  const char7Opacity = useTransform(scrollY, [200, 300, 600, 700], [0, 0.6, 0.6, 0])
  const char8Opacity = useTransform(scrollY, [400, 500, 800, 900], [0, 0.5, 0.5, 0])
  const char9Opacity = useTransform(scrollY, [100, 200, 500, 600], [0, 0.6, 0.6, 0])
  const char10Opacity = useTransform(scrollY, [300, 400, 750, 850], [0, 0.5, 0.5, 0])
  const char11Opacity = useTransform(scrollY, [0, 100, 400, 500], [0, 0.7, 0.7, 0])

  return (
    <>
      <motion.div
        style={{ y: char0Y, opacity: char0Opacity }}
        className="absolute left-[5%] top-[20%] text-4xl font-mono font-bold text-accent/60"
      >
        {scrollCharacters[0].symbol}
      </motion.div>
      
      <motion.div
        style={{ y: char1Y, opacity: char1Opacity }}
        className="absolute right-[10%] top-[30%] text-3xl font-mono font-bold text-texas-yellow/60"
      >
        {scrollCharacters[1].symbol}
      </motion.div>
      
      <motion.div
        style={{ y: char2Y, opacity: char2Opacity }}
        className="absolute left-[15%] top-[50%] text-5xl font-mono font-bold text-purple-400/50"
      >
        {scrollCharacters[2].symbol}
      </motion.div>
      
      <motion.div
        style={{ y: char3Y, opacity: char3Opacity }}
        className="absolute right-[20%] top-[40%] text-4xl font-mono font-bold text-blue-400/60"
      >
        {scrollCharacters[3].symbol}
      </motion.div>
      
      <motion.div
        style={{ y: char4Y, opacity: char4Opacity }}
        className="absolute left-[8%] top-[60%] text-3xl font-mono font-bold text-green-400/50"
      >
        {scrollCharacters[4].symbol}
      </motion.div>
      
      <motion.div
        style={{ y: char5Y, opacity: char5Opacity }}
        className="absolute right-[5%] top-[55%] text-4xl font-mono font-bold text-pink-400/60"
      >
        {scrollCharacters[5].symbol}
      </motion.div>

      <motion.div
        style={{ y: char6Y, opacity: char6Opacity }}
        className="absolute left-[25%] top-[25%] text-5xl font-mono font-bold text-cyan-400/70"
      >
        {scrollCharacters[6].symbol}
      </motion.div>
      
      <motion.div
        style={{ y: char7Y, opacity: char7Opacity }}
        className="absolute right-[25%] top-[45%] text-3xl font-mono font-bold text-orange-400/60"
      >
        {scrollCharacters[7].symbol}
      </motion.div>
      
      <motion.div
        style={{ y: char8Y, opacity: char8Opacity }}
        className="absolute left-[35%] top-[70%] text-4xl font-mono font-bold text-red-400/50"
      >
        {scrollCharacters[8].symbol}
      </motion.div>
      
      <motion.div
        style={{ y: char9Y, opacity: char9Opacity }}
        className="absolute right-[30%] top-[65%] text-5xl font-mono font-bold text-indigo-400/60"
      >
        {scrollCharacters[9].symbol}
      </motion.div>
      
      <motion.div
        style={{ y: char10Y, opacity: char10Opacity }}
        className="absolute left-[45%] top-[35%] text-3xl font-mono font-bold text-teal-400/50"
      >
        {scrollCharacters[10].symbol}
      </motion.div>
      
      <motion.div
        style={{ y: char11Y, opacity: char11Opacity }}
        className="absolute right-[15%] top-[75%] text-4xl font-mono font-bold text-rose-400/70"
      >
        {scrollCharacters[11].symbol}
      </motion.div>
    </>
  )
}

export default ActionBackground
