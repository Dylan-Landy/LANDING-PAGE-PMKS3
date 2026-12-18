import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Activities from './components/Activities'
import Community from './components/Community'
import Gallery from './components/Gallery'
import Events from './components/Events'
import JoinUs from './components/JoinUs'
import Footer from './components/Footer'
import { EDITORIAL_EASE } from './components/MotionPrimitives'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}

export default function App() {
  const reduceMotion = useReducedMotion()
  const [loading, setLoading] = useState(!reduceMotion)

  useEffect(() => {
    if (reduceMotion) {
      setLoading(false)
      return undefined
    }
    const timer = setTimeout(() => setLoading(false), 820)
    return () => clearTimeout(timer)
  }, [reduceMotion])

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />

      <AnimatePresence>
        {loading && (
          <motion.div
            className="page-loader"
            aria-hidden="true"
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
          >
            <motion.span
              className="page-loader__wordmark"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            >
              PMK SALATIGA
            </motion.span>
            <motion.span
              className="page-loader__sub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.12 }}
            >
              Grow Together.
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Activities />
        <Community />
        <Gallery />
        <Events />
        <JoinUs />
      </main>

      <Footer />
    </MotionConfig>
  )
}
