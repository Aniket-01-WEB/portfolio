import { motion } from 'framer-motion'
import TiltCard from './TiltCard'
import { useMouseParallax } from '../hooks/useMouseParallax'

interface Skill {
  name: string
  level: number
  category: string
}

const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Frontend' },
  { name: 'Next.js', level: 85, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'Frontend' },
  { name: 'Vue.js', level: 75, category: 'Frontend' },
  // Backend
  { name: 'Node.js', level: 90, category: 'Backend' },
  { name: 'Express', level: 85, category: 'Backend' },
  { name: 'Python', level: 80, category: 'Backend' },
  { name: 'PostgreSQL', level: 75, category: 'Backend' },
  { name: 'MongoDB', level: 80, category: 'Backend' },
  // Tools
  { name: 'Git', level: 90, category: 'Core' },
  { name: 'Docker', level: 70, category: 'Core' },
  { name: 'AWS', level: 75, category: 'Core' },
  { name: 'Figma', level: 80, category: 'Core' },
]

const categories = ['Frontend', 'Backend', 'Core']

/** Secondary protocol orbs matched to reference clusters */
const orbSkills = [
  // Far left top
  { name: 'GraphQL', icon: '◇', x: 2, y: 5, size: 240, delay: 0 },
  // Left middle
  { name: 'Webpack', icon: '⬢', x: 18, y: 45, size: 200, delay: 0.35 },
  // Far left bottom
  { name: 'Jest', icon: '✦', x: 5, y: 80, size: 190, delay: 0.28 },
  
  // Center top-left
  { name: 'Redis', icon: '⬡', x: 28, y: 20, size: 215, delay: 0.08 },
  
  // Center triangle cluster (overlapping)
  { name: 'Kubernetes', icon: '⎈', x: 48, y: 5, size: 225, delay: 0.15 },
  { name: 'REST APIs', icon: '⟨/⟩', x: 38, y: 75, size: 215, delay: 0.42 },
  { name: 'WebSockets', icon: '⇌', x: 53, y: 50, size: 215, delay: 0.48 },
  
  // Right top-left
  { name: 'CvCO', icon: '◎', x: 68, y: 20, size: 215, delay: 0.55 },
  // Far right top
  { name: 'Jest', icon: '⚡', x: 82, y: 5, size: 200, delay: 0.22 },
  
  // Right middle
  { name: 'UI/UX Design', icon: '○', x: 74, y: 85, size: 190, delay: 0.6 },
  
  // Far right bottom
  { name: 'Three.js', icon: '△', x: 84, y: 55, size: 215, delay: 0.6 },
]

const Skills = () => {
  const mouse = useMouseParallax(0.04)

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Tech grid background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at center, #00F0FF 1px, transparent 1px)`,
        backgroundSize: '30px 30px'
      }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-neon-violet/50" />
            <span className="text-neon-violet font-mono text-sm tracking-widest uppercase">Tech.Stack</span>
            <span className="h-px w-8 bg-neon-violet/50" />
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            <span className="text-white">NEURAL</span> <span className="gradient-text glow-text">CAPABILITIES</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
            >
              <TiltCard className="h-full">
                <div className="glass p-8 rounded-xl relative group h-full">
                  {/* Corner tech accents */}
                  <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-accent/50 rounded-tl-xl" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-neon-violet/50 rounded-br-xl" />

                  <h3 className="text-xl font-display font-bold tracking-wider mb-8 text-white flex items-center gap-3">
                    <span className="text-accent text-sm">0{categoryIndex + 1} //</span>
                    {category}
                  </h3>

                  <div className="space-y-6">
                    {skills
                      .filter((skill) => skill.category === category)
                      .map((skill, index) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="group/skill"
                        >
                          <div className="flex justify-between items-end mb-2">
                            <span className="text-soft-gray font-mono text-sm group-hover/skill:text-accent transition-colors">
                              {skill.name}
                            </span>
                            <span className="text-accent/50 font-mono text-[10px] tracking-widest">
                              {skill.level}%
                            </span>
                          </div>
                          
                          {/* Segmented health/tech bar */}
                          <div className="h-1.5 w-full bg-dark-gray flex gap-1 rounded-sm overflow-hidden">
                            {[...Array(10)].map((_, i) => {
                              const isFilled = (i + 1) * 10 <= skill.level
                              return (
                                <div
                                  key={i}
                                  className="flex-1 transition-all duration-500"
                                  style={{
                                    backgroundColor: isFilled ? 'currentColor' : 'transparent',
                                    color: isFilled 
                                      ? i > 7 ? '#FF006E' : i > 4 ? '#8B5CF6' : '#00F0FF' 
                                      : 'transparent',
                                    boxShadow: isFilled ? '0 0 10px currentColor' : 'none'
                                  }}
                                />
                              )
                            })}
                          </div>
                        </motion.div>
                      ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* ── Holographic Glass Orbs ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <p className="text-soft-gray font-mono text-sm mb-6 uppercase tracking-widest">
            Secondary Protocols
          </p>

          {/* Orb field container with parallax */}
          <div
            className="relative w-full mx-auto overflow-visible"
            style={{
              height: '1000px',
              perspective: '1200px',
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                transform: `rotateX(${mouse.y * -6}deg) rotateY(${mouse.x * 6}deg)`,
                transition: 'transform 0.3s ease-out',
                transformStyle: 'preserve-3d',
              }}
            >
              {orbSkills.map((orb, index) => (
                <motion.div
                  key={orb.name}
                  initial={{ opacity: 0, scale: 0, y: 40 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 100,
                    damping: 14,
                    delay: orb.delay,
                  }}
                  className="absolute glass-orb"
                  style={{
                    left: `${orb.x}%`,
                    top: `${orb.y}%`,
                    width: orb.size,
                    height: orb.size,
                    transform: `translateZ(${(index % 3) * 15}px)`,
                    animationDelay: `${index * 0.4}s`,
                  }}
                >
                  {/* Outer glowing aura */}
                  <div className="orb-aura" />

                  {/* Glass sphere body */}
                  <div className="orb-body">
                    {/* Holographic shimmer layers */}
                    <div className="orb-shimmer" />
                    <div className="orb-shimmer-2" />

                    {/* Concentric orbital rings matched to reference */}
                    <div className="orb-ring orb-ring-plasma" />
                    <div className="orb-ring orb-ring-outer-1" />
                    <div className="orb-ring orb-ring-outer-2" />
                    <div className="orb-ring orb-ring-outer-3" />

                    {/* Specular highlight */}
                    <div className="orb-specular" />

                    {/* Icon + Label */}
                    <div className="orb-content">
                      <span className="orb-icon">{orb.icon}</span>
                      <span className="orb-label">{orb.name}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
