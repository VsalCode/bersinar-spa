import { useEffect } from 'react'
import { Footer, MobileCta } from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import { About, Contact, Gallery, Promo, Services, Steps } from './components/Sections.jsx'
import './styles/hero.css'
import './styles/sections.css'
import './styles/footer.css'

/* Menampilkan elemen [data-reveal] dengan halus saat masuk layar. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useReveal()

  return (
    <>
      <Hero />
      <main>
        <About />
        <Services />
        <Gallery />
        <Steps />
        <Promo />
        <Contact />
      </main>
      <Footer />
      <MobileCta />
    </>
  )
}
