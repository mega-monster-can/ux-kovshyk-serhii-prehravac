import { useRef, useState } from 'react'
import Button from './Button.jsx'
import { formatTime } from '../utils/formatTime.js'
import './VideoPlayer.css'

function VideoPlayer({ video }) {
    // Odkaz na skutočný prvok <video>, aby sme ho mohli ovládať
    const videoRef = useRef(null)

    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)

    function togglePlay() {
        const el = videoRef.current
        if (el.paused) {
            el.play()
        } else {
            el.pause()
        }
    }

    return (
        <section className="player" aria-label="Prehrávač videa">
            <video
                ref={videoRef}
                className="player-video"
                src={video.src}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            />

            <div className="player-controls">
                <Button variant="primary" onClick={togglePlay}>
                    {isPlaying ? 'Pozastaviť' : 'Prehrať'}
                </Button>
                <span className="player-time">
                    {formatTime(currentTime)} / {formatTime(duration)}
                </span>
            </div>
        </section>
    )
}

export default VideoPlayer
