import { useState, useEffect } from 'react'
import { motion, type Transition } from 'framer-motion'
import { FaArrowDown, FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa'
import ActionBackground from './ActionBackground'

/** Shared smooth entrance transition */
const smoothUp = (delay = 0): Transition => ({
  duration: 1,
  delay,
  ease: [0.16, 1, 0.3, 1], // easeOutExpo
})

const Hero = () => {
  const [text, setText] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const fullText = 'Full Stack Developer'

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 65)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 530)
    return () => clearInterval(cursorTimer)
  }, [])

  const scrollToProjects = () => {
    const element = document.querySelector('#projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToContact = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Action Background with animations */}
      <ActionBackground />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={smoothUp(0.15)}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase border border-accent/20 text-accent/80 bg-accent/5">
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-accent rounded-full inline-block"
              style={{ boxShadow: '0 0 6px #00F0FF' }}
            />
            Available for hire
          </span>
        </motion.div>

        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={smoothUp(0.25)}
          className="mb-3"
        >
          <span className="text-soft-gray text-sm font-mono tracking-[0.2em] uppercase">
            {'>'} Hello, I'm
          </span>
        </motion.div>

        {/* Name with glitch effect */}
        <motion.h1
          initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={smoothUp(0.35)}
          className="text-5xl md:text-8xl font-display font-bold mb-4 tracking-wider"
        >
          <span className="gradient-text glow-text">Aniket Dutta</span>
        </motion.h1>

        {/* Typewriter role */}
        <motion.div
          initial={{ opacity: 0, y: 25, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={smoothUp(0.5)}
          className="text-lg md:text-2xl mb-8 font-mono flex items-center justify-center gap-1"
        >
          <span className="text-accent/40">{'<'}</span>
          <span className="text-accent">{text}</span>
          <span className={`text-accent transition-opacity ${showCursor ? 'opacity-100' : 'opacity-0'}`}>▊</span>
          <span className="text-accent/40">{'/>'}</span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={smoothUp(0.6)}
          className="text-soft-gray/70 max-w-xl mx-auto mb-12 text-sm leading-relaxed"
        >
          I architect exceptional digital experiences with cutting-edge technologies.
          Focused on building clean, high-performance, and user-centric applications for the future.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={smoothUp(0.72)}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14"
        >
          <motion.button
            onClick={scrollToProjects}
            whileHover={{ scale: 1.06, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
            whileTap={{ scale: 0.97 }}
            className="group relative px-8 py-3.5 font-mono text-sm uppercase tracking-wider text-background font-semibold rounded-sm overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #00F0FF 0%, #8B5CF6 50%, #FF006E 100%)',
              boxShadow: '0 0 20px rgba(0,240,255,0.3), 0 0 40px rgba(0,240,255,0.1)',
            }}
          >
            <span className="relative z-10">View Projects</span>
            <div className="absolute inset-0 bg-gradient-to-r from-neon-magenta via-neon-violet to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.06, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 font-mono text-sm uppercase tracking-wider border border-accent/30 text-accent rounded-sm hover:bg-accent/5 hover:border-accent/60 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]"
          >
            Contact Me
          </motion.button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={smoothUp(0.85)}
          className="flex justify-center gap-6"
        >
          {[
            { icon: FaGithub, href: 'https://github.com/Aniket-01-WEB/portfolio', label: 'GitHub' },
            { icon: FaLinkedin, href: 'https://www.linkedin.com/in/aniket-dutta-746ba43a3', label: 'LinkedIn' },
            { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
            { icon: FaEnvelope, href: 'mailto:aniketdutta076@gmail.com', label: 'Email' },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.25, y: -4, transition: { type: 'spring', stiffness: 300, damping: 12 } }}
              className="text-soft-gray/50 hover:text-accent transition-all duration-300 text-xl hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]"
              aria-label={social.label}
            >
              <social.icon />
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={smoothUp(1.1)}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-accent/30 text-[10px] font-mono uppercase tracking-widest">Scroll</span>
            <FaArrowDown size={14} className="text-accent/30" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
