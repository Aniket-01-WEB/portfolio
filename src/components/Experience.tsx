import { motion } from 'framer-motion'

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
    company: 'Tech Company Inc.',
    role: 'Senior Full Stack Developer',
    period: '2022 - Present',
    description: 'Led development of microservices architecture, mentored junior developers, and implemented CI/CD pipelines.',
    technologies: ['React', 'Node.js', 'AWS', 'Docker'],
  },
  {
    id: 2,
    company: 'StartupXYZ',
    role: 'Full Stack Developer',
    period: '2020 - 2022',
    description: 'Built scalable web applications from scratch, integrated third-party APIs, and optimized database performance.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'GraphQL'],
  },
  {
    id: 3,
    company: 'Digital Agency',
    role: 'Frontend Developer',
    period: '2018 - 2020',
    description: 'Developed responsive websites and web applications for various clients using modern JavaScript frameworks.',
    technologies: ['React', 'Vue.js', 'Tailwind CSS', 'Figma'],
  },
]

const education = [
  {
    id: 1,
    institution: 'University of Technology',
    degree: 'Bachelor of Computer Science',
    period: '2014 - 2018',
    description: 'Specialized in Software Engineering with focus on web technologies.',
  },
  {
    id: 2,
    institution: 'Tech Bootcamp',
    degree: 'Full Stack Web Development',
    period: '2018',
    description: 'Intensive 12-week program focused on modern web development.',
  },
]

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            My professional journey and educational background
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-accent">Work Experience</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent to-transparent" />

              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    className="relative pl-8"
                  >
                    {/* Timeline dot */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                      className="absolute left-0 top-1 w-3 h-3 bg-accent rounded-full -translate-x-1/2"
                    />

                    <div className="glass p-6 rounded-lg hover:border-accent/30 transition-all">
                      <span className="text-accent text-sm font-mono">{exp.period}</span>
                      <h4 className="text-xl font-semibold mt-2">{exp.role}</h4>
                      <p className="text-gray-400 mt-1">{exp.company}</p>
                      <p className="text-gray-500 mt-3 text-sm">{exp.description}</p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 text-xs bg-dark-gray text-gray-400 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-accent">Education</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-texas-yellow to-transparent" />

              <div className="space-y-8">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    className="relative pl-8"
                  >
                    {/* Timeline dot */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                      className="absolute left-0 top-1 w-3 h-3 bg-texas-yellow rounded-full -translate-x-1/2"
                    />

                    <div className="glass p-6 rounded-lg hover:border-texas-yellow/30 transition-all">
                      <span className="text-texas-yellow text-sm font-mono">{edu.period}</span>
                      <h4 className="text-xl font-semibold mt-2">{edu.degree}</h4>
                      <p className="text-gray-400 mt-1">{edu.institution}</p>
                      <p className="text-gray-500 mt-3 text-sm">{edu.description}</p>
                    </div>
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
