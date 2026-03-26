import { useState } from 'react'
import TiltCard from './TiltCard'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

interface FormData {
  name: string
  email: string
  message: string
}

const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'ENTITY_NAME_REQUIRED'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'CONNECTION_NODE_REQUIRED'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'INVALID_NODE_ADDRESS'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'PAYLOAD_REQUIRED'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Step 1: Get a free Access Key from https://web3forms.com/#generate-key
      // Step 2: Paste it below!
      const ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE' 

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: 'NEW_PORTFOLIO_MESSAGE',
          from_name: 'Portfolio Portal',
          replyto: formData.email, // This allows you to reply directly to the sender
        }),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setSubmitStatus('error')
        console.error('Submission failed:', result.message)
      }
    } catch (error) {
      setSubmitStatus('error')
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
      // Reset status after 5 seconds to allow UI to breathe
      setTimeout(() => setSubmitStatus('idle'), 5000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-background-secondary/50 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent shadow-[0_0_20px_#00F0FF]" />
      <div className="absolute top-1/2 left-0 w-32 h-[400px] -translate-y-1/2 bg-gradient-to-r from-accent/5 to-transparent blur-[50px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <span className="text-accent font-mono text-sm tracking-widest uppercase">['TRANSMIT_DATA']</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            <span className="text-white">ESTABLISH</span> <span className="gradient-text glow-text">UPLINK</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-10 text-soft-gray font-mono text-sm leading-relaxed">
              <p className="mb-4">
                <span className="text-accent text-lg">{'>>'}</span> Ready to initiate sequences on a new project? My secure channels are open for collaboration. Direct transmission recommended.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: FaEnvelope, label: 'SECURE_COMMS', value: 'aniketdutta076@gmail.com', href: 'mailto:aniketdutta076@gmail.com' },
                { icon: FaPhone, label: 'VOICE_LINK', value: '8918881285', href: 'tel:8918881285' },
                { icon: FaMapMarkerAlt, label: 'COORDINATES', value: 'kolkata 700126', href: null },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-6 group"
                >
                  <div className="relative w-14 h-14 flex items-center justify-center">
                    <div className="absolute inset-0 bg-dark-gray border border-glass-border transform rotate-45 group-hover:rotate-90 group-hover:border-accent transition-all duration-500" />
                    <item.icon size={20} className="relative z-10 text-soft-gray group-hover:text-accent transition-colors" />
                  </div>
                  <div>
                    <p className="text-accent/60 font-mono text-[10px] tracking-widest uppercase mb-1">{item.label}</p>
                    {item.href ? (
                       <a href={item.href} className="text-white font-mono text-sm group-hover:text-accent transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-white font-mono text-sm">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-14 pt-8 border-t border-glass-border">
              <p className="text-soft-gray/50 font-mono text-[10px] uppercase tracking-widest mb-6">Available Networks</p>
              <div className="flex gap-4">
                {[
                  { icon: FaGithub, href: 'https://github.com/Aniket-01-WEB/portfolio', label: 'GitHub' },
                  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/aniket-dutta-746ba43a3', label: 'LinkedIn' },
                  { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="w-12 h-12 bg-dark-gray border border-glass-border rounded-sm flex items-center justify-center text-soft-gray hover:text-accent hover:border-accent/80 hover:bg-accent/10 transition-all shadow-[0_0_0_rgba(0,240,255,0)] hover:shadow-[0_0_15px_rgba(0,240,255,0.3)]"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <TiltCard>
              <form onSubmit={handleSubmit} className="space-y-6 bg-dark-gray/60 p-8 rounded-xl border border-glass-border relative holographic overflow-visible">
              
              {/* Corner decor */}
              <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-accent/30 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-neon-violet/30 pointer-events-none" />

              <div>
                <label htmlFor="name" className="block text-xs font-mono uppercase tracking-widest text-accent mb-2">
                  Entity Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`nav-input w-full px-4 py-3 bg-background border rounded-sm font-mono text-sm text-white focus:outline-none focus:border-accent focus:bg-accent/5 transition-all ${
                      errors.name ? 'border-neon-magenta' : 'border-glass-border'
                    }`}
                    placeholder="Enter designator..."
                  />
                  {/* Neon side indicator */}
                  <div className={`absolute left-0 top-0 bottom-0 w-[2px] ${formData.name ? 'bg-accent shadow-[0_0_8px_#00F0FF]' : 'bg-transparent'}`} />
                </div>
                {errors.name && <p className="text-neon-magenta font-mono text-[10px] mt-2 uppercase tracking-wider">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-mono uppercase tracking-widest text-accent mb-2">
                  Return Comm Link
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`nav-input w-full px-4 py-3 bg-background border rounded-sm font-mono text-sm text-white focus:outline-none focus:border-accent focus:bg-accent/5 transition-all ${
                      errors.email ? 'border-neon-magenta' : 'border-glass-border'
                    }`}
                    placeholder="node.address@network.com"
                  />
                  <div className={`absolute left-0 top-0 bottom-0 w-[2px] ${formData.email ? 'bg-accent shadow-[0_0_8px_#00F0FF]' : 'bg-transparent'}`} />
                </div>
                {errors.email && <p className="text-neon-magenta font-mono text-[10px] mt-2 uppercase tracking-wider">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-widest text-accent mb-2">
                  Payload Data
                </label>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`nav-input w-full px-4 py-3 bg-background border rounded-sm font-mono text-sm text-white focus:outline-none focus:border-accent focus:bg-accent/5 transition-all resize-none ${
                      errors.message ? 'border-neon-magenta' : 'border-glass-border'
                    }`}
                    placeholder="Initialize transmission sequence here..."
                  />
                  <div className={`absolute left-0 top-0 bottom-[4px] w-[2px] rounded-bl-sm ${formData.message ? 'bg-accent shadow-[0_0_8px_#00F0FF]' : 'bg-transparent'}`} />
                </div>
                {errors.message && <p className="text-neon-magenta font-mono text-[10px] mt-2 uppercase tracking-wider">{errors.message}</p>}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative w-full mt-4 py-4 bg-background border border-accent text-accent font-display font-bold tracking-widest uppercase rounded-sm overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300 hover:border-transparent"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accent via-neon-violet to-neon-magenta opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 group-hover:text-white transition-colors flex items-center justify-center gap-3">
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                      ENCRYPTING...
                    </>
                  ) : submitStatus === 'success' ? (
                    'TRANSMISSION COMPLETE'
                  ) : (
                    <>
                      TRANSMIT <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                    </>
                  )}
                </span>
              </motion.button>

              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 text-accent font-mono text-[10px] uppercase tracking-widest bg-dark-gray px-4 py-2 border border-accent/40 rounded-sm"
                >
                  Message decrypted and received via secure channel.
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 text-neon-magenta font-mono text-[10px] uppercase tracking-widest bg-dark-gray px-4 py-2 border border-neon-magenta/40 rounded-sm"
                >
                  Transmission failed. Network interference detected.
                </motion.div>
              )}
              </form>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
