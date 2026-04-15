import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

export function Pricing() {
  const { t } = useTranslation()
  const { VITE_REGISTER = '#' } = import.meta.env

  const plans = useMemo(
      () => [
        {
          name: t('pricing.plans.start.name'),
          description: t('pricing.plans.start.description'),
          price: '$200',
          features: [
            t('pricing.plans.start.features.0'),
            t('pricing.plans.start.features.1'),
            t('pricing.plans.start.features.2'),
          ],
          note: t('pricing.plans.start.note'),
        },
        {
          name: t('pricing.plans.plus.name'),
          description: t('pricing.plans.plus.description'),
          price: t('pricing.plans.plus.price'),
          features: [
            t('pricing.plans.plus.features.0'),
            t('pricing.plans.plus.features.1'),
            t('pricing.plans.plus.features.2'),
          ],
          note: t('pricing.plans.plus.note'),
          featured: true,
        },
        {
          name: t('pricing.plans.max.name'),
          description: t('pricing.plans.max.description'),
          price: t('pricing.plans.max.price'),
          features: [
            t('pricing.plans.max.features.0'),
            t('pricing.plans.max.features.1'),
            t('pricing.plans.max.features.2'),
          ],
          note: t('pricing.plans.max.note'),
        },
      ],
      [t],
  )

  return (
      <section className="pricing" id="pricing">
        <div className="page__shell">
          <div className="pricing__tag">
          <span aria-hidden="true" className="tag__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                  d="M12.0832 10.0008C12.0832 11.1514 11.1504 12.0842 9.99982 12.0842C8.84924 12.0842 7.9165 11.1514 7.9165 10.0008C7.9165 8.85025 8.84924 7.91748 9.99982 7.91748C11.1504 7.91748 12.0832 8.85025 12.0832 10.0008Z"
                  stroke="#6B6B6B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path
                  d="M13.3334 4.16748C15.3995 4.16748 16.8253 4.48765 17.6108 4.73108C18.063 4.87124 18.3334 5.29989 18.3334 5.77336V13.9027C18.3334 14.832 17.3099 15.5312 16.3969 15.3587C15.6134 15.2108 14.5923 15.092 13.3334 15.092C9.37427 15.092 8.42469 16.5967 2.62069 15.3168C2.06056 15.1933 1.66669 14.6896 1.66669 14.116V5.76845C1.66669 4.95523 2.43401 4.3622 3.23167 4.52048C8.49727 5.56536 9.51744 4.16748 13.3334 4.16748Z"
                  stroke="#6B6B6B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path
                  d="M1.66669 7.5009C3.2928 7.5009 4.75405 6.17179 4.94086 4.79603M15.4171 4.58423C15.4171 6.28393 16.8879 7.89172 18.3334 7.89172M18.3334 12.5009C16.7508 12.5009 15.2168 13.5927 15.085 15.0828M5.00043 15.4143C5.00043 13.5733 3.50805 12.081 1.6671 12.081"
                  stroke="#6B6B6B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
            </svg>
          </span>
            <span>{t('pricing.tag')}</span>
          </div>

          <div className="pricing__cards">
            {plans.map((plan) => (
                <article key={plan.name} className={`pricing__card${plan.featured ? ' pricing__card--featured' : ''}`}>
                  {plan.featured && <div className="pricing__badge">{t('pricing.mostPopular')}</div>}

                  <h3 className="pricing__name">{plan.name}</h3>
                  <p className="pricing__description">{plan.description}</p>

                  <div className="pricing__pricebox">
                    <div className="pricing__price-row">
                      <span className="pricing__price">{plan.price}</span>
                    </div>

                    <ul className="pricing__features">
                      {plan.features.map((item) => (
                          <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <p className="pricing__note">{plan.note}</p>

                    <a className="pricing__cta" href={VITE_REGISTER}>
                      {t('pricing.cta')}
                    </a>
                  </div>
                </article>
            ))}
          </div>
        </div>
      </section>
  )
}