import { AnimatedCounter } from '../components/AnimatedCounter.jsx'
import { SmartPicture } from '../components/SmartPicture.jsx'

const stats = [
  { value: '0.0 pips', label: 'Spreads from' },
  { countTo: 350, suffix: '+', label: 'Instruments across markets' },
  { value: '24/5', label: 'Rapid withdrawals and support' },
]

export function Hero() {
  const { VITE_REGISTER = '#' } = import.meta.env

  return (
    <section className="hero">
      <div className="page__shell hero__grid">
        <div className="hero__content">
          <h1 className="hero__headline">Invest globally. Protect what you’ve built.</h1>
          <p className="hero__description">
            Long-range portfolio design that pairs sustainable growth with disciplined capital protection built for a
            world that never stands still.
          </p>
          <div className="hero__actions">
            <a className="hero__primary" href={VITE_REGISTER}>
              <span>Let’s start trading</span>
              <span className="hero__primary-icon" aria-hidden="true">
                <svg
                  width="54"
                  height="54"
                  viewBox="0 0 54 54"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0)">
                    <rect width="54" height="54" rx="27" fill="white" />
                    <path
                      d="M21.3431 21.3431V23.3372L29.2415 23.3443L20.636 31.9497L22.0502 33.364L30.6557 24.7585L30.6628 32.6569H32.6568V21.3431H21.3431Z"
                      fill="black"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0">
                      <rect width="54" height="54" rx="27" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </span>
            </a>
          </div>
        </div>
        <div className="hero__visual">
          <SmartPicture
            avif="/images/optimized/hero-img.avif"
            webp="/images/optimized/hero-img.webp"
            fallback="/images/optimized/hero-img.png"
            alt="Abstract globe visual"
          />
        </div>
      </div>
      <div className="page__shell hero__stats">
        {stats.map((item) => (
          <div key={item.label} className="hero__stat">
            <p className="hero__stat-value">
              {item.countTo !== undefined ? (
                <AnimatedCounter to={item.countTo} suffix={item.suffix || ''} duration={1400} />
              ) : (
                item.value
              )}
            </p>
            <p className="hero__stat-label">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
