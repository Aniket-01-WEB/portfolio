import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt4, HiX } from 'react-icons/hi'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Update active section
      const sections = navLinks.map(l => l.href.substring(1))
      for (const section of sections.reverse()) {
        const el = document.getElementById(section)
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(`#${section}`)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <>
      <motion.div
        initial={{ y: -100, x: '-50%' }}
        animate={{ y: 0, x: '-50%' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-4 left-1/2 z-50 w-[95%] max-w-5xl rounded-full p-[1px] transition-all duration-500`}
        style={{
          background: 'linear-gradient(90deg, #00F0FF 0%, #8B5CF6 50%, #FF006E 100%)',
        }}
      >
        <nav
          className={`w-full h-full rounded-full transition-all duration-500 flex items-center justify-between px-6 md:px-8 ${
            isScrolled
              ? 'py-3 bg-background-secondary/95 backdrop-blur-xl'
              : 'py-4 bg-background/90 backdrop-blur-lg'
          }`}
        >
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#home')
            }}
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
          >
            <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center p-1 bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_0_15px_rgba(0,240,255,0.15)] group">
              {/* Fallback glow */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-accent/20 to-neon-violet/20 opacity-0 group-hover:opacity-100 transition-opacity blur-md" />
              <img 
                src="/Gemini_Generated_Image_ibofwkibofwkibof.png" 
                alt="TD Logo" 
                className="w-full h-full object-contain relative z-10"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    const span = document.createElement('span');
                    span.className = 'gradient-text font-display font-bold text-xl relative z-10';
                    span.innerText = 'TD';
                    parent.appendChild(span);
                  }
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-display font-bold tracking-wider text-lg hidden sm:block">Tech<span className="gradient-text">Dev</span></span>
              <span className="text-accent/50 font-mono text-[9px] uppercase tracking-[0.2em] hidden sm:block">system_v2</span>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(link.href)
                }}
                className={`relative px-4 py-2 text-xs font-mono uppercase tracking-widest transition-all duration-300 ${
                  activeSection === link.href
                    ? 'text-white'
                    : 'text-soft-gray hover:text-white'
                }`}
                whileHover={{ y: -2, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
              >
                {link.name}
                {activeSection === link.href && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[2px] rounded-full"
                    style={{ 
                      background: 'linear-gradient(90deg, #00F0FF, #8B5CF6, #FF006E)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  />
                )}
              </motion.a>
            ))}
          </div>

          {/* Desktop Social Links & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4 pl-4 border-l border-glass-border">
              {[
                { icon: FaGithub, href: 'https://github.com/Aniket-01-WEB/portfolio', color: 'hover:text-accent' },
                { icon: FaLinkedin, href: 'https://www.linkedin.com/in/aniket-dutta-746ba43a3', color: 'hover:text-neon-violet' },
                { icon: FaTwitter, href: 'https://twitter.com', color: 'hover:text-neon-magenta' },
                { icon: FaEnvelope, href: 'mailto:aniketdutta076@gmail.com', color: 'hover:text-accent' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-soft-gray transition-colors duration-300 ${social.color}`}
                  whileHover={{ scale: 1.15, y: -2, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white hover:text-accent transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              <div className="flex items-center justify-center bg-dark-gray/50 border border-glass-border rounded-full p-1.5">
                {isOpen ? <HiX size={20} /> : <HiMenuAlt4 size={20} />}
              </div>
            </button>
          </div>
        </nav>
      </motion.div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95, x: '-50%' }}
            animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
            exit={{ opacity: 0, y: -20, scale: 0.95, x: '-50%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-24 left-1/2 z-40 w-[90%] max-w-sm rounded-2xl md:hidden p-[1px] shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
            style={{
              background: 'linear-gradient(135deg, #00F0FF 0%, #8B5CF6 50%, #FF006E 100%)',
            }}
          >
            <div className="bg-background-secondary/95 backdrop-blur-xl rounded-2xl w-full h-full py-6 px-6 flex flex-col items-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(link.href)
                  }}
                  className={`py-4 w-full text-center text-sm font-mono uppercase tracking-widest transition-colors border-b border-glass-border last:border-0 ${
                    activeSection === link.href
                      ? 'text-accent'
                      : 'text-soft-gray hover:text-white'
                  }`}
                >
                  <span className={`${activeSection === link.href ? 'text-accent' : 'text-accent/0'} mr-2 tracking-tighter`}>{'>>'}</span>
                  {link.name}
                </a>
              ))}
              <div className="flex gap-6 mt-6 pt-6 w-full justify-center border-t border-glass-border">
                <a href="mailto:aniketdutta076@gmail.com" className="text-soft-gray hover:text-accent transition-colors">
                  <FaEnvelope size={22} />
                </a>
                <a href="https://github.com/Aniket-01-WEB/portfolio" target="_blank" rel="noopener noreferrer" className="text-soft-gray hover:text-accent transition-colors">
                  <FaGithub size={22} />
                </a>
                <a href="https://www.linkedin.com/in/aniket-dutta-746ba43a3" target="_blank" rel="noopener noreferrer" className="text-soft-gray hover:text-neon-violet transition-colors">
                  <FaLinkedin size={22} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-soft-gray hover:text-neon-magenta transition-colors">
                  <FaTwitter size={22} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
