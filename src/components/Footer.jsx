import { ArrowUpRight, Instagram } from 'lucide-react'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, NAV_LINKS } from '../data/communityData'
import logoPmk from '../assets/LOGO_PMK.png'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer" aria-label="Informasi kaki halaman PMK Salatiga">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#top" className="footer__identity" aria-label="PMK Salatiga, kembali ke beranda">
              <img src={logoPmk} alt="" className="footer__mark" />
              <span className="footer__wordmark">PMK SALATIGA</span>
            </a>
            <p className="footer__tagline">
              Persekutuan Mahasiswa Kristen Salatiga — Berjalan dalam iman, bertumbuh dalam kasih, dan
              menjadi berkat di mana pun kita berada.
            </p>
          </div>

          <div>
            <h3 className="footer__col-title">Navigasi</h3>
            <ul className="footer__list">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer__link">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#events" className="footer__link">
                  Agenda
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__col-title">Terhubung</h3>
            <ul className="footer__list">
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  <Instagram size={16} aria-hidden="true" />
                  <span>Instagram {INSTAGRAM_HANDLE}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
            <p className="footer__note">
              Kontak resmi dan pembaruan kegiatan tersedia melalui DM Instagram {INSTAGRAM_HANDLE}.
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; {currentYear} PMK Salatiga. Hak cipta dilindungi.</span>
          <span>Salatiga, Jawa Tengah</span>
        </div>
      </div>
    </footer>
  )
}
