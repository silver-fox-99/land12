import { useMemo, useState } from 'react'

export function Header() {
  const navItems = [
    { label: 'Warum wir', href: '#why' },
    { label: 'So funktioniert es', href: '#how' },
    { label: 'Preise', href: '#pricing' },
    { label: 'Handelsansicht', href: '#trade' },
    { label: 'FAQ', href: '#faqs' },
    { label: 'Kontakt', href: '#contact' },
  ]

  const { VITE_LOGO = '', VITE_LOGIN = '#', VITE_REGISTER = '#' } = import.meta.env
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const renderLogo = useMemo(
      () =>
          VITE_LOGO ? (
              <a className="logo" href="#top">
                <img src={VITE_LOGO} alt="Logo" />
              </a>
          ) : (
              <a className="logo" href="#top">
                Logo
              </a>
          ),
      [VITE_LOGO],
  )

  return (
      <header className="site__header">
        <div className="site__bar">
          {renderLogo}

          <div className="nav-shell">
            <nav className="nav nav--desktop" aria-label="Hauptnavigation">
              {navItems.map((item) => (
                  <a key={item.label} className="nav__link" href={item.href}>
                    {item.label}
                  </a>
              ))}
            </nav>
          </div>

          <div className="header__actions">
            <a className="header__login" href={VITE_LOGIN}>
              Anmelden
            </a>

            <a className="cta" href={VITE_REGISTER}>
              Konto eröffnen
            </a>

            <button
                className="menu-toggle"
                type="button"
                aria-label={isMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
                onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <span />
            </button>
          </div>
        </div>

        <div className={`mobile-menu${isMenuOpen ? ' mobile-menu--open' : ''}`}>
          <div className="mobile-menu__content">
            <div className="mobile-menu__header">
              {renderLogo}

              <button
                  className="mobile-menu__close"
                  type="button"
                  aria-label="Menü schließen"
                  onClick={() => setIsMenuOpen(false)}
              >
                ×
              </button>
            </div>

            {navItems.map((item) => (
                <a
                    key={item.label}
                    className="mobile-menu__link"
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
            ))}

            <a className="mobile-menu__link" href={VITE_LOGIN} onClick={() => setIsMenuOpen(false)}>
              Anmelden
            </a>

            <a className="mobile-menu__cta" href={VITE_REGISTER} onClick={() => setIsMenuOpen(false)}>
              Konto eröffnen
            </a>
          </div>
        </div>
      </header>
  )
}