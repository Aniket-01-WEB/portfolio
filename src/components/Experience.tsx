import { motion } from 'framer-motion'
import TiltCard from './TiltCard'

interface Experience {
  id: number
  company: string
  role: string
  period: string
  description: string
  technologies: string[]
}

const experiences: Experience[] = [
  {
    id: 1,
    company: 'NeoCorp Systems',
    role: 'Lead Neural Architect',
    period: '2024 - Present',
    description: 'Spearheaded quantum-resistant AI infrastructure, optimizing neural pathways by 40% and deploying zero-downtime holographic interfaces.',
    technologies: ['React', 'Node.js', 'QuantumDB', 'WebGL'],
  },
  {
    id: 2,
    company: 'Syntax Dynamics',
    role: 'Cyber-Security Engineer',
    period: '2022 - 2024',
    description: 'Forged impenetrable digital ICE around core subroutines. Engineered automated intrusion detection systems that respond in nanoseconds.',
    technologies: ['Next.js', 'Rust', 'PostgreSQL', 'Kafka'],
  },
  {
    id: 3,
    company: 'Grid Runners Inc.',
    role: 'Frontend Operative',
    period: '2020 - 2022',
    description: 'Constructed responsive, high-fidelity user terminals mapped to global data streams for rapid information parsing.',
    technologies: ['React', 'Vue.js', 'Tailwind CSS', 'Figma'],
  },
]

const education = [
  {
    id: 1,
    institution: 'Institute of Advanced Computation',
    degree: 'MSc. Neural Networks',
    period: '2018 - 2020',
    description: 'Specialized in deep learning topography and algorithmic efficiency in simulated environments.',
  },
  {
    id: 2,
    institution: 'City Sector 4 Academy',
    degree: 'BSc. Computer Science',
    period: '2014 - 2018',
    description: 'Foundational programming paradigms, low-level memory allocation, and systemic architecture design.',
  },
]

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 right-0 w-1/3 h-[500px] bg-gradient-to-l from-neon-violet/10 to-transparent blur-[100px] pointer-events-none" />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.5) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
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
            <span className="text-neon-violet font-mono text-sm tracking-widest uppercase">System Logs</span>
            <span className="h-px w-8 bg-neon-violet/50" />
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            <span className="text-white">OPERATIONAL</span> <span className="gradient-text glow-text">HISTORY</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Experience Timeline */}
          <div>
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-dark-gray border border-glass-border flex items-center justify-center rounded-sm text-accent">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-display font-bold text-white tracking-widest">CAREER PATH</h3>
            </div>
            
            <div className="relative">
              {/* Main timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-neon-violet to-transparent" />

              <div className="space-y-12">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    className="relative pl-16 group"
                  >
                    {/* Timeline connection node */}
                    <div className="absolute left-6 top-1.5 flex items-center justify-center -translate-x-1/2">
                      <div className="w-4 h-4 rounded-full border-2 border-background bg-accent transition-all duration-300 group-hover:scale-150 group-hover:bg-neon-violet" 
                           style={{ boxShadow: '0 0 10px #00F0FF' }} />
                      <div className="absolute w-8 h-px bg-accent/30 left-full -ml-[1px] group-hover:bg-neon-violet/50 transition-colors" />
                    </div>

                    {/* Timeline card */}
                    <TiltCard className="h-full">
                      <div className="h-full glass p-6 rounded-lg border border-glass-border hover:border-accent/50 transition-all duration-300 relative overflow-hidden bg-background-secondary/80">
                        {/* Hover glow background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        
                        {/* Corner accents */}
                        <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-accent/0 group-hover:border-accent/40 rounded-tr-lg transition-colors" />
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-accent/0 group-hover:border-accent/40 rounded-bl-lg transition-colors" />

                        <div className="flex flex-wrap justify-between items-start mb-4 gap-2">
                          <div>
                            <h4 className="text-xl font-display font-bold text-white group-hover:text-accent transition-colors">{exp.role}</h4>
                            <p className="text-soft-gray font-mono text-xs uppercase tracking-widest mt-1">{exp.company}</p>
                          </div>
                          <span className="text-accent bg-accent/10 px-3 py-1 text-xs font-mono border border-accent/20 rounded-sm">
                            {exp.period}
                          </span>
                        </div>
                        
                        <p className="text-soft-gray/80 text-sm leading-relaxed mb-6 font-mono">
                          {'>'} {exp.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-1 text-[10px] uppercase font-mono bg-dark-gray border border-glass-border text-soft-gray rounded-sm group-hover:border-accent/20 group-hover:text-white transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Education Timeline */}
          <div>
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-dark-gray border border-glass-border flex items-center justify-center rounded-sm text-neon-magenta">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
              </div>
              <h3 className="text-2xl font-display font-bold text-white tracking-widest">DATA TRAINING</h3>
            </div>
            
            <div className="relative">
              {/* Secondary timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-neon-magenta via-neon-violet to-transparent" />

              <div className="space-y-12">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    className="relative pl-16 group"
                  >
                    {/* Timeline connection node */}
                    <div className="absolute left-6 top-1.5 flex items-center justify-center -translate-x-1/2">
                      <div className="w-4 h-4 rounded-full border-2 border-background bg-neon-magenta transition-all duration-300 group-hover:scale-150 group-hover:bg-neon-violet" 
                           style={{ boxShadow: '0 0 10px #FF006E' }} />
                      <div className="absolute w-8 h-px bg-neon-magenta/30 left-full -ml-[1px] group-hover:bg-neon-violet/50 transition-colors" />
                    </div>

                    {/* Timeline card */}
                    <TiltCard className="h-full">
                      <div className="h-full glass p-6 rounded-lg border border-glass-border hover:border-neon-magenta/50 transition-all duration-300 relative overflow-hidden bg-background-secondary/80">
                        {/* Hover glow background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-neon-magenta/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        
                        <div className="flex flex-wrap justify-between items-start mb-4 gap-2">
                          <div>
                            <h4 className="text-xl font-display font-bold text-white group-hover:text-neon-magenta transition-colors">{edu.degree}</h4>
                            <p className="text-soft-gray font-mono text-xs uppercase tracking-widest mt-1">{edu.institution}</p>
                          </div>
                          <span className="text-neon-magenta bg-neon-magenta/10 px-3 py-1 text-xs font-mono border border-neon-magenta/20 rounded-sm">
                            {edu.period}
                          </span>
                        </div>
                        
                        <p className="text-soft-gray/80 text-sm leading-relaxed font-mono">
                          {'>'} {edu.description}
                        </p>
                      </div>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
