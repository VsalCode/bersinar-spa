import { useId, useState } from 'react'

/*
 * Lambang teratai Bersinar SPA (versi vektor sementara).
 * Ganti dengan file logo resmi bila sudah tersedia: cukup ubah komponen ini.
 */
export function Emblem({ size = 48, tone = 'gold', className = '' }) {
  const id = useId()
  const stops =
    tone === 'light'
      ? ['#FBE6A6', '#F0C75E', '#C99A2E']
      : ['#F0C75E', '#B8860B', '#7A4F08']

  return (
    <svg
      className={className}
      width={size}
      height={size * 0.6}
      viewBox="0 0 200 120"
      role="img"
      aria-label="Lambang Bersinar SPA"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={stops[0]} />
          <stop offset=".55" stopColor={stops[1]} />
          <stop offset="1" stopColor={stops[2]} />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        <path d="M100 6c15 18 19 38 0 64-19-26-15-46 0-64zm0 9c-9 14-10 29 0 46 10-17 9-32 0-46z" />
        <circle cx="100" cy="36" r="7" />
        <path d="M101 46c-10 6-9 16 1 24-5-8-3-15 6-20z" />
        <path d="M94 76C70 72 60 50 64 30c10 16 24 28 30 46z" />
        <path d="M106 76c24-4 34-26 30-46-10 16-24 28-30 46z" />
        <path d="M90 82c-30 2-50-12-62-28 24 4 46 12 62 28z" />
        <path d="M110 82c30 2 50-12 62-28-24 4-46 12-62 28z" />
        <path d="M14 100c40-22 76-6 102-8 26-2 46-12 72-6-22 2-42 16-72 18-30 2-64-12-102-4z" />
      </g>
    </svg>
  )
}

/*
 * Logo resmi (file dari Google Drive Bersinar SPA).
 * File: public/images/logo-ofc.png.
 * Bila file gagal dimuat, otomatis memakai logo vektor sementara di bawah.
 */
export const OFFICIAL_LOGO = '/images/logo-ofc.png'

/* Logo lengkap: lambang + logotype "BERSINAR" dan "SPA" bergaris. */
export function Logo({ tone = 'gold', size = 56, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (!failed) {
    return (
      <span className={`logo logo--img ${className}`}>
        <img
          src={OFFICIAL_LOGO}
          alt="Bersinar SPA"
          style={{ width: size * 2.6, height: 'auto' }}
          onError={() => setFailed(true)}
        />
      </span>
    )
  }

  return (
    <span className={`logo logo--${tone} ${className}`}>
      <Emblem size={size} tone={tone} />
      <span className="logo__type">
        <span className="logo__name">Bersinar</span>
        <span className="logo__spa">Spa</span>
      </span>
    </span>
  )
}
