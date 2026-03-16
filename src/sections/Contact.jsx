import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const COUNTRIES_ENDPOINT = 'https://restcountries.com/v3.1/all?fields=cca2,name,flags'

export function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    lastName: '',
    email: '',
    country: '',
    phone: '',
  })
  const [countries, setCountries] = useState([])
  const [isLoadingCountries, setIsLoadingCountries] = useState(true)
  const [countryError, setCountryError] = useState('')
  const [countryOpen, setCountryOpen] = useState(false)
  const [countrySearch, setCountrySearch] = useState('')
  const dropdownRef = useRef(null)

  useEffect(() => {
    let canceled = false
    fetch(COUNTRIES_ENDPOINT)
        .then((res) => res.json())
        .then((data) => {
          if (!Array.isArray(data)) {
            throw new Error('Ungültige Länderdaten')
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
            setCountryError('Länder können derzeit nicht geladen werden.')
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

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!formData.country) {
      setCountryError('Bitte wählen Sie ein Land aus')
      return
    }
    const countryName = countries.find((item) => item.code === formData.country)?.name || ''
    const payload = { ...formData, countryName }
    const formatedData = {
      name: payload.fullName + ' ' + payload.lastName,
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
      body: JSON.stringify(formatedData),
    })
    alert('Erfolgreich registriert!')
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
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [closeCountryDropdown])

  const filteredCountries = useMemo(() => {
    if (!countrySearch.trim()) return countries
    const term = countrySearch.trim().toLowerCase()
    return countries.filter((country) => country.name.toLowerCase().includes(term))
  }, [countries, countrySearch])

  const selectedCountry = countries.find((item) => item.code === formData.country)
  const handleCountryPick = (code) => {
    setFormData((prev) => ({ ...prev, country: code }))
    setCountryError('')
    closeCountryDropdown()
  }

  return (
      <section className="contact" id="contact">
        <div className="page__shell contact__shell">
          <div className="contact__card">
            <h2 className="contact__title">Kontaktieren Sie uns</h2>
            <p className="contact__subtitle">Hinterlassen Sie Ihre Daten, und wir werden Sie kontaktieren</p>

            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__field">
                <label htmlFor="fullName">Vorname</label>
                <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Vorname"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                />
              </div>
              <div className="contact__field">
                <label htmlFor="lastName">Nachname</label>
                <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Nachname"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                />
              </div>
              <div className="contact__field">
                <label htmlFor="email">E-Mail</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="E-Mail"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
              </div>
              <div className="contact__field">
                <label htmlFor="country">Land</label>
                <div
                    ref={dropdownRef}
                    className={`contact__select${countryOpen ? ' contact__select--open' : ''}`}
                    aria-expanded={countryOpen}
                >
                  <button
                      type="button"
                      className="contact__select-trigger"
                      onClick={toggleCountryDropdown}
                      disabled={isLoadingCountries || !!countryError}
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
                        <span>{isLoadingCountries ? 'Länder werden geladen…' : 'Land auswählen'}</span>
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
                              placeholder="Land suchen"
                              aria-label="Land suchen"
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
                              Keine Länder gefunden
                            </div>
                        )}
                      </div>
                  )}
                </div>
                {countryError && <span className="contact__hint">{countryError}</span>}
              </div>
              <div className="contact__field contact__field--full">
                <label htmlFor="phone">Telefonnummer</label>
                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Telefonnummer"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />
              </div>

              <button className="contact__submit" type="submit">
                Senden
              </button>
            </form>
          </div>
        </div>
      </section>
  )
}