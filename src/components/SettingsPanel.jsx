// spolocny panel pre nastavenia (titulky aj zvuk)
// fokus na nadpis, escape, tlacidlo hotovo
import { useEffect, useRef } from 'react'
import Button from './Button.jsx'

// children - то що всередині <SettingsPanel>...</SettingsPanel>
// describedBy - id тексту який čítačka прочитає разом з заголовком
function SettingsPanel({
    id,
    title,
    closeLabel = 'Hotovo',
    describedBy,
    onClose,
    children,
}) {
    const headingRef = useRef(null)

    // ked sa panel otvori, fokus ide na nadpis
    useEffect(() => {
        headingRef.current.focus()
    }, []) // [] = тільки 1 раз

    // escape zavrie panel
    function handleKeyDown(e) {
        if (e.key === 'Escape') onClose()
    }

    return (
        // linter tu hlasi chybu, ale je to ok: section sama nie je interaktivna,
        // len chyta Escape z tlacidiel a posuvnikov vnutri (udalost "vybubla" hore)
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
        <section
            id={id}
            className="card"
            aria-labelledby={`${id}-title`} // назва секції = заголовок
            onKeyDown={handleKeyDown}
        >
            {/* aria-describedby - čítačka прочитає ще й пояснення */}
            {/* tabIndex -1 - табом сюди не попадеш, але з коду можна */}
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
