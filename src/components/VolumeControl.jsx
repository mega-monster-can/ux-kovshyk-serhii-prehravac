// jedna hlasitost: posuvnik + tlacidla Znizit / Zvysit
// posuvnik pre klavesnicu a citacku, tlacidla pre dotyk
import { useState } from 'react'
import Button from './Button.jsx'
import './VolumeControl.css'

const STEP = 10 // krok v %

function VolumeControl({ id, label, value, onChange }) {
    // що скаже čítačka після кнопки
    const [announcement, setAnnouncement] = useState('')

    function change(delta) {
        const next = Math.max(0, Math.min(100, value + delta)) // від 0 до 100
        onChange(next)
        // tlacidlo hodnotu nepovie, tak cez skryty text
        setAnnouncement(`${label}: ${next} %`)
    }

    return (
        <div className="volume">
            <div className="volume-header">
                {/* htmlFor звязує підпис з повзунком */}
                <label htmlFor={id} className="volume-label">
                    {label}
                </label>
                {/* aria-hidden бо повзунок і так каже значення */}
                <span className="volume-value" aria-hidden="true">
                    {value} %
                </span>
            </div>

            <input
                id={id}
                type="range"
                className="volume-slider"
                min={0}
                max={100}
                step={STEP}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                aria-valuetext={`${value} %`}
            />

            <div className="volume-buttons">
                {/* кнопок Znížiť дві, тому в aria-label пишу яку гучність
                    (видиме слово на початку, WCAG 2.5.3) */}
                <Button
                    onClick={() => change(-STEP)}
                    aria-label={`Znížiť: ${label}`}
                >
                    Znížiť
                </Button>
                <Button
                    onClick={() => change(STEP)}
                    aria-label={`Zvýšiť: ${label}`}
                >
                    Zvýšiť
                </Button>
            </div>

            {/* не видно, але čítačka прочитає */}
            {/* role="status" namiesto <output> - istejsie pre citacky */}
            {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role */}
            <span className="visually-hidden" role="status">
                {announcement}
            </span>
        </div>
    )
}

export default VolumeControl
