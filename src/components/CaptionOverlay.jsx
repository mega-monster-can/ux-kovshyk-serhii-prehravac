import './CaptionOverlay.css'

// Zobrazí titulok, ktorý patrí k aktuálnemu času videa
// offset < 0: titulky skôr, offset > 0: titulky neskôr
function CaptionOverlay({ cues, currentTime, offset }) {
    const captionTime = currentTime - offset

    const activeCue = cues.find(
        (cue) => captionTime >= cue.startTime && captionTime < cue.endTime,
    )

    if (!activeCue) return null

    return (
        <div className="captions">
            <span className="captions-text">{activeCue.text}</span>
        </div>
    )
}

export default CaptionOverlay
