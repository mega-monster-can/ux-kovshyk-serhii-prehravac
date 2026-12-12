import { useState } from 'react'
import Button from './Button.jsx'
import SettingsPanel from './SettingsPanel.jsx'
import {
    formatOffset,
    formatSeconds,
    describeOffset,
} from '../utils/formatOffset.js'
import './CaptionTimingPanel.css'

const STEPS = [0.1, 0.5, 1] // možné kroky jednej úpravy v sekundách
const LIMIT = 10 // najväčší posun oboma smermi

function CaptionTimingPanel({ id, offset, onChange, onReplay, onClose }) {
    const [step, setStep] = useState(0.5)

    function shift(delta) {
        // Zaokrúhlenie na desatiny: 0.1 + 0.2 v JavaScripte nie je presne 0.3
        const next = Math.round((offset + delta) * 10) / 10
        onChange(Math.max(-LIMIT, Math.min(LIMIT, next)))
    }

    return (
        <SettingsPanel id={id} title="Časovanie titulkov" onClose={onClose}>
            {/* role="status": čítačka oznámi každú zmenu posunu */}
            <p className="timing-status" role="status">
                <span className="timing-value">Použitý posun: {formatOffset(offset)}</span>
                <span className="timing-hint">{describeOffset(offset)}</span>
            </p>

            <p className="panel-help">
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
            <p className="panel-help">
                Obnovenie ruší iba dodatočný posun. Pôvodne oneskorené titulky treba
                znova upraviť.
            </p>
        </SettingsPanel>
    )
}

export default CaptionTimingPanel
