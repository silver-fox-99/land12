import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()

  const { VITE_LOGO = '' } = import.meta.env

  const logo = (
      <a className="footer__logo" href="#top">
        {VITE_LOGO ? <img src={VITE_LOGO} alt={t('footer.logoAlt')} /> : t('footer.logoText')}
      </a>
  )

  const navLinks = useMemo(
      () => [
        { label: t('footer.nav.aboutUs'), href: '#why' },
        { label: t('footer.nav.howItWorks'), href: '#how' },
        { label: t('footer.nav.pricing'), href: '#pricing' },
        { label: t('footer.nav.tradeView'), href: '#trade' },
        { label: t('footer.nav.faq'), href: '#faqs' },
      ],
      [t],
  )

  const copyText = `© ${currentYear} Indication Investments Ltd. ${t('footer.rightsReserved')}`

  return (
      <footer className="site__footer">
        <div className="footer__top">
          <div className="footer__columns">
            {logo}

            <div className="footer__text">
              <p>
                <strong>{t('footer.riskTitle')}</strong> {t('footer.riskText')}
              </p>
            </div>

            <div className="footer__info">
              <div className="footer__info-row">
              <span className="footer__icon" aria-hidden="true">
                <svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0 7c0-3.87 3.13-7 7-7s7 3.13 7 7c0 4.17-4.42 9.92-6.23 12.11-.4.48-1.13.48-1.53 0C4.42 16.92 0 11.17 0 7m4.5 0a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0-5 0"
                      fill="#161618"
                  />
                </svg>
              </span>
                <span>
                <strong>{t('footer.businessNameLabel')}</strong> Indication Investments Ltd
              </span>
              </div>

              <div className="footer__info-row">
              <span className="footer__icon" aria-hidden="true">
                <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                      d="M16.236 10.609c-.803-.383-1.433-.648-2.215-.752-4.05-.543-7.219 3.372-5.654 7.237.504 1.249 1.533 1.955 2.55 2.713a26.6 26.6 0 0 1-4.49.163c-1.345-.061-3.419-.181-4.528-.952-.959-.666-1.448-2.01-1.607-3.132-.379-2.722-.458-10.092.18-12.663C.788 1.956 1.49 1.05 2.713.575 4.637-.177 11.316-.162 13.32.449c1.005.305 1.793.909 2.242 1.88.507 1.094.623 2.842.684 4.063.067 1.4-.064 2.823-.006 4.223zm-3.819-5.654-8.242-.179c0 1.135-.403 1.172.578 1.24 2.407.166 5-.145 7.43 0zM8.77 8.635l-4.592-.178c-.434.743-.48 1.15.431 1.233 1.259.114 2.655-.09 3.929.006l.235-1.06z"
                      fill="#000"
                  />
                  <path
                      d="M13.145 11.13c2.428-.034 4.154 2.213 3.809 4.577-.058.392-.455 1.156-.397 1.387.128.503 2.007 1.483 1.274 2.401-1.06 1.332-2.013-.887-2.618-1.044-.278-.071-1.256.406-1.787.443-5.13.355-5.625-7.687-.285-7.764zm-.444 1.815c-2.052.42-2.272 3.838.114 4.11 3.357.381 2.969-4.742-.114-4.11"
                      fill="#000"
                  />
                  <path d="M3.824 4.524h8.86v1.54h-8.86zm0 3.699h5.193v1.54H3.824z" fill="#fddacd" />
                </svg>
              </span>
                <span>
                <strong>{t('footer.registrationNumberLabel')}</strong> HE290930
              </span>
              </div>

              <div className="footer__info-row">
              <span className="footer__icon" aria-hidden="true">
                <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                      d="M16.236 10.609c-.803-.383-1.433-.648-2.215-.752-4.05-.543-7.219 3.372-5.654 7.237.504 1.249 1.533 1.955 2.55 2.713a26.6 26.6 0 0 1-4.49.163c-1.345-.061-3.419-.181-4.528-.952-.959-.666-1.448-2.01-1.607-3.132-.379-2.722-.458-10.092.18-12.663C.788 1.956 1.49 1.05 2.713.575 4.637-.177 11.316-.162 13.32.449c1.005.305 1.793.909 2.242 1.88.507 1.094.623 2.842.684 4.063.067 1.4-.064 2.823-.006 4.223zm-3.819-5.654-8.242-.179c0 1.135-.403 1.172.578 1.24 2.407.166 5-.145 7.43 0zM8.77 8.635l-4.592-.178c-.434.743-.48 1.15.431 1.233 1.259.114 2.655-.09 3.929.006l.235-1.06z"
                      fill="#000"
                  />
                  <path
                      d="M13.145 11.13c2.428-.034 4.154 2.213 3.809 4.577-.058.392-.455 1.156-.397 1.387.128.503 2.007 1.483 1.274 2.401-1.06 1.332-2.013-.887-2.618-1.044-.278-.071-1.256.406-1.787.443-5.13.355-5.625-7.687-.285-7.764zm-.444 1.815c-2.052.42-2.272 3.838.114 4.11 3.357.381 2.969-4.742-.114-4.11"
                      fill="#000"
                  />
                  <path d="M3.824 4.524h8.86v1.54h-8.86zm0 3.699h5.193v1.54H3.824z" fill="#fddacd" />
                </svg>
              </span>
                <span>
                <strong>{t('footer.vatNumberLabel')}</strong> CY10290930F
              </span>
              </div>

              <div className="footer__info-row">
              <span className="footer__icon" aria-hidden="true">
                <svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0 7c0-3.87 3.13-7 7-7s7 3.13 7 7c0 4.17-4.42 9.92-6.23 12.11-.4.48-1.13.48-1.53 0C4.42 16.92 0 11.17 0 7m4.5 0a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0-5 0"
                      fill="#161618"
                  />
                </svg>
              </span>
                <span>
                <strong>{t('footer.headquartersLabel')}</strong> 10 Agiou Athanasiou, Ksenos building, 6th and 7th
                floor, 4105, Limassol, Cyprus
              </span>
              </div>

              <div className="footer__info-row">
              <span className="footer__icon" aria-hidden="true">
                <svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0 7c0-3.87 3.13-7 7-7s7 3.13 7 7c0 4.17-4.42 9.92-6.23 12.11-.4.48-1.13.48-1.53 0C4.42 16.92 0 11.17 0 7m4.5 0a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0-5 0"
                      fill="#161618"
                  />
                </svg>
              </span>
                <span>
                <strong>{t('footer.representativeOfficeLabel')}</strong> Maximilianstrasse 2, 80539 Munich, Germany
              </span>
              </div>

              <div className="footer__info-row">
              <span className="footer__icon" aria-hidden="true">
                <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                      d="M16.236 10.609c-.803-.383-1.433-.648-2.215-.752-4.05-.543-7.219 3.372-5.654 7.237.504 1.249 1.533 1.955 2.55 2.713a26.6 26.6 0 0 1-4.49.163c-1.345-.061-3.419-.181-4.528-.952-.959-.666-1.448-2.01-1.607-3.132-.379-2.722-.458-10.092.18-12.663C.788 1.956 1.49 1.05 2.713.575 4.637-.177 11.316-.162 13.32.449c1.005.305 1.793.909 2.242 1.88.507 1.094.623 2.842.684 4.063.067 1.4-.064 2.823-.006 4.223zm-3.819-5.654-8.242-.179c0 1.135-.403 1.172.578 1.24 2.407.166 5-.145 7.43 0zM8.77 8.635l-4.592-.178c-.434.743-.48 1.15.431 1.233 1.259.114 2.655-.09 3.929.006l.235-1.06z"
                      fill="#000"
                  />
                  <path
                      d="M13.145 11.13c2.428-.034 4.154 2.213 3.809 4.577-.058.392-.455 1.156-.397 1.387.128.503 2.007 1.483 1.274 2.401-1.06 1.332-2.013-.887-2.618-1.044-.278-.071-1.256.406-1.787.443-5.13.355-5.625-7.687-.285-7.764zm-.444 1.815c-2.052.42-2.272 3.838.114 4.11 3.357.381 2.969-4.742-.114-4.11"
                      fill="#000"
                  />
                  <path d="M3.824 4.524h8.86v1.54h-8.86zm0 3.699h5.193v1.54H3.824z" fill="#fddacd" />
                </svg>
              </span>
                <span>
                <strong>{t('footer.bafinLabel')}</strong> 10161686 / Bak No.: 161686
              </span>
              </div>

              <div className="footer__info-row">
              <span className="footer__icon" aria-hidden="true">
                <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                      d="M16.236 10.609c-.803-.383-1.433-.648-2.215-.752-4.05-.543-7.219 3.372-5.654 7.237.504 1.249 1.533 1.955 2.55 2.713a26.6 26.6 0 0 1-4.49.163c-1.345-.061-3.419-.181-4.528-.952-.959-.666-1.448-2.01-1.607-3.132-.379-2.722-.458-10.092.18-12.663C.788 1.956 1.49 1.05 2.713.575 4.637-.177 11.316-.162 13.32.449c1.005.305 1.793.909 2.242 1.88.507 1.094.623 2.842.684 4.063.067 1.4-.064 2.823-.006 4.223zm-3.819-5.654-8.242-.179c0 1.135-.403 1.172.578 1.24 2.407.166 5-.145 7.43 0zM8.77 8.635l-4.592-.178c-.434.743-.48 1.15.431 1.233 1.259.114 2.655-.09 3.929.006l.235-1.06z"
                      fill="#000"
                  />
                  <path
                      d="M13.145 11.13c2.428-.034 4.154 2.213 3.809 4.577-.058.392-.455 1.156-.397 1.387.128.503 2.007 1.483 1.274 2.401-1.06 1.332-2.013-.887-2.618-1.044-.278-.071-1.256.406-1.787.443-5.13.355-5.625-7.687-.285-7.764zm-.444 1.815c-2.052.42-2.272 3.838.114 4.11 3.357.381 2.969-4.742-.114-4.11"
                      fill="#000"
                  />
                  <path d="M3.824 4.524h8.86v1.54h-8.86zm0 3.699h5.193v1.54H3.824z" fill="#fddacd" />
                </svg>
              </span>
                <span>
                <strong>{t('footer.cysecLabel')}</strong> 164/12
              </span>
              </div>

              <div className="footer__info-row">
              <span className="footer__icon" aria-hidden="true">
                <svg width="23" height="19" viewBox="0 0 23 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                      d="M1.35915 10.7256C1.42452 13.7912 1.45721 15.3239 2.58834 16.4594C3.71946 17.5948 5.29371 17.6343 8.44221 17.7134C10.3827 17.7622 12.3041 17.7622 14.2446 17.7134C17.3931 17.6343 18.9673 17.5948 20.0985 16.4594C21.2296 15.3239 21.2623 13.7912 21.3276 10.7256C21.3487 9.7399 21.3487 8.7601 21.3276 7.7744C21.2623 4.70886 21.2296 3.17609 20.0985 2.04066C18.9673 0.905231 17.3931 0.865681 14.2446 0.786571C12.3041 0.737811 10.3827 0.737811 8.4422 0.786561C5.29371 0.865661 3.71946 0.905211 2.58833 2.04065C1.4572 3.17608 1.42452 4.70885 1.35914 7.7744C1.33812 8.7601 1.33813 9.7399 1.35915 10.7256Z"
                      fill="#161618"
                      stroke="#161618"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                  />
                  <path d="M0.343384 3.25L7.94771 7.16698C10.7511 8.61101 11.9356 8.61101 14.7391 7.16698L22.3434 3.25" stroke="#FDD1C2" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </span>
                <a href="mailto:support@libertex-trade.com">support@libertex-trade.com</a>
              </div>

              <div className="footer__info-row">
              <span className="footer__icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="m16.204 12.25-2.54-.29a1.99 1.99 0 0 0-1.64.57l-1.84 1.84a15.05 15.05 0 0 1-6.59-6.59l1.85-1.85c.43-.43.64-1.03.57-1.64l-.29-2.52A2 2 0 0 0 3.734 0h-1.73c-1.13 0-2.07.94-2 2.07.53 8.54 7.36 15.36 15.89 15.89 1.13.07 2.07-.87 2.07-2v-1.73c.01-1.01-.75-1.86-1.76-1.98"
                      fill="#161618"
                  />
                </svg>
              </span>
                <div className="footer__phone-list">
                  <a href="tel:+34689147214">ES: +34689147214</a>
                  <a href="tel:+4930544480825">DE: +4930544480825</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <nav className="footer__nav" aria-label={t('footer.footerNavigationAria')}>
            {navLinks.map((item) => (
                <a key={item.label} className="footer__nav-link" href={item.href}>
                  {item.label}
                </a>
            ))}
          </nav>

          <div className="footer__copy">{copyText}</div>
        </div>
      </footer>
  )
}