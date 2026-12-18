import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1]

/**
 * Scroll-triggered editorial fade-up container.
 */
export function Reveal({ children, delay = 0, y = 26, className = '', as = 'div' }) {
  const Component = motion[as] || motion.div
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </Component>
  )
}

/**
 * Word-by-word masked headline reveal.
 */
export function WordReveal({ text, className = '', delay = 0, immediate = false, italicWord = '' }) {
  const words = text.split(' ')
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return (
      <span className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,!?]/g, '')
          const isItalic = italicWord && clean.toLowerCase() === italicWord.toLowerCase()
          return (
            <span key={`${word}-${idx}`}>
              {isItalic ? <em className="serif-italic">{word}</em> : word}
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          )
        })}
      </span>
    )
  }

  return (
    <span className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, '')
        const isItalic = italicWord && clean.toLowerCase() === italicWord.toLowerCase()
        const motionProps = immediate
          ? {
              initial: { y: '108%', opacity: 0 },
              animate: { y: '0%', opacity: 1 },
            }
          : {
              initial: { y: '108%', opacity: 0 },
              whileInView: { y: '0%', opacity: 1 },
              viewport: { once: true, amount: 0.25 },
            }

        return (
          <span key={`${word}-${idx}`} className="reveal-mask">
            <motion.span
              style={{ display: 'inline-block' }}
              {...motionProps}
              transition={{
                duration: 0.78,
                delay: delay + idx * 0.055,
                ease: EDITORIAL_EASE,
              }}
            >
              {isItalic ? <em className="serif-italic">{word}</em> : word}
            </motion.span>
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        )
      })}
    </span>
  )
}

/**
 * Subtle magnetic hover wrapper for primary CTA buttons.
 */
export function MagneticButton({ children, strength = 0.22, className = '' }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 })

  const handleMouseMove = (event) => {
    if (reduceMotion || !ref.current) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = event.clientX - (rect.left + rect.width / 2)
    const offsetY = event.clientY - (rect.top + rect.height / 2)
    x.set(offsetX * strength)
    y.set(offsetY * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={`magnetic-wrap ${className}`}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  )
}

/**
 * Scroll-linked parallax image wrapper.
 */
export function ParallaxImage({ src, alt, className = '', imgClassName = '', loading = 'lazy' }) {
  const containerRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <div ref={containerRef} className={className}>
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        className={imgClassName}
        style={reduceMotion ? undefined : { y }}
      />
    </div>
  )
}
