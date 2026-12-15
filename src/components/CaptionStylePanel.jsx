// panel na vzhlad titulkov - velkost, farba, pozadie
// navrh od mentorov, plati pre vsetky videa
// pri vlastnej farbe ukaze kontrast a upozorni ked je maly
import Button from './Button.jsx'
import SettingsPanel from './SettingsPanel.jsx'
import OptionGroup from './OptionGroup.jsx'
import CaptionText from './CaptionText.jsx'
import {
    CAPTION_SIZES,
    CAPTION_COLORS,
    CAPTION_BACKGROUNDS,
    DEFAULT_CAPTION_STYLE,
    resolveCaptionColors,
} from '../data/captionStyles.js'
import { captionContrast, MIN_CONTRAST } from '../utils/contrast.js'
import './CaptionStylePanel.css'

// captionStyle = { size, color, background, customColor, customBackground }
function CaptionStylePanel({ id, captionStyle, onChange, onClose }) {
    // міняю тільки одну властивість, решту лишаю як було
    // ...captionStyle = скопіювати старий об'єкт, потім перезаписати одне поле
    function update(key, value) {
        onChange({ ...captionStyle, [key]: value })
    }

    // kontrast pre aktualne nastavenie (najhorsi pripad)
    const { text, background, alpha } = resolveCaptionColors(captionStyle)
    const contrast = captionContrast(text, background, alpha)
    const isLow = contrast < MIN_CONTRAST
    const contrastText = contrast.toFixed(1).replace('.', ',') // 4.5 -> "4,5"
    // малий контраст -> ще клас з жовтим попередженням
    const contrastClass = isLow ? 'contrast contrast-low' : 'contrast'

    return (
        <SettingsPanel id={id} title="Vzhľad titulkov" onClose={onClose}>
            <p className="panel-help">
                Zmena sa použije ihneď a platí pre všetky videá.
            </p>

            {/* ukazka - ked je video pauznute, titulok tam nemusi byt */}
            {/* aria-hidden - čítačka це не читає, вибір і так чути з radio */}
            <div className="caption-preview" aria-hidden="true">
                <CaptionText captionStyle={captionStyle}>
                    Takto budú vyzerať titulky.
                </CaptionText>
            </div>

            {/* kontrast vzdy viditelny, pri malom zlte upozornenie */}
            {/* role status - čítačka скаже коли зміниться */}
            {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role */}
            <p className={contrastClass} role="status">
                <span className="contrast-value">
                    Kontrast {contrastText} : 1
                </span>
                <span>
                    {isLow
                        ? 'Titulky môžu byť zle čitateľné. Odporúča sa aspoň 4,5 : 1.'
                        : 'Dobre čitateľné.'}
                </span>
            </p>

            {/* 3 групи radio, той самий компонент що і крок в časovaní */}
            <OptionGroup
                name={`${id}-size`}
                legend="Veľkosť písma"
                options={CAPTION_SIZES}
                value={captionStyle.size}
                onChange={(value) => update('size', value)}
            />

            <OptionGroup
                name={`${id}-color`}
                legend="Farba textu"
                options={CAPTION_COLORS}
                value={captionStyle.color}
                onChange={(value) => update('color', value)}
            />
            {/* палітра тільки коли вибрано "Vlastná" */}
            {captionStyle.color === 'custom' && (
                <label className="color-field">
                    <input
                        type="color" // браузер сам покаже палітру
                        value={captionStyle.customColor}
                        onChange={(e) => update('customColor', e.target.value)}
                    />
                    Vlastná farba textu
                </label>
            )}

            <OptionGroup
                name={`${id}-background`}
                legend="Pozadie"
                options={CAPTION_BACKGROUNDS}
                value={captionStyle.background}
                onChange={(value) => update('background', value)}
            />
            {captionStyle.background === 'custom' && (
                <label className="color-field">
                    <input
                        type="color"
                        value={captionStyle.customBackground}
                        onChange={(e) =>
                            update('customBackground', e.target.value)
                        }
                    />
                    Vlastná farba pozadia
                </label>
            )}

            {/* naspat na povodny vzhlad, ako reset pri posune */}
            <Button onClick={() => onChange(DEFAULT_CAPTION_STYLE)}>
                Obnoviť predvolený vzhľad
            </Button>
        </SettingsPanel>
    )
}

export default CaptionStylePanel
