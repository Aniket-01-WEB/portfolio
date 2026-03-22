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

/** Secondary protocol tech names rendered as hexagonal tiles */
const hexSkills = [
  'GraphQL', 'Redis', 'Kubernetes', 'CI/CD', 'Jest',
  'Webpack', 'REST APIs', 'WebSockets', 'UI/UX Design', 'Three.js',
]

/** Split into two rows for honeycomb pattern */
const hexRow1 = hexSkills.slice(0, 5)
const hexRow2 = hexSkills.slice(5)

const Skills = () => {
  const mouse = useMouseParallax(0.06)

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

        {/* ── Hexagonal Honeycomb Grid ─────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-soft-gray font-mono text-sm mb-10 uppercase tracking-widest">
            Secondary Protocols
          </p>

          {/* Parallax-tilt container */}
          <div
            className="hex-grid max-w-3xl mx-auto py-4"
            style={{
              transform: `rotateX(${mouse.y * -12}deg) rotateY(${mouse.x * 12}deg)`,
              transition: 'transform 0.25s ease-out',
            }}
          >
            {/* Row 1 — 5 hexagons */}
            <div className="hex-row">
              {hexRow1.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 120,
                    damping: 14,
                    delay: index * 0.08,
                  }}
                  className="hex-tile bg-gradient-to-br from-accent via-neon-violet to-neon-magenta"
                >
                  <span className="font-display tracking-wider px-2 drop-shadow-[0_0_6px_rgba(0,240,255,0.6)]">
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Row 2 — 5 hexagons, offset for honeycomb */}
            <div className="hex-row">
              {hexRow2.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 120,
                    damping: 14,
                    delay: 0.4 + index * 0.08,
                  }}
                  className="hex-tile bg-gradient-to-br from-accent via-neon-violet to-neon-magenta"
                >
                  <span className="font-display tracking-wider px-2 drop-shadow-[0_0_6px_rgba(0,240,255,0.6)]">
                    {skill}
                  </span>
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

