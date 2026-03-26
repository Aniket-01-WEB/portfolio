import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/Aniket-01-WEB/portfolio', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/aniket-dutta-746ba43a3', label: 'LinkedIn' },
    { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: FaEnvelope, href: 'mailto:aniketdutta076@gmail.com', label: 'Email' },
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="py-12 relative overflow-hidden bg-background-secondary border-t border-glass-border">
      {/* Top border glowing scanline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent shadow-[0_0_15px_#00F0FF]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <motion.a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#home')
              }}
              className="text-2xl font-display font-bold gradient-text inline-block mb-4 tracking-wider"
              whileHover={{ scale: 1.05 }}
            >
              A.DUTTA <span className="text-accent/30 font-mono text-sm ml-2">v2.0</span>
            </motion.a>
            <p className="text-soft-gray/70 font-mono text-xs leading-relaxed max-w-sm">
              Architecting the digital frontier. Building resilient, high-performance web applications for a decentralized future.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-mono text-white mb-6 tracking-widest uppercase">System Index</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }}
                    className="text-soft-gray/70 hover:text-accent font-mono text-xs uppercase tracking-wider transition-colors inline-block relative group"
                  >
                    <span className="text-accent/0 group-hover:text-accent/100 mr-2 transition-colors duration-300">{'>'}</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-sm font-mono text-white mb-6 tracking-widest uppercase">Network Hubs</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="w-10 h-10 border border-glass-border rounded-sm flex items-center justify-center text-soft-gray/70 hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-glass-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-soft-gray/50 font-mono text-[10px] tracking-widest uppercase">
              // {currentYear} CYBER_PORTFOLIO. ALL PROTOCOLS SECURED.
            </p>
            <p className="text-soft-gray/50 font-mono text-[10px] tracking-widest uppercase flex items-center gap-2">
              INITIATED WITH <span className="w-2 h-2 rounded-full bg-accent" style={{ boxShadow: '0 0 8px #00F0FF' }} /> IN THE VOID
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
