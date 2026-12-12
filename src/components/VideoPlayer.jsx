import { useEffect, useRef, useState } from 'react'
import { formatOffset } from '../utils/formatOffset.js'
import { usePersistentState } from '../hooks/usePersistentState.js'
import { formatTime } from '../utils/formatTime.js'
import Button from './Button.jsx'
import CaptionOverlay from './CaptionOverlay.jsx'
import CaptionTimingPanel from './CaptionTimingPanel.jsx'
import './VideoPlayer.css'

function VideoPlayer({ video }) {
    // Odkazy na skutočné prvky <video> a <track>
    const videoRef = useRef(null)
    const trackRef = useRef(null)
    const settingsButtonRef = useRef(null)

    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [cues, setCues] = useState([])
    const [offset, setOffset] = usePersistentState(`offset-${video.id}`, 0)
    const [isTimingOpen, setIsTimingOpen] = useState(false)

    // Načítanie titulkov zo súboru WebVTT
    useEffect(() => {
        const trackEl = trackRef.current
        const track = trackEl.track

        // "hidden": prehliadač titulky načíta, ale nekreslí ich sám
        track.mode = 'hidden'

        function handleLoad() {
            setCues(Array.from(track.cues))
        }

        trackEl.addEventListener('load', handleLoad)
        // Ak bol súbor načítaný ešte pred pridaním poslucháča
        if (trackEl.readyState === 2) handleLoad()

        return () => trackEl.removeEventListener('load', handleLoad)
    }, [video.captions])
    // Počas prehrávania čítame čas pri každom snímku obrazovky (~60x za sekundu),
    // aby sa titulky menili presne, aj pri posune o 0,1 s
    useEffect(() => {
        if (!isPlaying) return

        let frameId
        function tick() {
            setCurrentTime(videoRef.current.currentTime)
            frameId = requestAnimationFrame(tick)
        }
        frameId = requestAnimationFrame(tick)

        return () => cancelAnimationFrame(frameId)
    }, [isPlaying])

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
    // Kontrola úpravy: vrátime sa o pár sekúnd a úsek prehráme znova
    function replayLast(seconds) {
        const el = videoRef.current
        el.currentTime = Math.max(0, el.currentTime - seconds)
        el.play()
    }
    // Hotovo / Escape: zatvoríme panel a vrátime fokus na tlačidlo, ktoré ho otvorilo
    function closeTiming() {
        setIsTimingOpen(false)
        settingsButtonRef.current.focus()
    }

    return (
        <section className="player" aria-label="Prehrávač videa">
            <div className="player-main">
                <div className="player-screen">
                    <video
                        ref={videoRef}
                        className="player-video"
                        src={video.src}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                    >
                        <track
                            ref={trackRef}
                            kind="captions"
                            srcLang="sk"
                            label="Slovenčina"
                            src={video.captions}
                        />
                    </video>

                    <CaptionOverlay
                        cues={cues}
                        currentTime={currentTime}
                        offset={offset}
                    />
                </div>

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
            </div>

            <div className="player-side">
                <section className="card" aria-labelledby="settings-title">
                    <h3 id="settings-title">Nastavenia prehrávania</h3>
                    <p>Titulky: zapnuté · posun {formatOffset(offset)}</p>
                    <Button
                        ref={settingsButtonRef}
                        aria-expanded={isTimingOpen}
                        aria-controls="caption-timing"
                        onClick={() => setIsTimingOpen(!isTimingOpen)}
                    >
                        Nastavenia titulkov
                    </Button>
                </section>

                {isTimingOpen && (
                    <CaptionTimingPanel
                        id="caption-timing"
                        offset={offset}
                        onChange={setOffset}
                        onReplay={() => replayLast(5)}
                        onClose={closeTiming}
                    />
                )}
            </div>
        </section>
    )
}

export default VideoPlayer
