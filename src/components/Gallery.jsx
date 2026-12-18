import { motion } from 'framer-motion'
import { ArrowUpRight, Info, Instagram } from 'lucide-react'
import { GALLERY_MOMENTS, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/communityData'
import { EDITORIAL_EASE, MagneticButton, Reveal, WordReveal } from './MotionPrimitives'

export default function Gallery() {
  return (
    <section id="moments" className="section section--offwhite" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="gallery__header">
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                <span>Moments on Instagram</span>
              </span>
            </Reveal>
            <h2 id="gallery-heading" className="display-lg" style={{ marginTop: '0.85rem' }}>
              <WordReveal text="Captured in Fellowship." italicWord="Fellowship" />
            </h2>
          </div>

          <Reveal delay={0.1}>
            <MagneticButton>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark"
              >
                <Instagram size={17} aria-hidden="true" />
                <span>Lihat {INSTAGRAM_HANDLE}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </MagneticButton>
          </Reveal>
        </div>

        <div className="gallery__masonry">
          {GALLERY_MOMENTS.map((item, idx) => (
            <motion.a
              key={item.id}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`gallery__tile ${item.tileClass}`}
              aria-label={`${item.title} — Buka Instagram ${INSTAGRAM_HANDLE}`}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.72, delay: idx * 0.06, ease: EDITORIAL_EASE }}
            >
              <img src={item.image} alt={item.alt} className="gallery__img" loading="lazy" />
              <div className="gallery__overlay">
                <span className="gallery__tile-cat">{item.category}</span>
                <div className="gallery__tile-title">
                  <span>{item.title}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
