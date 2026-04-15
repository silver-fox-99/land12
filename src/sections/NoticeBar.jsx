import { useEffect, useMemo, useState } from 'react'

export function NoticeBar({
                              text,
                              className = '',
                              bottom = false,
                              closable = false,
                              storageKey = '',
                          }) {
    const canPersist = closable && storageKey
    const hiddenKey = useMemo(() => (canPersist ? `notice-bar:${storageKey}:hidden` : ''), [canPersist, storageKey])

    const [isHidden, setIsHidden] = useState(false)
    const [isReady, setIsReady] = useState(!canPersist)

    useEffect(() => {
        if (!canPersist) return

        const savedValue = window.localStorage.getItem(hiddenKey)
        setIsHidden(savedValue === '1')
        setIsReady(true)
    }, [canPersist, hiddenKey])

    const handleClose = () => {
        setIsHidden(true)

        if (canPersist) {
            window.localStorage.setItem(hiddenKey, '1')
        }
    }

    if (!isReady || isHidden) {
        return null
    }

    return (
        <div className={`notice-bar${bottom ? ' notice-bar--bottom' : ''}${className ? ` ${className}` : ''}`}>
            <div className="notice-bar__inner">
                <p className="notice-bar__text">{text}</p>

                {closable && (
                    <button
                        type="button"
                        className="notice-bar__close"
                        onClick={handleClose}
                        aria-label="Close notice"
                    >
                        ×
                    </button>
                )}
            </div>
        </div>
    )
}