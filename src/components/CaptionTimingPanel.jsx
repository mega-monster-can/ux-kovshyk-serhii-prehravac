// panel na posun titulkov (PP01)
// skor / neskor, krok, prehrat 5 s znova, reset na 0
import { useState } from 'react'
import Button from './Button.jsx'
import SettingsPanel from './SettingsPanel.jsx'
import {
    formatOffset,
    formatSeconds,
    describeOffset,
} from '../utils/formatOffset.js'
import './CaptionTimingPanel.css'

const STEPS = [0.1, 0.5, 1] // kroky v sekundach
const LIMIT = 10 // max posun +-10 s

function CaptionTimingPanel({ id, offset, onChange, onReplay, onClose }) {
    const [step, setStep] = useState(0.5) // спочатку 0,5 s

    // двигаєм титри (мінус = раніше, плюс = пізніше)
    function shift(delta) {
        // округляю бо в js 0.1 + 0.2 = 0.30000000000000004
        const next = Math.round((offset + delta) * 10) / 10
        // не більше 10 і не менше -10
        onChange(Math.max(-LIMIT, Math.min(LIMIT, next)))
    }

    return (
        <SettingsPanel id={id} title="Časovanie titulkov" onClose={onClose}>
            {/* role status - čítačka скаже кожну зміну */}
            {/* linter radi <output>, ale role="status" citacky podporuju istejsie */}
            {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role */}
            <p className="timing-status" role="status">
                <span className="timing-value">
                    Použitý posun: {formatOffset(offset)}
                </span>
                <span className="timing-hint">{describeOffset(offset)}</span>
            </p>

            <p className="panel-help">
                Mínus = titulky skôr. Plus = titulky neskôr. Zmena sa použije
                ihneď.
            </p>

            {/* вибір кроку, стрілками теж можна */}
            {/* fieldset + legend для групи радіо кнопок */}
            <fieldset className="timing-steps">
                <legend>Veľkosť kroku</legend>
                <div className="timing-steps-options">
                    {STEPS.map((value) => (
                        // label навколо щоб клікати на всю рамку
                        <label key={value} className="timing-step">
                            <input
                                type="radio"
                                name={`${id}-step`} // однакове name = одна група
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

            {/* krok 3 v PP01 - pozriet kusok videa znova */}
            <Button onClick={onReplay}>Prehrať znova posledných 5 s</Button>

            {/* PP01-P reset. не роблю disabled, навіть на 0 s */}
            <Button onClick={() => onChange(0)}>
                Obnoviť pôvodné časovanie (0 s)
            </Button>
            <p className="panel-help">
                Obnovenie ruší iba dodatočný posun. Pôvodne oneskorené titulky
                treba znova upraviť.
            </p>
        </SettingsPanel>
    )
}

export default CaptionTimingPanel
