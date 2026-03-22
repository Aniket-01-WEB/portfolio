import { useState, useEffect } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Loading from './components/Loading'
import CyberBackground from './components/CyberBackground'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <Router>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loading key="loading" />
        ) : (
          <div className="min-h-screen bg-background text-white relative flex flex-col pt-16">
            <CyberBackground />
            {/* The rest of the content sits on top */}
            <div className="relative z-10 w-full flex-grow">
              <Navbar />
              <main className="flex flex-col gap-12 sm:gap-24 mb-24">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Contact />
              </main>
              <Footer />
            </div>
          </div>
        )}
      </AnimatePresence>
    </Router>
  )
}

export default App

