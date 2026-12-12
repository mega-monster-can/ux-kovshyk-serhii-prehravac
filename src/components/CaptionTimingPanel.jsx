import { useEffect, useRef, useState } from 'react'
import {
    describeOffset,
    formatOffset,
    formatSeconds,
} from '../utils/formatOffset.js'
import Button from './Button.jsx'
import './CaptionTimingPanel.css'

const STEPS = [0.1, 0.5, 1] // možné kroky jednej úpravy v sekundách
const LIMIT = 10 // najväčší posun oboma smermi

function CaptionTimingPanel({ id, offset, onChange, onReplay, onClose }) {
    const headingRef = useRef(null)
    const [step, setStep] = useState(0.5)

    // Po otvorení presunieme fokus na nadpis, čítačka ho hneď prečíta
    useEffect(() => {
        headingRef.current.focus()
    }, [])

    function shift(delta) {
        // Zaokrúhlenie na desatiny: 0.1 + 0.2 v JavaScripte nie je presne 0.3
        const next = Math.round((offset + delta) * 10) / 10
        onChange(Math.max(-LIMIT, Math.min(LIMIT, next)))
    }

    // Klávesa Escape zatvorí panel rovnako ako tlačidlo Hotovo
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
            <h3 id={`${id}-title`} ref={headingRef} tabIndex={-1}>
                Časovanie titulkov
            </h3>

            {/* role="status": čítačka oznámi každú zmenu posunu */}
            <p className="timing-status" role="status">
                <span className="timing-value">Použitý posun: {formatOffset(offset)}</span>
                <span className="timing-hint">{describeOffset(offset)}</span>
            </p>

            <p className="timing-help">
                Mínus = titulky skôr. Plus = titulky neskôr. Zmena sa použije ihneď.
            </p>

            {/* Skupina prepínačov: šípky menia výber, čítačka oznámi "2 z 3" */}
            <fieldset className="timing-steps">
                <legend>Veľkosť kroku</legend>
                <div className="timing-steps-options">
                    {STEPS.map((value) => (
                        <label key={value} className="timing-step">
                            <input
                                type="radio"
                                name={`${id}-step`}
                                checked={step === value}
                                onChange={() => setStep(value)}
                            />
                            {formatSeconds(value)}
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="timing-buttons">
                <Button onClick={() => shift(-step)}>Titulky skôr</Button>
                <Button onClick={() => shift(step)}>Titulky neskôr</Button>
            </div>

            {/* Krok 3 scenára PP01: skontrolovať krátky úsek videa */}
            <Button onClick={onReplay}>Prehrať znova posledných 5 s</Button>

            <Button onClick={() => onChange(0)}>Obnoviť pôvodné časovanie (0 s)</Button>
            <p className="timing-help">
                Obnovenie ruší iba dodatočný posun. Pôvodne oneskorené titulky treba
                znova upraviť.
            </p>

            <Button variant="primary" onClick={onClose}>
                Hotovo
            </Button>
        </section>
    )
}

export default CaptionTimingPanel
