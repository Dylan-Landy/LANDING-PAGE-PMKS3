import { motion } from 'framer-motion'
import { ACTIVITIES_LIST } from '../data/communityData'
import { EDITORIAL_EASE, Reveal, WordReveal } from './MotionPrimitives'

function ActivityCard({ item, mediaVariant, className = '', bordered = false }) {
  const accentStyle = {
    '--activity-accent': item.accent,
    '--activity-tint': item.tint,
  }

  return (
    <motion.article
      className={`activity-card ${bordered ? 'activity-duo__card' : ''} ${className}`}
      style={accentStyle}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
    >
      <div className={`activity-card__media activity-card__media--${mediaVariant}`}>
        <img src={item.image} alt={item.alt} className="activity-card__img" loading="lazy" />
        <span className="activity-card__badge">{item.category}</span>
      </div>
      <div className="activity-card__meta">
        <span>
          <span className="activity-card__accent-dot" aria-hidden="true" />
          {item.category}
        </span>
        <span aria-hidden="true">—</span>
      </div>
      <h3 className="activity-card__title">{item.title}</h3>
      <p className="activity-card__desc">{item.description}</p>
    </motion.article>
  )
}

function EditorialFeatureRow({ item, direction }) {
  const isRight = direction === 'feature-right'
  const accentStyle = {
    '--activity-accent': item.accent,
    '--activity-tint': item.tint,
  }

  return (
    <motion.article
      className={`activity-row activity-row--${direction}`}
      style={accentStyle}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.78, ease: EDITORIAL_EASE }}
    >
      <div className="activity-row__media">
        <div className="activity-card__media activity-card__media--landscape">
          <img src={item.image} alt={item.alt} className="activity-card__img" loading="lazy" />
          <span className="activity-card__badge">{item.category}</span>
        </div>
      </div>

      <div className="activity-row__content">
        <div className="activity-card">
          <div className="activity-card__meta">
            <span>
              <span className="activity-card__accent-dot" aria-hidden="true" />
              {item.category}
            </span>
            <span>{isRight ? 'PMK Salatiga' : 'Ritme Komunitas'}</span>
          </div>
          <h3 className="activity-card__title">{item.title}</h3>
          <p className="activity-card__desc">{item.description}</p>
        </div>
      </div>
    </motion.article>
  )
}

export default function Activities() {
  const [fellowship, worship, bibleStudy, retreat, movieNight, leadership, gathering, creative] =
    ACTIVITIES_LIST

  return (
    <section id="activities" className="section section--activities" aria-labelledby="activities-heading">
      <div className="container">
        <div className="activities__header">
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow__dot eyebrow__dot--sky" aria-hidden="true" />
                <span>Activities</span>
              </span>
            </Reveal>
            <h2 id="activities-heading" className="display-lg" style={{ marginTop: '0.85rem' }}>
              <WordReveal text="Life in Community." italicWord="Community" />
            </h2>
          </div>

          <Reveal delay={0.12} className="activities__intro">
            <p className="lead-copy">
              Dari persekutuan doa dan pendalaman Alkitab hingga nonton film bersama dan karya kreatif—setiap
              kegiatan dirancang agar mahasiswa dapat bertumbuh secara utuh dan menikmati kebersamaan yang
              penuh kehidupan.
            </p>
          </Reveal>
        </div>

        <div className="activities__editorial-list">
          <EditorialFeatureRow item={fellowship} direction="feature-left" />
          <EditorialFeatureRow item={worship} direction="feature-right" />

          <div className="activity-duo">
            <div className="activity-duo__item--wide">
              <ActivityCard item={bibleStudy} mediaVariant="wide" bordered />
            </div>
            <div className="activity-duo__item--tall">
              <ActivityCard item={retreat} mediaVariant="portrait" bordered />
            </div>
          </div>

          <EditorialFeatureRow item={movieNight} direction="feature-left" />
          <EditorialFeatureRow item={leadership} direction="feature-right" />

          <div className="activity-duo">
            <div className="activity-duo__item--wide">
              <ActivityCard item={gathering} mediaVariant="wide" bordered />
            </div>
            <div className="activity-duo__item--tall">
              <ActivityCard item={creative} mediaVariant="portrait" bordered />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
