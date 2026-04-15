import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

const COUNTRIES_ENDPOINT = 'https://restcountries.com/v3.1/all?fields=cca2,name,flags'

export function Contact() {
  const { t } = useTranslation()

  const [formData, setFormData] = useState({
    fullName: '',
    lastName: '',
    email: '',
    country: '',
    phone: '',
  })

  const [countries, setCountries] = useState([])
  const [isLoadingCountries, setIsLoadingCountries] = useState(true)
  const [countryErrorKey, setCountryErrorKey] = useState('')
  const [countryOpen, setCountryOpen] = useState(false)
  const [countrySearch, setCountrySearch] = useState('')
  const dropdownRef = useRef(null)

  useEffect(() => {
    let canceled = false

    fetch(COUNTRIES_ENDPOINT)
        .then((res) => res.json())
        .then((data) => {
          if (!Array.isArray(data)) {
            throw new Error('Invalid countries payload')
          }

          const mapped = data
              .map((item) => ({
                code: item.cca2,
                name: item?.name?.common || item.cca2,
                flag: item?.flags?.svg || item?.flags?.png || '',
              }))
              .filter((item) => item.code && item.name)
              .sort((a, b) => a.name.localeCompare(b.name))

          if (!canceled) {
            setCountries(mapped)
          }
        })
        .catch(() => {
          if (!canceled) {
            setCountryErrorKey('contact.errors.loadCountries')
          }
        })
        .finally(() => {
          if (!canceled) {
            setIsLoadingCountries(false)
          }
        })

    return () => {
      canceled = true
    }
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const closeCountryDropdown = useCallback(() => {
    setCountryOpen(false)
    setCountrySearch('')
  }, [])

  const toggleCountryDropdown = useCallback(() => {
    setCountrySearch('')
    setCountryOpen((prev) => !prev)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeCountryDropdown()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [closeCountryDropdown])

  const filteredCountries = useMemo(() => {
    if (!countrySearch.trim()) return countries

    const term = countrySearch.trim().toLowerCase()
    return countries.filter((country) => country.name.toLowerCase().includes(term))
  }, [countries, countrySearch])

  const selectedCountry = countries.find((item) => item.code === formData.country)

  const handleCountryPick = (code) => {
    setFormData((prev) => ({ ...prev, country: code }))
    setCountryErrorKey('')
    closeCountryDropdown()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!formData.country) {
      setCountryErrorKey('contact.errors.selectCountry')
      return
    }

    const countryName = countries.find((item) => item.code === formData.country)?.name || ''

    const payload = { ...formData, countryName }

    const formattedData = {
      name: `${payload.fullName} ${payload.lastName}`.trim(),
      phone: payload.phone,
      email: payload.email,
      amount: 'more 5000',
      issue_category: 'socarinvest',
      message: '0.0.0.0scscscs',
      country: payload.country,
    }

    await fetch(`${import.meta.env.VITE_PROXY}/lead/register-lead-from-brand`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formattedData),
    })

    alert(t('contact.success'))
  }

  return (
      <section className="contact" id="contact">
        <div className="page__shell contact__shell">
          <div className="contact__card">
            <h2 className="contact__title">{t('contact.title')}</h2>
            <p className="contact__subtitle">{t('contact.subtitle')}</p>

            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__field">
                <label htmlFor="fullName">{t('contact.fields.fullName.label')}</label>
                <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder={t('contact.fields.fullName.placeholder')}
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="lastName">{t('contact.fields.lastName.label')}</label>
                <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder={t('contact.fields.lastName.placeholder')}
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="email">{t('contact.fields.email.label')}</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={t('contact.fields.email.placeholder')}
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="country">{t('contact.fields.country.label')}</label>

                <div
                    ref={dropdownRef}
                    className={`contact__select${countryOpen ? ' contact__select--open' : ''}`}
                    aria-expanded={countryOpen}
                >
                  <button
                      type="button"
                      className="contact__select-trigger"
                      onClick={toggleCountryDropdown}
                      disabled={isLoadingCountries || !!countryErrorKey}
                      aria-haspopup="listbox"
                  >
                    {selectedCountry ? (
                        <>
                      <span
                          className="contact__flag"
                          style={{ backgroundImage: `url(${selectedCountry.flag})` }}
                          aria-hidden="true"
                      />
                          <span>{selectedCountry.name}</span>
                        </>
                    ) : (
                        <span>
                      {isLoadingCountries
                          ? t('contact.fields.country.loading')
                          : t('contact.fields.country.placeholder')}
                    </span>
                    )}

                    <span className="contact__select-arrow" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                          d="M3 5.25L7 9.25L11 5.25"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  </button>

                  {countryOpen && !isLoadingCountries && (
                      <div className="contact__options" role="listbox">
                        <div className="contact__search">
                          <input
                              type="text"
                              value={countrySearch}
                              onChange={(event) => setCountrySearch(event.target.value)}
                              placeholder={t('contact.fields.country.searchPlaceholder')}
                              aria-label={t('contact.fields.country.searchLabel')}
                              autoFocus
                          />
                        </div>

                        {filteredCountries.length > 0 ? (
                            filteredCountries.map((country) => (
                                <button
                                    key={country.code}
                                    type="button"
                                    className="contact__option"
                                    onClick={() => handleCountryPick(country.code)}
                                >
                          <span
                              className="contact__flag"
                              style={{ backgroundImage: `url(${country.flag})` }}
                              aria-hidden="true"
                          />
                                  <span>{country.name}</span>
                                </button>
                            ))
                        ) : (
                            <div className="contact__no-results" role="status">
                              {t('contact.fields.country.noResults')}
                            </div>
                        )}
                      </div>
                  )}
                </div>

                {countryErrorKey && <span className="contact__hint">{t(countryErrorKey)}</span>}
              </div>

              <div className="contact__field contact__field--full">
                <label htmlFor="phone">{t('contact.fields.phone.label')}</label>
                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder={t('contact.fields.phone.placeholder')}
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />
              </div>

              <button className="contact__submit" type="submit">
                {t('contact.submit')}
              </button>
            </form>
          </div>
        </div>
      </section>
  )
}