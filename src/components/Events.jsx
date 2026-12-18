import { motion } from 'framer-motion'
import { ArrowRight, Calendar, Instagram } from 'lucide-react'
import { EVENT_PLACEHOLDERS, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/communityData'
import { EDITORIAL_EASE, Reveal, WordReveal } from './MotionPrimitives'

export default function Events() {
  return (
    <section id="events" className="section section--beige" aria-labelledby="events-heading">
      <div className="container">
        <div className="events__header">
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow__dot" aria-hidden="true" />
                <span>Upcoming Rhythm</span>
              </span>
            </Reveal>
            <h2 id="events-heading" className="display-lg" style={{ marginTop: '0.85rem' }}>
              <WordReveal text="Gatherings & Moments Ahead." italicWord="Moments" />
            </h2>
          </div>

          <Reveal delay={0.1}>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--forest"
            >
              <Instagram size={17} aria-hidden="true" />
              <span>Jadwal Resmi via Instagram</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div className="events__placeholder-banner">
            <span>
              <strong>Catatan Jadwal:</strong> Informasi tanggal dan lokasi kegiatan resmi dipublikasikan
              melalui <strong>{INSTAGRAM_HANDLE}</strong>. Slot di bawah disiapkan sebagai template agenda.
            </span>
          </div>
        </Reveal>

        <div className="events__list">
          {EVENT_PLACEHOLDERS.map((item, index) => (
            <motion.article
              key={item.id}
              className="event-card"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: EDITORIAL_EASE }}
            >
              <div className="event-card__media">
                <img src={item.image} alt={item.alt} className="event-card__img" loading="lazy" />
                <span className="event-card__status">{item.status}</span>
              </div>

              <div className="event-card__body">
                <div className="event-card__date">
                  <Calendar size={15} aria-hidden="true" />
                  <span>{item.date}</span>
                </div>
                <h3 className="event-card__title">{item.title}</h3>
                <p className="event-card__desc">{item.description}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="event-card__action"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
