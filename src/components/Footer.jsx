import { contact, hero, nav, waLink } from '../content.js'
import { Icon } from './Icons.jsx'
import { Logo } from './Logo.jsx'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <Logo tone="light" size={80} />
          <p className="footer__tag">{hero.tagline}</p>
        </div>

        <nav className="footer__nav" aria-label="Navigasi bawah">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer__contact">
          <a href={waLink()} target="_blank" rel="noreferrer">
            <Icon name="chat" size={18} /> {contact.whatsappDisplay}
          </a>
          <a href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noreferrer">
            <Icon name="instagram" size={18} /> @{contact.instagram}
          </a>
          <span>
            <Icon name="clock" size={18} /> {contact.hours}
          </span>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Bersinar SPA</p>
        <p>Bersinar dari dalam, pulih di rumah.</p>
      </div>
    </footer>
  )
}

/* Tombol "Pesan sekarang" selalu terlihat di ponsel (hlm. 8). */
export function MobileCta() {
  return (
    <div className="mcta">
      <a className="btn btn--primary" href={waLink()} target="_blank" rel="noreferrer">
        <Icon name="chat" size={20} /> Pesan sekarang
      </a>
    </div>
  )
}
