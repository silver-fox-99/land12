import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

export function Header() {
  const { t, i18n } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { label: t('header.nav.whyChooseUs'), href: '#why' },
    { label: t('header.nav.howItWorks'), href: '#how' },
    { label: t('header.nav.pricing'), href: '#pricing' },
    { label: t('header.nav.tradeView'), href: '#trade' },
    { label: t('header.nav.faqs'), href: '#faqs' },
    { label: t('header.nav.contact'), href: '#contact' },
  ]

  const { VITE_LOGO = '', VITE_LOGIN = '#', VITE_REGISTER = '#' } = import.meta.env

  const handleChangeLanguage = (lang) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('lang', lang)
  }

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
            <nav className="nav nav--desktop" aria-label={t('header.aria.mainNavigation')}>
              {navItems.map((item) => (
                  <a key={item.href} className="nav__link" href={item.href}>
                    {item.label}
                  </a>
              ))}
            </nav>
          </div>

          <div className="header__actions">
            <div className="lang-switcher" aria-label={t('header.languageSwitcher')}>
              <button
                  type="button"
                  className={i18n.language === 'de' ? 'lang-switcher__btn active' : 'lang-switcher__btn'}
                  onClick={() => handleChangeLanguage('de')}
              >
                DE
              </button>
              <button
                  type="button"
                  className={i18n.language === 'es' ? 'lang-switcher__btn active' : 'lang-switcher__btn'}
                  onClick={() => handleChangeLanguage('es')}
              >
                ES
              </button>
            </div>

            <a className="header__login" href={VITE_LOGIN}>
              {t('header.login')}
            </a>

            <a className="cta" href={VITE_REGISTER}>
              {t('header.register')}
            </a>

            <button
                className="menu-toggle"
                type="button"
                aria-label={isMenuOpen ? t('header.aria.closeMenu') : t('header.aria.openMenu')}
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
                  aria-label={t('header.aria.closeMenu')}
                  onClick={() => setIsMenuOpen(false)}
              >
                ×
              </button>
            </div>

            <div className="lang-switcher" role="group" aria-label={t('header.languageSwitcher')}>
              <button
                  type="button"
                  className={`lang-switcher__option${i18n.language === 'de' ? ' lang-switcher__option--active' : ''}`}
                  onClick={() => handleChangeLanguage('de')}
                  aria-pressed={i18n.language === 'de'}
              >
                DE
              </button>

              <button
                  type="button"
                  className={`lang-switcher__option${i18n.language === 'es' ? ' lang-switcher__option--active' : ''}`}
                  onClick={() => handleChangeLanguage('es')}
                  aria-pressed={i18n.language === 'es'}
              >
                ES
              </button>
            </div>

            {navItems.map((item) => (
                <a
                    key={item.href}
                    className="mobile-menu__link"
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
            ))}

            <a className="mobile-menu__link" href={VITE_LOGIN} onClick={() => setIsMenuOpen(false)}>
              {t('header.login')}
            </a>

            <a className="mobile-menu__cta" href={VITE_REGISTER} onClick={() => setIsMenuOpen(false)}>
              {t('header.register')}
            </a>
          </div>
        </div>
      </header>
  )
}