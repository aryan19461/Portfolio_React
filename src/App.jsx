import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Header from './components/Header'
import About from './components/About'
import Education from './components/Education'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import SectionDivider from './components/SectionDivider'
import Publications from './components/Publications'
import Sustainability from './components/Sustainability'

export default function App() {
  const [active, setActive] = useState('home')
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })

  useEffect(() => {
    const handler = (e) => {
      const a = e.target.closest("a[href^='#']")
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      const el = document.getElementById(id)
      if (el) {
        e.preventDefault()
        if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`)
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
    document.addEventListener('click', handler)
    const initialHash = window.location.hash.slice(1)
    const frame = window.requestAnimationFrame(() => {
      if (initialHash) document.getElementById(initialHash)?.scrollIntoView({ block: 'start' })
    })
    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('click', handler)
    }
  }, [])

  useEffect(() => {
    const ids = ['home','about','education','projects','publications','sustainability','contact']
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 selection:bg-cyan-400/30">
      <motion.div style={{ scaleX }} className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400" />
      <Navbar active={active} />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Header />
        <SectionDivider />
        <About />
        <SectionDivider subtle />
        <Education />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Publications />
        <SectionDivider />
        <Sustainability />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
