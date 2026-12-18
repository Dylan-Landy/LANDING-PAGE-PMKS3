import { COMMUNITY_STORY } from '../data/communityData'
import { ParallaxImage, Reveal, WordReveal } from './MotionPrimitives'

export default function Community() {
  return (
    <section id="story" className="section section--deep community" aria-labelledby="community-heading">
      <div className="container">
        <div className="community__top">
          <div>
            <Reveal>
              <span className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" aria-hidden="true" />
                <span>Our Story</span>
              </span>
            </Reveal>
            <h2 id="community-heading" className="display-lg" style={{ marginTop: '0.85rem' }}>
              <WordReveal text="We grow better when we grow together." italicWord="together" />
            </h2>
          </div>

          <Reveal delay={0.14} className="community__story-body">
            <p className="lead-copy lead-copy--light">
              Masa kuliah bukan perjalanan yang harus dijalani sendirian. Di PMK Salatiga, kami percaya
              iman bertumbuh paling sehat ketika dirawat bersama—lewat doa yang tulus, telinga yang mau
              mendengar, dan langkah kecil yang saling menguatkan.
            </p>
            <p className="lead-copy lead-copy--light">
              Dari ruang kelas hingga persekutuan sore, setiap orang datang dengan cerita yang berbeda,
              lalu pulang dengan keberanian baru untuk menjadi berkat.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ParallaxImage
            src={COMMUNITY_STORY.image}
            alt={COMMUNITY_STORY.alt}
            className="community__frame"
            imgClassName="community__img"
          />
        </Reveal>

        <Reveal delay={0.18}>
          <div className="community__caption-bar">
            <span>Persekutuan Mahasiswa Kristen Salatiga</span>
            <span className="serif-italic">Berjalan bersama dalam iman, kasih, dan pengharapan.</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
