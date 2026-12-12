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
    // Posun vo videu: hodnota posuvníka = čas v sekundách
    function handleSeek(e) {
        const time = Number(e.target.value)
        videoRef.current.currentTime = time
        setCurrentTime(time) // hneď, nečakáme na udalosť timeupdate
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
            <input
                type="range"
                className="player-progress"
                min={0}
                max={duration}
                step={1}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Pozícia vo videu"
                aria-valuetext={`${formatTime(currentTime)} z ${formatTime(duration)}`}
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
