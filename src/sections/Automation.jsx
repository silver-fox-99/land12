import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'

const icons = {
    bars: (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="5" y="11" width="2.5" height="10" rx="1.25" fill="#F96332" />
            <rect x="11.75" y="5" width="2.5" height="16" rx="1.25" fill="#F96332" />
            <rect x="18.5" y="9" width="2.5" height="12" rx="1.25" fill="#F96332" />
        </svg>
    ),
    sliders: (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M8.5 6.5V19.5M13 12.5V19.5M17.5 8.5V19.5M7 8.5H10M11.5 14.5H14.5M16 10.5H19"
                stroke="#F96332"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    ),
    pie: (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M13 3.5C8.30558 3.5 4.5 7.30558 4.5 12C4.5 16.6944 8.30558 20.5 13 20.5C16.2012 20.5 18.96 18.8338 20.4045 16.3M13 3.5V12L20.5 8.5C19.5516 5.73505 16.7934 3.5 13 3.5Z"
                stroke="#F96332"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    ),
}

export function Automation() {
    const { t } = useTranslation()

    const cards = useMemo(
        () => [
            {
                title: t('automation.cards.dataDriven.title'),
                description: t('automation.cards.dataDriven.description'),
                icon: 'bars',
            },
            {
                title: t('automation.cards.marketAgility.title'),
                description: t('automation.cards.marketAgility.description'),
                icon: 'sliders',
            },
            {
                title: t('automation.cards.diversification.title'),
                description: t('automation.cards.diversification.description'),
                icon: 'pie',
            },
        ],
        [t],
    )

    return (
        <section className="automation">
            <div className="page__shell">
                <h2 className="automation__title">{t('automation.title')}</h2>

                <div className="automation__cards">
                    {cards.map((card) => (
                        <article key={card.title} className="automation__card">
                            <div className="automation__icon" aria-hidden="true">
                                {icons[card.icon]}
                            </div>

                            <h3 className="automation__card-title">{card.title}</h3>
                            <p className="automation__card-text">{card.description}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}