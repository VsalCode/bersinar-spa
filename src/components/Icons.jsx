/*
 * Ikon garis tipis satu ketebalan (1,5 px), ujung membulat (Brand Guideline hlm. 7).
 * Warna mengikuti currentColor: pakai Emas Bersinar atau Emas Tua.
 */
const paths = {
  lotus: (
    <>
      <path d="M12 4.5c2 2.4 2.6 5.4 0 9.5-2.6-4.1-2-7.1 0-9.5Z" />
      <path d="M11 15.5c-3.8-.4-6-3.4-5.6-7.2 2.6 1.6 4.6 4 5.6 7.2Z" />
      <path d="M13 15.5c3.8-.4 6-3.4 5.6-7.2-2.6 1.6-4.6 4-5.6 7.2Z" />
      <path d="M3 18.5c3.2-1.6 6.2-.4 9-.4s5.8-1.2 9 .4" />
    </>
  ),
  hands: (
    <>
      <path d="M5 13.5c2.2-3.5 4.8-5.6 7-6 2.2.4 4.8 2.5 7 6" />
      <path d="M7.5 16c1.4-1.9 2.9-3 4.5-3.2 1.6.2 3.1 1.3 4.5 3.2" />
      <path d="M3.5 19.5c2.8-.9 5.6-1.3 8.5-1.3s5.7.4 8.5 1.3" />
      <circle cx="12" cy="4.5" r="1.3" />
    </>
  ),
  drop: (
    <>
      <path d="M12 3.5c3 3.6 5.5 6.8 5.5 10a5.5 5.5 0 0 1-11 0c0-3.2 2.5-6.4 5.5-10Z" />
      <path d="M9.5 14.5c.3 1.3 1.2 2.2 2.5 2.5" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-7.5 5-12.5 14-14-0.5 9-5.5 14-14 14Z" />
      <path d="M5 19c3-4.5 6-7.5 10-10" />
    </>
  ),
  mother: (
    <>
      <circle cx="12" cy="5" r="1.8" />
      <path d="M12 8.5c-2.4 0-3.8 2.2-3.8 5 0 2 .8 3.4 1.8 4.5M12 8.5c1.4 0 2.6.8 3.2 2.2" />
      <path d="M13.2 12.2c2.4.2 3.8 1.9 3.6 3.9-.2 1.8-1.8 2.9-3.6 2.9H10" />
      <path d="M5 20.5c4.6-1 9.4-1 14 0" />
    </>
  ),
  flame: (
    <>
      <path d="M12 3.5c.6 3 3.6 4.6 4.6 8 1.1 3.8-1.4 8-4.6 8s-5.7-3.4-4.9-7c.4-1.8 1.5-2.8 2.3-3.6.3 1.4 1 2.3 1.8 2.6-.4-2.8.2-5.6.8-8Z" />
      <path d="M10.2 16.5c.3 1 1 1.6 1.8 1.6" />
    </>
  ),
  family: (
    <>
      <circle cx="7.5" cy="6" r="1.9" />
      <circle cx="16.5" cy="6" r="1.9" />
      <circle cx="12" cy="11.5" r="1.4" />
      <path d="M4 19.5v-6c0-2 1.5-3.5 3.5-3.5S11 11.5 11 13" />
      <path d="M20 19.5v-6c0-2-1.5-3.5-3.5-3.5S13 11.5 13 13" />
      <path d="M9.5 19.5v-2.5c0-1.4 1.1-2.5 2.5-2.5s2.5 1.1 2.5 2.5v2.5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r=".6" fill="currentColor" />
    </>
  ),
  chat: (
    <>
      <path d="M4.5 19.5l1.1-3.6A7.8 7.8 0 1 1 8.4 18.6l-3.9.9Z" />
      <path d="M9 10.5h6M9 13.5h3.5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
}

export function Icon({ name, size = 24, className = '', title }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      {paths[name]}
    </svg>
  )
}

/* Bintang empat sudut tipis, penanda titik potong garis seperti pada referensi. */
export function Sparkle({ size = 22, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0Z"
        fill="currentColor"
      />
    </svg>
  )
}
