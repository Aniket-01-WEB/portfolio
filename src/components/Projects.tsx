import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import TiltCard from './TiltCard'

interface Project {
  id: number
  title: string
  description: string
  image: string
  technologies: string[]
  github: string
  liveDemo: string
  status: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Nexus',
    description: 'A fully decentralized e-commerce platform with automated smart contracts, real-time crypto charting, and zero-knowledge proofs for user privacy.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop',
    technologies: ['React', 'Solidity', 'Web3.js', 'Tailwind'],
    github: 'https://github.com',
    liveDemo: 'https://demo.com',
    status: 'ONLINE'
  },
  {
    id: 2,
    title: 'TaskMatrix AI',
    description: 'Neural-network-powered task management system that predicts workflow bottlenecks and automates resource distribution across enterprise teams.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=400&fit=crop',
    technologies: ['Next.js', 'PyTorch', 'PostgreSQL', 'Redis'],
    github: 'https://github.com',
    liveDemo: 'https://demo.com',
    status: 'ONLINE'
  },
  {
    id: 3,
    title: 'Athmosphere OS',
    description: 'Web-based operating system interface simulating atmospheric controls with real-time global weather rendering and satellite data integration.',
    image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=400&fit=crop',
    technologies: ['React Three Fiber', 'WebGL', 'Node.js'],
    github: 'https://github.com',
    liveDemo: 'https://demo.com',
    status: 'BETA'
  },
  {
    id: 4,
    title: 'CyberAnalytics',
    description: 'Real-time social sentiment analysis engine visualizing massive data streams through interactive WebGL particle systems.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
    technologies: ['Vue.js', 'D3.js', 'Python', 'Kafka'],
    github: 'https://github.com',
    liveDemo: 'https://demo.com',
    status: 'ONLINE'
  },
  {
    id: 5,
    title: 'OmniPort CMS',
    description: 'Headless CMS designed for the multiverse. Multi-tenant architecture with holographic content preview and GraphQL endpoint generation.',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=400&fit=crop',
    technologies: ['Next.js', 'GraphQL', 'Prisma', 'AWS'],
    github: 'https://github.com',
    liveDemo: 'https://demo.com',
    status: 'UPDATING'
  },
  {
    id: 6,
    title: 'Quantum Chat',
    description: 'End-to-end encrypted messaging protocol utilizing post-quantum cryptography algorithms for absolute signal security.',
    image: 'https://images.unsplash.com/photo-1611746872915-64382b5c2b36?w=800&h=400&fit=crop',
    technologies: ['React', 'Socket.io', 'Rust', 'WASM'],
    github: 'https://github.com',
    liveDemo: 'https://demo.com',
    status: 'OFFLINE'
  },
]

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-neon-magenta/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-neon-magenta/50" />
            <span className="text-neon-magenta font-mono text-sm tracking-widest uppercase">Database Access</span>
            <span className="h-px w-8 bg-neon-magenta/50" />
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            <span className="text-white">EXECUTED</span> <span className="gradient-text glow-text">DIRECTIVES</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              {/* Card Container - Cyberpunk style */}
              <TiltCard className="h-full">
                <div className="h-full bg-background-secondary border-none rounded-lg flex flex-col transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] overflow-hidden">
                  
                  {/* Image Container with Scanlines */}
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    {/* Scanline overlay */}
                    <div className="absolute inset-0 z-20 pointer-events-none opacity-30 mix-blend-overlay" style={{
                      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 4px)'
                    }} />
                    
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background-secondary to-transparent z-10 opacity-90 group-hover:opacity-60 transition-opacity duration-500" />
                    
                    {/* Glitch image effect on hover */}
                    <div className="w-full h-full transform transition-transform duration-700 group-hover:scale-110">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover filter grayscale sepia-[.2] hue-rotate-[180deg] brightness-75 group-hover:filter-none transition-all duration-500"
                      />
                    </div>

                    {/* Status Badge */}
                    <div className="absolute top-4 right-4 z-30">
                      <span className={`px-2 py-1 text-[9px] font-mono tracking-widest uppercase border backdrop-blur-md rounded-sm flex items-center gap-1.5
                        ${project.status === 'ONLINE' ? 'bg-accent/10 border-accent/40 text-accent' : 
                          project.status === 'BETA' ? 'bg-neon-magenta/10 border-neon-magenta/40 text-neon-magenta' : 
                          'bg-red-500/10 border-red-500/40 text-red-500'}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          project.status === 'ONLINE' ? 'bg-accent' : 
                          project.status === 'BETA' ? 'bg-neon-magenta' : 
                          'bg-red-500'}`} 
                          style={{ boxShadow: `0 0 5px currentColor` }}
                        />
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Content block */}
                  <div className="p-6 flex-grow flex flex-col relative bg-background-secondary/90 backdrop-blur-md rounded-b-lg">
                    {/* Decorative corner lines */}
                    <div className="absolute top-0 right-0 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute top-2 right-2 w-full h-px bg-accent" />
                      <div className="absolute top-2 right-2 w-px h-full bg-accent" />
                    </div>

                    <h3 className="text-xl font-display font-bold mb-3 text-white group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                    <p className="text-soft-gray text-xs font-mono leading-relaxed mb-6 flex-grow">
                      {project.description}
                    </p>

                    <div className="mt-auto">
                      {/* Tech stack tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 text-[10px] font-mono uppercase bg-dark-gray text-soft-gray border border-white/5 rounded-sm group-hover:border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex gap-4 pt-4 border-t border-glass-border">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-soft-gray hover:text-accent transition-colors duration-300 flex items-center gap-2 text-xs font-mono uppercase tracking-wider relative z-20"
                        >
                          <FaGithub />
                          <span>Source</span>
                        </a>
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-soft-gray hover:text-neon-magenta transition-colors duration-300 flex items-center gap-2 text-xs font-mono uppercase tracking-wider ml-auto relative z-20"
                        >
                          <FaExternalLinkAlt />
                          <span>Launch</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
