import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { HERO_MEDIA } from '../data/communityData'
import { EDITORIAL_EASE, MagneticButton, WordReveal } from './MotionPrimitives'

export default function Hero() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.3])

  return (
    <section id="top" ref={sectionRef} className="hero" aria-label="Pembuka PMK Salatiga">
      <motion.div
        className="hero__media"
        style={reduceMotion ? undefined : { y: imageY, scale: imageScale }}
        initial={reduceMotion ? false : { scale: 1.1, opacity: 0.78 }}
        animate={{ scale: 1.04, opacity: 1 }}
        transition={{ duration: 1.5, ease: EDITORIAL_EASE }}
      >
        <img src={HERO_MEDIA.image} alt={HERO_MEDIA.alt} className="hero__img" loading="eager" />
      </motion.div>

      <div className="hero__scrim" aria-hidden="true" />

      <motion.div
        className="hero__deco-sun"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { y: [0, -12, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="hero__deco-sky"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { y: [0, 10, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="container hero__container"
        style={reduceMotion ? undefined : { opacity: contentOpacity }}
      >
        <motion.div
          className="hero__meta-row"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EDITORIAL_EASE }}
        >
          <div className="hero__tag">
            <span className="hero__tag-pill">Salatiga</span>
            <span>Persekutuan Mahasiswa Kristen Salatiga</span>
          </div>
          <span className="hero__tag-accent">Faith · Friendship · Joy · Growth</span>
        </motion.div>

        <div className="hero__headline-wrap">
          <h1 className="display-xl hero__headline">
            <span className="hero__headline-line">
              <WordReveal text="GROW" immediate delay={0.35} />
            </span>
            <span className="hero__headline-line">
              <WordReveal text="TOGETHER." immediate delay={0.48} italicWord="TOGETHER" />
            </span>
          </h1>
        </div>

        <div className="hero__bottom-grid">
          <div className="hero__sub-wrap">
            <motion.p
              className="hero__subheadline"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.65, ease: EDITORIAL_EASE }}
            >
              Berjalan dalam iman. Bertumbuh dalam kasih. Menjadi berkat di mana pun kita berada.
            </motion.p>

            <motion.div
              className="hero__cta-group"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.78, ease: EDITORIAL_EASE }}
            >
              <MagneticButton>
                <a href="#about" className="btn btn--yellow">
                  <span>Explore Community</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a href="#join" className="btn btn--outline-dark">
                  <span>Join Our Community</span>
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          <motion.a
            href="#about"
            className="hero__scroll"
            aria-label="Gulir ke bagian Tentang PMK Salatiga"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.95 }}
          >
            <span>Scroll to explore</span>
            <motion.span
              className="hero__scroll-circle"
              animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown size={16} aria-hidden="true" />
            </motion.span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
