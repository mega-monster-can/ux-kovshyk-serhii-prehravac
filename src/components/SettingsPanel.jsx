import { useEffect, useRef } from 'react'
import Button from './Button.jsx'

// Spoločný základ pre panely nastavení:
// fokus na nadpis po otvorení, Escape a tlačidlo na zatvorenie
function SettingsPanel({
    id,
    title,
    closeLabel = 'Hotovo',
    describedBy,
    onClose,
    children,
}) {
    const headingRef = useRef(null)

    // Po otvorení presunieme fokus na nadpis, čítačka ho hneď prečíta
    useEffect(() => {
        headingRef.current.focus()
    }, [])

    // Klávesa Escape zatvorí panel rovnako ako tlačidlo
    function handleKeyDown(e) {
        if (e.key === 'Escape') onClose()
    }

    return (
        <section
            id={id}
            className="card"
            aria-labelledby={`${id}-title`}
            onKeyDown={handleKeyDown}
        >
            {/* aria-describedby: čítačka po nadpise prečíta aj dôležité vysvetlenie */}
            <h3
                id={`${id}-title`}
                ref={headingRef}
                tabIndex={-1}
                aria-describedby={describedBy}
            >
                {title}
            </h3>

            {children}

            <Button variant="primary" onClick={onClose}>
                {closeLabel}
            </Button>
        </section>
    )
}

export default SettingsPanel
