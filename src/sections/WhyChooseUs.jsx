import { SmartPicture } from '../components/SmartPicture.jsx'

const cards = [
  {
    title: 'Wo wir investieren',
    description:
        'Von etablierten Märkten bis hin zu Regionen mit hohem Potenzial beobachten wir Regulierung und politische Entwicklungen, damit wir früh auf veränderte Bedingungen reagieren und Wachstumsmöglichkeiten erschließen können.',
    image: {
      avif: '/images/optimized/where-we-invest-img.avif',
      webp: '/images/optimized/where-we-invest-img.webp',
      fallback: '/images/optimized/where-we-invest-img.png',
      alt: 'Illustration zur globalen Investmentabdeckung',
    },
  },
  {
    title: 'Transparenz, die Sie sehen können',
    description:
        'Sie erhalten klare Berichte über Positionen, Entscheidungsgrundlagen und Ergebnisse, damit Sie jederzeit verstehen, wie Ihre Vermögenswerte verwaltet werden und warum Entscheidungen getroffen wurden.',
    image: {
      avif: '/images/optimized/transparency-you-can-see-img.avif',
      webp: '/images/optimized/transparency-you-can-see-img.webp',
      fallback: '/images/optimized/transparency-you-can-see-img.png',
      alt: 'Illustration für transparentes Trading',
    },
  },
]

export function WhyChooseUs() {
  return (
      <section className="why" id="why">
        <div className="page__shell">
          <div className="why__tag">
          <span aria-hidden="true" className="tag__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                  d="M18.3334 5.62501H16.0093C15.5084 5.62501 15.2579 5.62501 15.0217 5.55349C14.7855 5.48198 14.5771 5.34305 14.1603 5.06518C13.5351 4.64837 12.8219 4.17289 12.4675 4.06561C12.1133 3.95834 11.7375 3.95834 10.9861 3.95834C9.96427 3.95834 9.3056 3.95834 8.84619 4.14864C8.38677 4.33894 8.02549 4.70024 7.30291 5.42281L6.66701 6.05871C6.50417 6.22155 6.42275 6.30298 6.37248 6.38336C6.18615 6.68135 6.2068 7.06422 6.4241 7.34044C6.48272 7.41495 6.57243 7.48714 6.75184 7.63153C7.41499 8.16521 8.37102 8.11194 8.97152 7.50786L10 6.47323H10.8334L15.8334 11.503C16.2936 11.966 16.2936 12.7166 15.8334 13.1796C15.3731 13.6426 14.6269 13.6426 14.1667 13.1796L13.75 12.7604M13.75 12.7604L11.25 10.2456M13.75 12.7604C14.2103 13.2234 14.2103 13.9741 13.75 14.437C13.2898 14.9 12.5436 14.9 12.0834 14.437L11.25 13.5987M11.25 13.5987C11.7103 14.0617 11.7103 14.8123 11.25 15.2753C10.7898 15.7382 10.0436 15.7382 9.58335 15.2753L8.33335 14.0178M11.25 13.5987L9.58335 11.9321M8.33335 14.0178L7.91669 13.5987M8.33335 14.0178C8.7936 14.4808 8.7936 15.2315 8.33335 15.6945C7.87312 16.1574 7.12693 16.1574 6.66669 15.6945L4.31366 13.2924C3.83015 12.7988 3.58839 12.5521 3.27865 12.4218C2.9689 12.2917 2.62342 12.2917 1.93247 12.2917H1.66669"
                  stroke="#6B6B6B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path d="M18.3333 12.2917H16.25" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M7.08335 5.62503H1.66669" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </span>
            <span>Warum wir</span>
          </div>

          <h2 className="why__title">Eine integrierte Sicht auf den Markt</h2>

          <p className="why__subtitle">
            Wir verbinden makroökonomische Zyklen, politische Veränderungen und Risikokontrollen in einem klaren Plan und
            passen das Engagement an Ihre Ziele an, um auch in unsicheren Zeiten einen stabileren Weg zu schaffen.
          </p>

          <div className="why__cards">
            {cards.map((card) => (
                <article key={card.title} className="why__card">
                  <h3 className="why__card-title">{card.title}</h3>
                  <p className="why__card-text">{card.description}</p>
                  <div className="why__card-visual">
                    <SmartPicture
                        avif={card.image.avif}
                        webp={card.image.webp}
                        fallback={card.image.fallback}
                        alt={card.image.alt}
                    />
                  </div>
                </article>
            ))}
          </div>
        </div>
      </section>
  )
}