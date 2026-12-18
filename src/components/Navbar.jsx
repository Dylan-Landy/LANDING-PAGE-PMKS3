import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Instagram, Menu, X } from 'lucide-react'
import { INSTAGRAM_URL, NAV_LINKS } from '../data/communityData'
import { EDITORIAL_EASE } from './MotionPrimitives'
import logoPmk from '../assets/LOGO_PMK.png';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`navbar ${scrolled && !menuOpen ? 'navbar--solid' : 'navbar--transparent'}`}>
        <div className="container navbar__inner">
          <a href="#top" className="navbar__brand" aria-label="PMK Salatiga Beranda">
            <img 
              src={logoPmk} 
              alt="Logo PMK Salatiga" 
              className="navbar__mark" 
            />
            <span>PMK SALATIGA</span>
          </a>

          <nav className="navbar__links" aria-label="Navigasi Utama">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="navbar__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__ig-cta"
              aria-label="Kunjungi Instagram PMK Salatiga"
            >
              <Instagram size={15} aria-hidden="true" />
              <span>@pmk.salatiga</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="navbar__toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu Navigasi Seluler"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          >
            <nav aria-label="Menu Mobile">
              <ul className="mobile-drawer__list">
                {NAV_LINKS.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.06, duration: 0.4, ease: EDITORIAL_EASE }}
                  >
                    <a href={item.href} className="mobile-drawer__link" onClick={closeMenu}>
                      <span>{item.label}</span>
                      <span className="mobile-drawer__index">0{idx + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mobile-drawer__footer">
              <p>Persekutuan Mahasiswa Kristen Salatiga</p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--yellow"
                onClick={closeMenu}
              >
                <Instagram size={17} aria-hidden="true" />
                <span>Ikuti @pmk.salatiga</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
