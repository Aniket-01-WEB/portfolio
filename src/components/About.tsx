import { motion } from 'framer-motion'
import TiltCard from './TiltCard'

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/3 h-[600px] bg-gradient-to-b from-neon-violet/5 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-[400px] bg-gradient-to-tr from-accent/5 to-transparent blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-accent/50" />
            <span className="text-accent font-mono text-sm tracking-widest uppercase">System.Info</span>
            <span className="h-px w-8 bg-accent/50" />
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            <span className="text-white">ABOUT</span> <span className="gradient-text glow-text">ENTITY</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Visual Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <TiltCard className="relative w-full aspect-[4/5] mx-auto group">
              {/* 3D Depth: glowing base shadow behind the card */}
              <div
                className="absolute -inset-4 rounded-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(0,240,255,0.25) 0%, rgba(139,92,246,0.15) 40%, transparent 70%)',
                  filter: 'blur(30px)',
                  transform: 'translateZ(-30px)',
                }}
              />

              {/* Holographic outer frame glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-accent via-neon-violet to-neon-magenta rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
              
              <div
                className="relative h-full w-full bg-background-secondary rounded-xl border border-glass-border overflow-hidden holographic neon-border"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Cyberpunk grid overlay */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: `linear-gradient(rgba(0, 240, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 240, 255, 0.2) 1px, transparent 1px)`,
                  backgroundSize: '20px 20px'
                }} />

                {/* 3D Rotating targeting circles — elevated Z layer */}
                <div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  style={{ transform: 'translateZ(20px)', transformStyle: 'preserve-3d' }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                    className="w-[120%] aspect-square border-2 border-dashed border-accent/20 rounded-full"
                    style={{ transform: 'translateZ(5px)' }}
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                    className="absolute w-[80%] aspect-square border-t-2 border-r-2 border-neon-magenta/30 rounded-full"
                    style={{ transform: 'translateZ(10px)' }}
                  />
                </div>

                {/* Profile content — elevated main layer */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center z-10 bg-background/40 backdrop-blur-[2px]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* 3D Diamond icon — highest Z layer */}
                  <div
                    className="w-28 h-28 mb-6 relative"
                    style={{ transform: 'translateZ(60px)', transformStyle: 'preserve-3d' }}
                  >
                    {/* Outer diamond — rotates in 3D */}
                    <motion.div
                      animate={{ rotateZ: [45, 135, 45] }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 border-2 border-accent rounded-sm"
                      style={{
                        transform: 'rotateX(15deg) rotateY(-10deg) rotateZ(45deg)',
                        boxShadow: '0 0 15px rgba(0,240,255,0.4), inset 0 0 10px rgba(0,240,255,0.1)',
                      }}
                    />
                    {/* Inner diamond — counter-rotates */}
                    <motion.div
                      animate={{ rotateZ: [-12, 12, -12] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-2 border border-neon-violet rounded-sm"
                      style={{
                        transform: 'rotateX(-10deg) rotateY(8deg) rotateZ(-12deg)',
                        boxShadow: '0 0 12px rgba(139,92,246,0.3)',
                      }}
                    />
                    {/* 3D Floating emoji */}
                    <motion.div
                      animate={{ y: [-4, 4, -4] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 flex items-center justify-center text-5xl"
                      style={{
                        transform: 'translateZ(20px)',
                        filter: 'drop-shadow(0 8px 12px rgba(0,0,0,0.6))',
                      }}
                    >
                      👨‍💻
                    </motion.div>
                  </div>

                  {/* Title — mid-Z layer */}
                  <div style={{ transform: 'translateZ(40px)' }}>
                    <h3 className="text-2xl font-display font-bold text-white mb-2 drop-shadow-[0_0_10px_rgba(0,240,255,0.4)]">
                      Architect
                    </h3>
                    <p className="text-accent font-mono text-sm drop-shadow-[0_0_8px_rgba(0,240,255,0.3)]">
                      Level: Senior
                    </p>
                  </div>
                  
                  {/* Status bars — slightly recessed Z */}
                  <div
                    className="w-full mt-8 space-y-3"
                    style={{ transform: 'translateZ(25px)' }}
                  >
                    {['Logic', 'Creativity', 'Coffee'].map((stat, i) => (
                      <div key={stat} className="w-full">
                        <div className="flex justify-between text-[10px] font-mono text-soft-gray mb-1 uppercase">
                          <span>{stat}</span>
                          <span className="text-accent">99%</span>
                        </div>
                        <div className="h-1.5 bg-dark-gray rounded-full overflow-hidden" style={{ boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.5)' }}>
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '99%' }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.8, delay: 0.5 + (i * 0.2), ease: [0.16, 1, 0.3, 1] }}
                            className="h-full bg-gradient-to-r from-accent to-neon-violet rounded-full"
                            style={{ boxShadow: '0 0 8px rgba(0,240,255,0.4)' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Corner clips — elevated Z for depth separation */}
                <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-accent" style={{ transform: 'translateZ(15px)' }} />
                <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-accent" style={{ transform: 'translateZ(15px)' }} />
                <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-neon-violet/40" style={{ transform: 'translateZ(10px)' }} />
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-neon-violet/40" style={{ transform: 'translateZ(10px)' }} />
              </div>
            </TiltCard>
          </motion.div>

          {/* Content Description */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-7"
          >
            <div className="glass p-8 md:p-10 rounded-xl relative">
              {/* Scanline strictly inside content box */}
              <div className="absolute inset-0 opacity-10 pointer-events-none rounded-xl" style={{
                background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #00F0FF 2px, #00F0FF 4px)'
              }} />

              <h3 className="text-2xl font-display font-bold mb-6 text-white flex items-center gap-3">
                <span className="w-2 h-2 bg-neon-magenta shadow-[0_0_10px_#FF006E]" />
                System Initialization
              </h3>
              
              <div className="space-y-6 text-soft-gray font-mono text-sm leading-relaxed">
                <p>
                  <span className="text-accent">{'> '}</span>
                  I'm a full-stack architect traversing the digital frontier. With a passion for building highly optimized, scalable, and visually arresting applications, I bridge the gap between complex logic and seamless user interfaces.
                </p>
                <p>
                  <span className="text-accent">{'> '}</span>
                  My tech stack is forged in modern web standards. I believe in writing code that is not only functional but maintainable and extensible. When I'm not compiled in the matrix, I'm exploring new UI paradigms and optimizing rendering pipelines.
                </p>
              </div>

              {/* Data Blocks */}
              <div className="grid grid-cols-3 gap-4 mt-10">
                {[
                  { number: '5+', label: 'Cycles Exp.' },
                  { number: '50+', label: 'Deployments' },
                  { number: '30+', label: 'Networks' },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    className="group relative bg-dark-gray/50 border border-glass-border p-4 rounded-lg overflow-hidden"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent/20 group-hover:bg-accent transition-colors" />
                    <div className="text-2xl md:text-3xl font-display font-bold text-white group-hover:text-accent transition-colors mb-1 drop-shadow-[0_0_5px_rgba(0,240,255,0.5)]">
                      {stat.number}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider font-mono text-soft-gray group-hover:text-white transition-colors">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
