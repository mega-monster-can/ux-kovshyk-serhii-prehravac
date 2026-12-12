import { useState } from 'react'
import Button from './Button.jsx'
import './VolumeControl.css'

const STEP = 10 // krok v percentách

// Jedna hlasitosť: posuvník + tlačidlá Znížiť / Zvýšiť
function VolumeControl({ id, label, value, onChange }) {
    const [announcement, setAnnouncement] = useState('')

    function change(delta) {
        const next = Math.max(0, Math.min(100, value + delta))
        onChange(next)
        // Tlačidlo ostáva vo fokuse, novú hodnotu preto oznámime cez skrytý text
        setAnnouncement(`${label}: ${next} %`)
    }

    return (
        <div className="volume">
            <div className="volume-header">
                <label htmlFor={id} className="volume-label">
                    {label}
                </label>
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
                <Button onClick={() => change(-STEP)} aria-label={`Znížiť: ${label}`}>
                    Znížiť
                </Button>
                <Button onClick={() => change(STEP)} aria-label={`Zvýšiť: ${label}`}>
                    Zvýšiť
                </Button>
            </div>

            <span className="visually-hidden" role="status">
                {announcement}
            </span>
        </div>
    )
}

export default VolumeControl
