import { useEffect, useRef, useState } from 'react'
import { useAudioDescription } from '../hooks/useAudioDescription.js'
import { usePersistentState } from '../hooks/usePersistentState.js'
import { formatOffset } from '../utils/formatOffset.js'
import { formatTime } from '../utils/formatTime.js'
import AudioPanel from './AudioPanel.jsx'
import Button from './Button.jsx'
import CaptionOverlay from './CaptionOverlay.jsx'
import CaptionTimingPanel from './CaptionTimingPanel.jsx'
import MixedAudioPanel from './MixedAudioPanel.jsx'
import './VideoPlayer.css'

function VideoPlayer({ video }) {
    // Odkazy na skutočné prvky <video>, <track> a na tlačidlá nastavení
    const videoRef = useRef(null)
    const trackRef = useRef(null)
    const captionsButtonRef = useRef(null)
    const audioButtonRef = useRef(null)

    const [isPlaying, setIsPlaying] = useState(false)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [cues, setCues] = useState([])

    // Ktorý panel je otvorený: null, 'captions' alebo 'audio'
    const [openPanel, setOpenPanel] = useState(null)

    // Nastavenia uložené zvlášť pre každé video
    const [offset, setOffset] = usePersistentState(`offset-${video.id}`, 0)
    const [originalVolume, setOriginalVolume] = usePersistentState(
        `volume-original-${video.id}`,
        80,
    )
    const [descriptionVolume, setDescriptionVolume] = usePersistentState(
        `volume-description-${video.id}`,
        40,
    )

    // Samostatná stopa opisu ide spolu s videom a má vlastnú hlasitosť
    useAudioDescription(videoRef, video.audioDescription, descriptionVolume)

    // Hlasitosť pôvodného zvuku videa: 0 – 100 % -> 0 – 1
    useEffect(() => {
        videoRef.current.volume = originalVolume / 100
    }, [originalVolume])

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

    // Tlačidlo otvorí svoj panel, alebo ho zatvorí, ak je už otvorený
    function togglePanel(name) {
        setOpenPanel(openPanel === name ? null : name)
    }

    // Hotovo / Escape: zatvoríme panel a vrátime fokus na tlačidlo, ktoré ho otvorilo
    function closePanel() {
        const button =
            openPanel === 'captions' ? captionsButtonRef.current : audioButtonRef.current
        setOpenPanel(null)
        button.focus()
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
                    <p>
                        {video.audioDescription
                            ? `Zvuk: pôvodný ${originalVolume} % · opis ${descriptionVolume} %`
                            : `Zvuk: spoločná stopa · hlasitosť ${originalVolume} %`}
                    </p>
                    <Button
                        ref={captionsButtonRef}
                        aria-expanded={openPanel === 'captions'}
                        aria-controls="caption-timing"
                        onClick={() => togglePanel('captions')}
                    >
                        Nastavenia titulkov
                    </Button>
                    <Button
                        ref={audioButtonRef}
                        aria-expanded={openPanel === 'audio'}
                        aria-controls="audio-settings"
                        onClick={() => togglePanel('audio')}
                    >
                        Nastavenia zvuku
                    </Button>
                </section>

                {openPanel === 'captions' && (
                    <CaptionTimingPanel
                        id="caption-timing"
                        offset={offset}
                        onChange={setOffset}
                        onReplay={() => replayLast(5)}
                        onClose={closePanel}
                    />
                )}

                {openPanel === 'audio' && video.audioDescription && (
                    <AudioPanel
                        id="audio-settings"
                        originalVolume={originalVolume}
                        descriptionVolume={descriptionVolume}
                        onOriginalChange={setOriginalVolume}
                        onDescriptionChange={setDescriptionVolume}
                        onClose={closePanel}
                    />
                )}

                {openPanel === 'audio' && !video.audioDescription && (
                    <MixedAudioPanel
                        id="audio-settings"
                        volume={originalVolume}
                        onChange={setOriginalVolume}
                        onClose={closePanel}
                    />
                )}
            </div>
        </section>
    )
}

export default VideoPlayer
