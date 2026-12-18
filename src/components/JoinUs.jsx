import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Instagram, MessageCircle } from 'lucide-react'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/communityData'
import { MagneticButton, Reveal, WordReveal } from './MotionPrimitives'

export default function JoinUs() {
  const [copied, setCopied] = useState(false)

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(INSTAGRAM_HANDLE)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.open(INSTAGRAM_URL, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <section id="join" className="section section--forest join" aria-labelledby="join-heading">
      <motion.div
        className="join__halo"
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.65, 0.95, 0.65] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="join__halo-secondary" aria-hidden="true" />

      <div className="container">
        <div className="join__inner">
          <Reveal>
            <span className="eyebrow eyebrow--light">
              <span className="eyebrow__dot" aria-hidden="true" />
              <span>Join Our Community</span>
            </span>
          </Reveal>


          <Reveal delay={0.12}>
            <p className="lead-copy lead-copy--light join__desc">
              Ingin mengenal PMK Salatiga lebih dekat? Mari terhubung dan temukan ruang untuk bertumbuh
              bersama.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="join__actions">
              <MagneticButton>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--lime"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Connect With Us</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-light"
                >
                  <Instagram size={18} aria-hidden="true" />
                  <span>Follow Instagram</span>
                </a>
              </MagneticButton>

              <button
                type="button"
                onClick={handleCopyHandle}
                className="btn btn--outline-light"
                aria-label="Salin akun Instagram @pmk.salatiga"
              >
                {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                <span>{copied ? 'Disalin: @pmk.salatiga' : INSTAGRAM_HANDLE}</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
