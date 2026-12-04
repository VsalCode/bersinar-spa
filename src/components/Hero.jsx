import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { contact, hero, nav, waLink } from '../content.js'
import { Icon, Sparkle } from './Icons.jsx'
import { Emblem, Logo } from './Logo.jsx'

/* Teratai garis tipis sebagai titik fokus adegan (pengganti foto). */
function LotusLine() {
  return (
    <svg className="scene__lotus" viewBox="0 0 240 150" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <circle cx="120" cy="14" r="5" />
        <path d="M120 24c16 24 18 58 0 96-18-38-16-72 0-96Z" />
        <path d="M116 118c-30-6-46-38-40-74 20 18 34 44 40 74Z" />
        <path d="M124 118c30-6 46-38 40-74-20 18-34 44-40 74Z" />
        <path d="M112 122c-38 4-66-14-80-40 32 4 60 18 80 40Z" />
        <path d="M128 122c38 4 66-14 80-40-32 4-60 18-80 40Z" />
        <path d="M108 126c-40 10-76 2-100-14 34-2 70 4 100 14Z" />
        <path d="M132 126c40 10 76 2 100-14-34-2-70 4-100 14Z" />
      </g>
    </svg>
  )
}

function NavBar({ stuck = false, open, onOpen }) {
  return (
    <div className={`hero__bar ${stuck ? 'is-stuck' : ''}`}>
      {stuck ? (
        <a href="#beranda" className="hero__mark hero__mark--logo" aria-label="Bersinar SPA, ke beranda">
          <Emblem size={40} tone="light" />
          <span>Bersinar Spa</span>
        </a>
      ) : (
        <span className="hero__mark">Home Spa</span>
      )}

      <nav className="pillnav" aria-label="Navigasi utama">
        {nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a
        className="hero__ig"
        href={`https://instagram.com/${contact.instagram}`}
        target="_blank"
        rel="noreferrer"
      >
        <Icon name="instagram" size={26} title="Instagram Bersinar SPA" />
      </a>

      <button
        type="button"
        className="hero__menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={onOpen}
      >
        <Icon name="menu" size={26} title="Buka menu" />
      </button>
    </div>
  )
}

export default function Hero() {
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)
  const slotRef = useRef(null)

  /* Navbar menempel di atas layar begitu posisi aslinya di hero sudah lewat. */
  useEffect(() => {
    const slot = slotRef.current
    if (!slot || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < 0),
      { threshold: 0 },
    )
    io.observe(slot)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="hero-wrap" id="beranda">
      {/* Header krem dengan logo lengkap (hlm. 8) */}
      <div className="topbar">
        <a href="#beranda" className="topbar__logo" aria-label="Bersinar SPA, ke beranda">
          <Logo size={64} />
        </a>
        <p className="topbar__meta">
          Spa panggilan premium
          <br />
          {contact.hours}
        </p>
      </div>

      <section className="hero" aria-label="Bersinar SPA">
        {/* Adegan latar: cahaya, air, teratai */}
        <div className="scene" aria-hidden="true">
          <div className="scene__beam" />
          <div className="scene__pool" />
          <div className="scene__water" />
          <LotusLine />
          <span className="scene__ring scene__ring--left" />
          <span className="scene__ring scene__ring--right" />
          <Sparkle className="scene__star scene__star--left" />
          <Sparkle className="scene__star scene__star--right" />
          <span className="scene__dot" />
        </div>

        <div className="hero__slot" ref={slotRef}>
          {stuck ? createPortal(<NavBar stuck open={open} onOpen={() => setOpen(true)} />, document.body) : (
            <NavBar open={open} onOpen={() => setOpen(true)} />
          )}
        </div>

        <div className="hero__content">
          <div className="hero__lead">
            <p>{hero.lead}</p>
            <a href="#layanan" className="hero__link">
              Lihat layanan <Icon name="arrow" size={18} />
            </a>
          </div>

          <a className="btn btn--primary hero__cta" href={waLink()} target="_blank" rel="noreferrer">
            Pesan sekarang
          </a>
        </div>

        <h1 className="hero__word" aria-label={`${hero.word} SPA, ${hero.tagline}`}>
          {hero.word.split('').map((ch, i) => (
            <span key={i} style={{ '--i': i }} aria-hidden="true">
              {ch}
            </span>
          ))}
        </h1>
      </section>

      {/* Menu ponsel */}
      <div
        id="mobile-menu"
        className={`mmenu ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
      >
        <button type="button" className="mmenu__close" onClick={() => setOpen(false)}>
          <Icon name="close" size={28} title="Tutup menu" />
        </button>
        <Logo tone="light" size={72} />
        <nav aria-label="Navigasi ponsel">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
