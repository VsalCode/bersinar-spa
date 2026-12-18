/*
 * Logo resmi Bersinar SPA: public/images/logo-ofc.png.
 * Semua logo dan lambang di situs memakai file ini; ruang kosong di
 * sekelilingnya dipotong lewat CSS (lihat bagian "Logo" di index.css).
 */
const OFFICIAL_LOGO = '/images/logo-ofc.png'

/* Lambang teratai saja: potongan bagian atas logo resmi. Tanpa `size`, lebar diatur lewat CSS. */
export function Emblem({ size, className = '' }) {
  return (
    <span
      className={`emblem ${className}`}
      style={{ width: size, backgroundImage: `url(${OFFICIAL_LOGO})` }}
      aria-hidden="true"
    />
  )
}

/* Logo lengkap: lambang + tulisan "BERSINAR SPA". */
export function Logo({ width = 146 }) {
  return <img className="logo" src={OFFICIAL_LOGO} alt="Bersinar SPA" style={{ width }} />
}
