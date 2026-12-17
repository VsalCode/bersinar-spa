import { contact, essence, faq, gallery, promises, services, steps, waLink } from '../content.js'
import { Icon } from './Icons.jsx'
import { Emblem } from './Logo.jsx'

/* Garis ganda emas dengan tulisan di tengah sebagai pemisah (hlm. 7). */
export function Divider({ label = 'Spa', light = false }) {
  return (
    <div className={`divider ${light ? 'divider--light' : ''}`} aria-hidden="true">
      <span className="divider__lines" />
      <span className="divider__label">{label}</span>
      <span className="divider__lines" />
    </div>
  )
}

function SectionHead({ eyebrow, title, lead, align = 'left' }) {
  return (
    <div className={`shead shead--${align}`} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="shead__title">{title}</h2>
      {lead && <p className="shead__lead">{lead}</p>}
    </div>
  )
}

export function About() {
  return (
    <section className="section about" id="tentang">
      <div className="about__grid">
        <SectionHead eyebrow={essence.eyebrow} title={essence.title} lead={essence.lead} />
        <div className="about__text" data-reveal>
          <p>{essence.body}</p>
          <ul className="values" aria-label="Kepribadian kami">
            {essence.values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="meaning" data-reveal>
        <Emblem className="meaning__mark" size={520} />
        <div className="meaning__ring" aria-hidden="true" />
        <figure className="meaning__photo">
          <img src={essence.meaning.image} alt={essence.meaning.imageAlt} loading="lazy" />
        </figure>
        <div className="meaning__body">
          <Emblem size={84} />
          <h3>{essence.meaning.title}</h3>
          <p>{essence.meaning.body}</p>
        </div>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section className="section services" id="layanan">
      <SectionHead
        eyebrow="Layanan"
        title="Perawatan pilihan"
        lead="Setiap perawatan dilakukan di rumah Anda, dengan perlengkapan yang kami bawa sendiri."
      />

      <ul className="cards">
        {services.map((s, i) => (
          <li
            key={s.name}
            className={`card ${s.accent ? `card--${s.accent}` : ''}`}
            data-reveal
            style={{ '--d': `${(i % 3) * 90}ms` }}
          >
            <span className="card__icon">
              <Icon name={s.icon} size={28} />
            </span>
            {s.soon && <span className="card__badge">Segera hadir</span>}
            <h3 className="card__name">{s.name}</h3>
            <p className="card__desc">{s.desc}</p>
            <ul className="card__items">
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            {s.soon ? (
              <a
                className="card__link"
                href={waLink(`Halo Bersinar SPA, saya ingin bertanya tentang ${s.name}.`)}
                target="_blank"
                rel="noreferrer"
              >
                Tanya admin <Icon name="arrow" size={16} />
              </a>
            ) : (
              <a
                className="card__link"
                href={waLink(`Halo Bersinar SPA, saya ingin memesan ${s.name}.`)}
                target="_blank"
                rel="noreferrer"
              >
                Pesan {s.name} <Icon name="arrow" size={16} />
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Gallery() {
  return (
    <section className="section gallery" aria-labelledby="gallery-title">
      <div className="gallery__head" data-reveal>
        <p className="eyebrow">{gallery.eyebrow}</p>
        <h2 id="gallery-title" className="shead__title">
          {gallery.title}
        </h2>
        <p className="shead__lead">{gallery.lead}</p>
      </div>

      <ul className="gallery__grid">
        {gallery.items.map((g, i) => (
          <li key={g.src} data-reveal style={{ '--d': `${i * 120}ms` }}>
            <figure>
              <img src={g.src} alt={g.alt} loading="lazy" />
              <figcaption>{g.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Steps() {
  return (
    <section className="section steps" id="cara-pesan">
      <SectionHead eyebrow="Cara memesan" title="Tiga langkah, lalu bersantai" align="center" />

      <ol className="steps__list">
        {steps.map((s, i) => (
          <li key={s.no} data-reveal style={{ '--d': `${i * 120}ms` }}>
            <span className="steps__no">{s.no}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>

      <Divider />

      <ul className="promises">
        {promises.map((p, i) => (
          <li key={p.title} data-reveal style={{ '--d': `${i * 90}ms` }}>
            <Icon name="lotus" size={26} />
            <div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Faq() {
  return (
    <section className="section faq" id="faq">
      <SectionHead
        eyebrow="FAQ"
        title="Pertanyaan yang sering diajukan"
        lead="Belum menemukan jawabannya? Tanyakan langsung ke admin kami."
        align="center"
      />

      <div className="faq__list">
        {faq.map((f, i) => {
          const List = f.ordered ? 'ol' : 'ul'
          return (
            <details key={f.q} className="faq__item" data-reveal style={{ '--d': `${Math.min(i, 5) * 60}ms` }}>
              <summary>
                <span>{f.q}</span>
                <Icon name="plus" size={20} className="faq__icon" />
              </summary>
              <div className="faq__answer">
                {f.a?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {f.list && (
                  <List>
                    {f.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </List>
                )}
              </div>
            </details>
          )
        })}
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="section contact" id="kontak">
      <svg className="contact__lotus" viewBox="0 0 240 150" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth=".6" strokeLinecap="round">
          <circle cx="120" cy="14" r="5" />
          <path d="M120 24c16 24 18 58 0 96-18-38-16-72 0-96Z" />
          <path d="M116 118c-30-6-46-38-40-74 20 18 34 44 40 74Z" />
          <path d="M124 118c30-6 46-38 40-74-20 18-34 44-40 74Z" />
          <path d="M112 122c-38 4-66-14-80-40 32 4 60 18 80 40Z" />
          <path d="M128 122c38 4 66-14 80-40-32 4-60 18-80 40Z" />
        </g>
      </svg>

      <div className="contact__inner" data-reveal>
        <p className="eyebrow">Kontak</p>
        <h2 className="contact__title">
          Saatnya Anda
          <br />
          bersinar kembali
        </h2>
        <p className="contact__lead">Kabari kami kapan dan di mana. Sisanya, biar kami yang mengurus.</p>

        <a className="btn btn--primary contact__cta" href={waLink()} target="_blank" rel="noreferrer">
          <Icon name="chat" size={20} /> Pesan sekarang
        </a>

        <ul className="contact__info">
          <li>
            <Icon name="chat" size={20} />
            <a href={waLink()} target="_blank" rel="noreferrer">
              {contact.whatsappDisplay}
            </a>
          </li>
          <li>
            <Icon name="clock" size={20} />
            <span>{contact.hours}</span>
          </li>
          <li>
            <Icon name="pin" size={20} />
            <span>{contact.area}</span>
          </li>
        </ul>
      </div>
    </section>
  )
}
