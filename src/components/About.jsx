import { ArrowRight, Sparkles } from 'lucide-react'
import { ABOUT_PILLARS } from '../data/communityData'
import { MagneticButton, Reveal, WordReveal } from './MotionPrimitives'

export default function About() {
  return (
    <section id="about" className="section section--cream" aria-labelledby="about-heading">
      <div className="deco-orb about__deco-blob" aria-hidden="true" />

      <div className="container about__grid">
        <div className="about__left">
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              <span>About PMK Salatiga</span>
            </span>
          </Reveal>

          <h2 id="about-heading" className="display-lg">
            <WordReveal text="A space to belong." italicWord="belong" />
          </h2>

          <Reveal delay={0.12}>
            <p className="about__pullquote">
              Lebih dari sekadar pertemuan rutin—PMK Salatiga adalah rumah bersama bagi mahasiswa untuk
              mengenal Tuhan, menemukan sahabat, dan melangkah dengan penuh sukacita.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="about__flower-accent" aria-hidden="true">
              <Sparkles size={16} color="#76B77A" />
              <span>Bertumbuh bersama di kota Salatiga</span>
            </div>
          </Reveal>
        </div>

        <div className="about__right">
          <Reveal>
            <p className="lead-copy">
              Di tengah fase perkuliahan yang penuh dinamika, setiap mahasiswa membutuhkan tempat untuk
              berpulang dan bertumbuh. PMK Salatiga hadir sebagai ruang persekutuan yang hangat, terbuka,
              dan saling menopang di dalam kasih Kristus.
            </p>
          </Reveal>

          <ul className="about__pillars" aria-label="Pilar kehidupan komunitas PMK Salatiga">
            {ABOUT_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.number} as="li" delay={0.05 * index} className="about__pillar">
                <span className="about__pillar-num" aria-hidden="true">
                  {pillar.number}
                </span>
                <div>
                  <h3 className="about__pillar-title">{pillar.title}</h3>
                  <p className="about__pillar-desc">{pillar.description}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.15}>
            <MagneticButton>
              <a href="#activities" className="btn btn--dark">
                <span>Lihat Kehidupan Komunitas</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </MagneticButton>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
