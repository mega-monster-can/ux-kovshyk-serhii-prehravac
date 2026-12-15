// jeden titulok s nastavenym vzhladom
// pouziva sa na videu (CaptionOverlay) aj ako ukazka v paneli
import { resolveCaptionColors } from '../data/captionStyles.js'
import './CaptionText.css'

// captionStyle = { size, color, background, customColor, customBackground }
function CaptionText({ captionStyle, children }) {
    // готові або власні кольори -> справжні hex
    const { text, background, alpha } = resolveCaptionColors(captionStyle)

    // alpha 0.7 -> 'b3', і дописую до hex: '#0c0c0d' + 'b3' = напівпрозорий
    const alphaHex = Math.round(alpha * 255)
        .toString(16)
        .padStart(2, '0')

    return (
        // farby a velkost idu do css premennych, css ich pouzije
        <span
            className="captions-text"
            style={{
                '--caption-scale': captionStyle.size,
                '--caption-color': text,
                '--caption-background': background + alphaHex,
            }}
        >
            {children}
        </span>
    )
}

export default CaptionText
