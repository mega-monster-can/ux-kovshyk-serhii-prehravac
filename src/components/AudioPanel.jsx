// zvuk ked je opis samostatna stopa (PP02-H)
// povodny zvuk a opis maju kazdy svoju hlasitost
import SettingsPanel from './SettingsPanel.jsx'
import VolumeControl from './VolumeControl.jsx'

function AudioPanel({
    id,
    originalVolume,
    descriptionVolume,
    onOriginalChange,
    onDescriptionChange,
    onClose,
}) {
    return (
        <SettingsPanel id={id} title="Nastavenia zvuku" onClose={onClose}>
            <p className="panel-help">
                Opis a pôvodný zvuk sú oddelené. Každú hlasitosť môžete upraviť
                samostatne.
            </p>

            {/* той самий компонент 2 рази, різні props */}
            <VolumeControl
                id={`${id}-original`}
                label="Pôvodný zvuk"
                value={originalVolume}
                onChange={onOriginalChange}
            />

            <VolumeControl
                id={`${id}-description`}
                label="Zvukový opis"
                value={descriptionVolume}
                onChange={onDescriptionChange}
            />

            <p className="panel-help">
                Zmena sa použije ihneď. Hotovo zatvorí nastavenia a zachová
                zvolené hodnoty.
            </p>
        </SettingsPanel>
    )
}

export default AudioPanel
