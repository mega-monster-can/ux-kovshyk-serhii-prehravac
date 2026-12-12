import './CaptionOverlay.css'

// Zobrazí titulok, ktorý patrí k aktuálnemu času videa
function CaptionOverlay({ cues, currentTime }) {
    const activeCue = cues.find(
        (cue) => currentTime >= cue.startTime && currentTime < cue.endTime,
    )

    if (!activeCue) return null

    return (
        <div className="captions">
            <span className="captions-text">{activeCue.text}</span>
        </div>
    )
}

export default CaptionOverlay
