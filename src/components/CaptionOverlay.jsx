// ukaze titulok pre aktualny cas videa (aj s posunom)
// offset minus = skor, plus = neskor
import './CaptionOverlay.css'

function CaptionOverlay({ cues, currentTime, offset }) {
    // напр offset -1 і відео на 5 с -> шукаєм титр для 6 с
    const captionTime = currentTime - offset

    // шукаєм титр в який попадає час
    const activeCue = cues.find(
        (cue) => captionTime >= cue.startTime && captionTime < cue.endTime,
    )

    if (!activeCue) return null // нема титру - нічого не показуєм

    return (
        <div className="captions">
            <span className="captions-text">{activeCue.text}</span>
        </div>
    )
}

export default CaptionOverlay
