// zvuk pre video kde je opis uz zmiesany (PP02-P)
// nerobime falosne dva posuvniky, len celkova hlasitost
// po 2. teste: tlacidlo, ktore prepne na verziu so samostatnou stopou
import Button from './Button.jsx'
import SettingsPanel from './SettingsPanel.jsx'
import VolumeControl from './VolumeControl.jsx'
import './MixedAudioPanel.css'

// onSwitch - якщо є версія з окремим opisom, інакше нема кнопки
function MixedAudioPanel({ id, volume, onChange, onSwitch, onClose }) {
    return (
        <SettingsPanel
            id={id}
            title="Nastavenia zvuku"
            closeLabel="Pokračovať vo videu"
            // попередження читається з заголовком, навіть якщо одразу тиснуть Tab
            describedBy={`${id}-notice`}
            onClose={onClose}
        >
            <div id={`${id}-notice`} className="notice">
                <p className="notice-title">
                    Samostatná hlasitosť opisu nie je dostupná.
                </p>
                <p>
                    Zvukový opis je v tomto videu už zmiešaný s pôvodným zvukom.
                    Ich hlasitosť nemožno upraviť oddelene.
                </p>
            </div>

            {/* v teste ludia nevedeli, ako sa dostat k videu s oddelenym opisom */}
            {/* тепер одна кнопка: те саме відео, той самий час, одразу nastavenia zvuku */}
            {onSwitch && (
                <Button onClick={onSwitch}>
                    Prepnúť na verziu so samostatnou stopou
                </Button>
            )}

            {/* одна гучність на все */}
            <VolumeControl
                id={`${id}-total`}
                label="Celková hlasitosť"
                value={volume}
                onChange={onChange}
            />

            <p className="panel-help">
                Mení sa celá zmiešaná stopa. Prehrávanie môže pokračovať.
            </p>
        </SettingsPanel>
    )
}

export default MixedAudioPanel
