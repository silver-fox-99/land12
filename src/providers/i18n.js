import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import de from '../../shared/i18n/locales/de.json'
import es from '../../shared/i18n/locales/es.json'

i18n.use(initReactI18next).init({
    resources: {
        de: {
            translation: de,
        },
        es: {
            translation: es,
        },
    },
    lng: 'de',
    fallbackLng: 'de',
    interpolation: {
        escapeValue: false,
    },
})

export default i18n