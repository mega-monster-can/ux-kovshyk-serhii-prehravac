// ukaze titulok pre aktualny cas videa (aj s posunom)
// offset minus = skor, plus = neskor
import CaptionText from './CaptionText.jsx'
import './CaptionOverlay.css'

// captionStyle - velkost, farba, pozadie z panelu Vzhľad titulkov
function CaptionOverlay({ cues, currentTime, offset, captionStyle }) {
    // напр offset -1 і відео на 5 с -> шукаєм титр для 6 с
    const captionTime = currentTime - offset

    // шукаєм титр в який попадає час
    const activeCue = cues.find(
        (cue) => captionTime >= cue.startTime && captionTime < cue.endTime,
    )

    if (!activeCue) return null // нема титру - нічого не показуєм

    return (
        <div className="captions">
            <CaptionText captionStyle={captionStyle}>
                {activeCue.text}
            </CaptionText>
        </div>
    )
}

export default CaptionOverlay
