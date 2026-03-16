import { useEffect, useMemo, useState } from 'react'

const symbols = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT', 'USDCUSDT', 'XRPUSDT']

const iconMap = {
    BTC: (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="13" cy="13" r="13" fill="#F7931A" />
            <path
                d="M14.9 7.1c1.1.3 1.9 1 2.2 2.2.3 1.1-.1 2.3-1 3 .7.3 1.2.9 1.4 1.7.3 1.3-.5 2.6-1.8 3l-.5.1.7 2.6-1.7.4-.7-2.6-.9.2.7 2.6-1.7.4-.7-2.6-1.5.4-.4-1.4 1.1-.3-.9-3.4-1.1.3-.4-1.4 1.5-.4-.6-2.2 1.7-.4.6 2.2.9-.2-.6-2.2 1.7-.4.6 2.2 1.1-.3c.7-.1 1-.7.8-1.4-.1-.6-.6-1-.9-1.1l-1.2.3-.5-1.9 1.3-.3c.5-.1.9-.6.7-1.2-.1-.5-.5-.9-1-.9l-1.2.3-.5-1.8 1.5-.4.5 1.8.9-.2Zm.1 8.2c.2-.1.7-.4.5-1.2-.2-.8-.8-.9-1.1-.8l-2.2.6.6 2.1 2.2-.6Zm-1-3.8c.3-.1.7-.4.5-1.1-.2-.8-.8-.9-1.1-.8l-1.9.5.6 1.9 1.9-.5Z"
                fill="#fff"
            />
        </svg>
    ),
    ETH: (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="13" cy="13" r="13" fill="#2D2D2D" />
            <path d="M12.98 4.5 8.5 13.1l4.48 2.7 4.49-2.7-4.49-8.6Z" fill="#343434" />
            <path d="M12.98 4.5v5.9l4.48 2.7-4.48-8.6Z" fill="#8C8C8C" />
            <path d="M12.98 16.6 8.5 14.1l4.48 7.4 4.49-7.4-4.49 2.5Z" fill="#3C3C3B" />
            <path d="m12.98 21.5 4.48-7.4-4.48 2.5v4.9Z" fill="#8C8C8C" />
            <path d="m12.98 15.8 4.48-2.7-4.48-2.2v4.9Z" fill="#141414" />
            <path d="m8.5 13.1 4.48 2.7v-4.9l-4.48 2.2Z" fill="#393939" />
        </svg>
    ),
    BNB: (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="13" cy="13" r="13" fill="#F3BA2F" />
            <path
                d="m8.8 12.3 1.5-1.5L13 13.5l2.7-2.7 1.5 1.5L13 16.5 8.8 12.3Zm0-3.4L13 5.7l4.2 3.2-1.5 1.4L13 8.7l-2.7 1.6-1.5-1.4Zm0 6.8 1.5 1.4L13 15.5l2.7 1.6 1.5-1.4L13 14.3l-4.2 1.4Zm4.2-1.4 1.5-1.4-1.5-1.6-1.5 1.6 1.5 1.4Z"
                fill="#fff"
            />
        </svg>
    ),
    SOL: (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="13" cy="13" r="13" fill="#000" />
            <linearGradient id="a" x1="6" y1="8" x2="20" y2="18" gradientUnits="userSpaceOnUse">
                <stop stopColor="#94F9C0" />
                <stop offset="1" stopColor="#A268F5" />
            </linearGradient>
            <path
                d="M7 16.5c.1-.1.3-.2.5-.2h11c.2 0 .4.1.4.3l-1.5 1.5c-.1.1-.3.2-.5.2h-11c-.2 0-.4-.1-.4-.3L7 16.5Zm0-4c.1-.1.3-.2.5-.2h11c.2 0 .4.1.4.3L17.4 14c-.1.1-.3.2-.5.2h-11c-.2 0-.4-.1-.4-.3L7 12.5Zm0-4c.1-.1.3-.2.5-.2h11c.2 0 .4.1.4.3l-1.5 1.5c-.1.1-.3.2-.5.2h-11c-.2 0-.4-.1-.4-.3L7 8.5Z"
                fill="url(#a)"
            />
        </svg>
    ),
    USDC: (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="13" cy="13" r="13" fill="#2775CA" />
            <path
                d="M13.1 18.2c-1.7 0-3-1-3-2.5 0-1.4.8-2.2 2.6-2.5 1.8-.3 2.1-.6 2.1-1.2 0-.7-.7-1.1-1.8-1.1-1 0-1.7.3-2 .9l-1.3-.5c.4-1 1.3-1.7 2.6-1.9v-1.1h1.4v1.1c1.5.2 2.5 1.1 2.5 2.4 0 1.5-.9 2.2-2.8 2.5-1.6.2-1.9.6-1.9 1.2 0 .6.6 1.1 1.5 1.1 1 0 1.7-.4 1.9-1.1l1.3.5c-.3 1.2-1.2 2-2.7 2.2v1h-1.4v-1Z"
                fill="#fff"
            />
            <path
                d="M9 18.5c-2-1.8-2-9.2 0-11l.8.8c-1.6 1.5-1.6 7.8 0 9.4L9 18.5Zm8 0-.8-.8c1.6-1.5 1.6-7.8 0-9.4l.8-.8c2 1.8 2 9.2 0 11Z"
                fill="#fff"
            />
        </svg>
    ),
    XRP: (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="13" cy="13" r="13" fill="#000" />
            <path
                d="M16.7 7.5h2.2l-3.4 3.4c-1.7 1.7-4.5 1.7-6.2 0L5.8 7.5h2.3l2.9 2.9c.8.8 2 .8 2.8 0l2.9-2.9Zm-9.2 11h-2.2l3.4-3.4c1.7-1.7 4.5-1.7 6.2 0l3.5 3.4h-2.3l-2.9-2.9c-.8-.8-2-.8-2.8 0l-2.9 2.9Z"
                fill="#fff"
            />
        </svg>
    ),
}

const formatNumber = (value, options = {}) => {
    const { digits = 2, compact = false } = options
    if (compact) {
        const abs = Math.abs(value)
        if (abs >= 1e12) return `${(value / 1e12).toFixed(3)}T`
        if (abs >= 1e9) return `${(value / 1e9).toFixed(3)}B`
        if (abs >= 1e6) return `${(value / 1e6).toFixed(3)}M`
    }
    return Number(value).toLocaleString(undefined, {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
    })
}

export function TradeView() {
    const [dataMap, setDataMap] = useState({})
    const [error, setError] = useState('')

    useEffect(() => {
        let isMounted = true
        let controller = new AbortController()
        const timers = []
        const asyncError = (msg) => {
            const id = setTimeout(() => setError((prev) => prev || msg), 0)
            timers.push(id)
        }

        const fetchData = () => {
            controller.abort()
            controller = new AbortController()
            const query = encodeURIComponent(JSON.stringify(symbols))
            fetch(`https://api.binance.com/api/v3/ticker/24hr?symbols=${query}`, { signal: controller.signal })
                .then((res) => res.json())
                .then((data) => {
                    if (!isMounted) return
                    if (!Array.isArray(data)) throw new Error('Unexpected response')
                    const mapped = data.reduce((acc, item) => {
                        const symbol = item.symbol.replace('USDT', '')
                        acc[item.symbol] = {
                            symbol,
                            price: Number(item.lastPrice),
                            change: Number(item.priceChangePercent),
                            volume: Number(item.quoteVolume),
                            marketCap: Number(item.quoteVolume || 0) / (Math.abs(item.priceChangePercent) / 100 + 1 || 1),
                        }
                        return acc
                    }, {})
                    setError('')
                    setDataMap((prev) => ({ ...prev, ...mapped }))
                })
                .catch((err) => {
                    if (!isMounted || err.name === 'AbortError') return
                    asyncError('Marktdaten konnten nicht geladen werden')
                })
        }

        fetchData()
        const intervalId = setInterval(fetchData, 10_000)

        return () => {
            isMounted = false
            controller.abort()
            clearInterval(intervalId)
            timers.forEach((id) => clearTimeout(id))
        }
    }, [])

    const rowsWithIcons = useMemo(
        () =>
            symbols
                .map((sym) => {
                    const entry = dataMap[sym]
                    if (!entry) return null
                    return {
                        ...entry,
                        icon: iconMap[entry.symbol] || null,
                    }
                })
                .filter(Boolean),
        [dataMap],
    )

    return (
        <section className="trade" id="trade">
            <div className="page__shell">
                <div className="trade__tag">
          <span aria-hidden="true" className="tag__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                  d="M11.6666 13.3333V6.66667C11.6666 5.88099 11.6666 5.48816 11.4226 5.24408C11.1785 5 10.7856 5 9.99998 5C9.21431 5 8.82148 5 8.5774 5.24408C8.33331 5.48816 8.33331 5.88099 8.33331 6.66667V13.3333C8.33331 14.119 8.33331 14.5118 8.5774 14.7559C8.82148 15 9.21431 15 9.99998 15C10.7856 15 11.1785 15 11.4226 14.7559C11.6666 14.5118 11.6666 14.119 11.6666 13.3333Z"
                  stroke="#6B6B6B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path
                  d="M17.5 7.50008V5.83341C17.5 5.04774 17.5 4.65491 17.2559 4.41082C17.0119 4.16675 16.619 4.16675 15.8334 4.16675C15.0477 4.16675 14.6549 4.16675 14.4108 4.41082C14.1667 4.65491 14.1667 5.04774 14.1667 5.83341V7.50008C14.1667 8.28576 14.1667 8.67858 14.4108 8.92266C14.6549 9.16675 15.0477 9.16675 15.8334 9.16675C16.619 9.16675 17.0119 9.16675 17.2559 8.92266C17.5 8.67858 17.5 8.28576 17.5 7.50008Z"
                  stroke="#6B6B6B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path
                  d="M5.83333 11.6666V9.99992C5.83333 9.21425 5.83333 8.82142 5.58926 8.57734C5.34517 8.33325 4.95234 8.33325 4.16667 8.33325C3.38099 8.33325 2.98816 8.33325 2.74408 8.57734C2.5 8.82142 2.5 9.21425 2.5 9.99992V11.6666C2.5 12.4523 2.5 12.8451 2.74408 13.0892C2.98816 13.3333 3.38099 13.3333 4.16667 13.3333C4.95234 13.3333 5.34517 13.3333 5.58926 13.0892C5.83333 12.8451 5.83333 12.4523 5.83333 11.6666Z"
                  stroke="#6B6B6B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path d="M10 17.5V15" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path
                  d="M15.8333 10.8334V9.16675"
                  stroke="#6B6B6B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path d="M10 5V2.5" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path
                  d="M15.8333 4.16667V2.5"
                  stroke="#6B6B6B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path
                  d="M4.16669 14.9999V13.3333"
                  stroke="#6B6B6B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
              <path
                  d="M4.16669 8.33341V6.66675"
                  stroke="#6B6B6B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
              />
            </svg>
          </span>
                    <span>Marktübersicht</span>
                </div>
                <div className="trade__table trade__table--desktop">
                    <div className="trade__head">
                        <span>Märkte</span>
                        <span>Preis</span>
                        <span>Änderung %</span>
                        <span>Marktkapitalisierung</span>
                        <span>Volumen 24h</span>
                    </div>
                    <div className="trade__body">
                        {error && <div className="trade__error">{error}</div>}
                        {!error &&
                            rowsWithIcons.map((row, idx) => (
                                <div key={row.symbol} className={`trade__row${idx % 2 === 1 ? ' trade__row--alt' : ''}`}>
                                    <div className="trade__cell trade__market" data-label="Märkte">
                    <span className="trade__icon" aria-hidden="true">
                      {row.icon}
                    </span>
                                        <span className="trade__symbol">{row.symbol}</span>
                                    </div>
                                    <div className="trade__cell trade__price" data-label="Preis:">
                                        {`${formatNumber(row.price, { digits: 2 })} USD`}
                                    </div>
                                    <div
                                        className={`trade__cell trade__change ${
                                            row.change > 0 ? 'trade__change--up' : row.change < 0 ? 'trade__change--down' : ''
                                        }`}
                                        data-label="Änderung %:"
                                    >
                                        {`${row.change > 0 ? '+' : ''}${formatNumber(row.change, { digits: 2 })}%`}
                                    </div>
                                    <div className="trade__cell trade__cap" data-label="Marktkapitalisierung:">
                                        {row.marketCap ? `${formatNumber(row.marketCap, { digits: 3, compact: true })}` : '—'}
                                    </div>
                                    <div className="trade__cell trade__volume" data-label="Volumen 24h:">
                                        {row.volume ? `${formatNumber(row.volume, { digits: 3, compact: true })}` : '—'}
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>

                <div className="trade__cards">
                    {rowsWithIcons.map((row, idx) => (
                        <div key={row.symbol} className={`trade__card${idx % 2 === 1 ? ' trade__card--alt' : ''}`}>
                            <div className="trade__card-row">
                                <span className="trade__card-label">Märkte</span>
                                <div className="trade__card-market">
                  <span className="trade__icon" aria-hidden="true">
                    {row.icon}
                  </span>
                                    <span className="trade__symbol">{row.symbol}</span>
                                </div>
                            </div>
                            <div className="trade__card-row">
                                <span className="trade__card-label">Preis:</span>
                                <span className="trade__card-value">{`${formatNumber(row.price, { digits: 2 })} USD`}</span>
                            </div>
                            <div className="trade__card-row trade__card-row--change">
                                <span className="trade__card-label">Änderung %</span>
                                <span
                                    className={`trade__change-badge ${
                                        row.change > 0 ? 'trade__change-badge--up' : row.change < 0 ? 'trade__change-badge--down' : ''
                                    }`}
                                >
                  {`${row.change > 0 ? '+' : ''}${formatNumber(row.change, { digits: 2 })}%`}
                </span>
                            </div>
                            <div className="trade__card-row">
                                <span className="trade__card-label">Marktkapitalisierung:</span>
                                <span className="trade__card-value">
                  {row.marketCap ? `${formatNumber(row.marketCap, { digits: 3, compact: true })}` : '—'}
                </span>
                            </div>
                            <div className="trade__card-row">
                                <span className="trade__card-label">Volumen 24h:</span>
                                <span className="trade__card-value">
                  {row.volume ? `${formatNumber(row.volume, { digits: 3, compact: true })}` : '—'}
                </span>
                            </div>
                        </div>
                    ))}
                    {error && <div className="trade__error">{error}</div>}
                </div>
            </div>
        </section>
    )
}