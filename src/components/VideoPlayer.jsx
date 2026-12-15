// prehravac - video, titulky, tlacidla a panely nastaveni (PP01, PP02)
// tu je stav ktory potrebuje viac komponentov
import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import CaptionOverlay from './CaptionOverlay.jsx'
import CaptionTimingPanel from './CaptionTimingPanel.jsx'
import CaptionStylePanel from './CaptionStylePanel.jsx'
import AudioPanel from './AudioPanel.jsx'
import MixedAudioPanel from './MixedAudioPanel.jsx'
import Transcript from './Transcript.jsx'
import { formatTime } from '../utils/formatTime.js'
import { formatOffset } from '../utils/formatOffset.js'
import { usePersistentState } from '../hooks/usePersistentState.js'
import { useAudioDescription } from '../hooks/useAudioDescription.js'
import {
    CAPTION_COLORS,
    CAPTION_BACKGROUNDS,
    DEFAULT_CAPTION_STYLE,
    labelOf,
} from '../data/captionStyles.js'
import './VideoPlayer.css'

// rychlosti prehravania, pomale pomozu ked clovek nestiha citat titulky
const RATES = [0.5, 0.75, 1, 1.25, 1.5]

// start = { panel, time } ked sa sem prepne z upozornenia (PP02-P), inak null
// onSwitchVideo - prepne na ine video (App to vie)
function VideoPlayer({ video, start, onSwitchVideo }) {
    // ref-и на video, track і кнопки
    // через ref можна робити play, pause, focus
    const videoRef = useRef(null)
    const trackRef = useRef(null)
    const captionsButtonRef = useRef(null)
    const styleButtonRef = useRef(null)
    const audioButtonRef = useRef(null)

    const [isPlaying, setIsPlaying] = useState(false) // грає чи ні
    const [currentTime, setCurrentTime] = useState(0) // поточний час
    const [duration, setDuration] = useState(0) // довжина відео
    const [cues, setCues] = useState([]) // титри з .vtt

    // ktory panel je otvoreny: null, 'captions', 'style' alebo 'audio'
    // якщо прийшли з попередження - одразу відкрита панель zvuku
    const [openPanel, setOpenPanel] = useState(start?.panel ?? null)

    // nastavenia ulozene pre kazde video zvlast
    // тримаю тут бо треба і панелям і титрам/звуку
    const [offset, setOffset] = usePersistentState(`offset-${video.id}`, 0)
    const [originalVolume, setOriginalVolume] = usePersistentState(
        `volume-original-${video.id}`,
        80,
    )
    const [descriptionVolume, setDescriptionVolume] = usePersistentState(
        `volume-description-${video.id}`,
        40,
    )

    // vzhlad titulkov - spolocny pre vsetky videa (preto bez video.id v kluci)
    // { size, color, background, customColor, customBackground }, в localStorage як JSON
    const [savedCaptionStyle, setCaptionStyle] = usePersistentState(
        'caption-style',
        DEFAULT_CAPTION_STYLE,
    )
    // doplnim chybajuce polia z predvolenych (keby bolo ulozene zo starsej verzie)
    const captionStyle = { ...DEFAULT_CAPTION_STYLE, ...savedCaptionStyle }

    // titulky zapnute / vypnute a rychlost - tiez pre vsetky videa
    const [captionsOn, setCaptionsOn] = usePersistentState('captions-on', true)
    const [playbackRate, setPlaybackRate] = usePersistentState(
        'playback-rate',
        1,
    )

    // opis ide spolu s videom, ma vlastnu hlasitost aj rovnaku rychlost
    useAudioDescription(
        videoRef,
        video.audioDescription,
        descriptionVolume,
        playbackRate,
    )

    // hlasitost videa
    useEffect(() => {
        videoRef.current.volume = originalVolume / 100 // volume треба 0-1, тому /100
    }, [originalVolume])

    // rychlost videa
    // default теж ставлю, бо браузер при завантаженні скидає швидкість на default
    useEffect(() => {
        videoRef.current.defaultPlaybackRate = playbackRate
        videoRef.current.playbackRate = playbackRate
    }, [playbackRate])

    // nacitanie titulkov z .vtt
    // useEffect йде після малювання, тому track вже є
    useEffect(() => {
        const trackEl = trackRef.current
        const track = trackEl.track

        // hidden = prehliadac ich nacita ale neukaze, kreslime sami
        track.mode = 'hidden'

        // файл завантажився -> кладем титри в cues
        function handleLoad() {
            setCues(Array.from(track.cues))
        }

        trackEl.addEventListener('load', handleLoad)
        // якщо файл вже завантажився раніше
        if (trackEl.readyState === 2) handleLoad()

        // прибираєм слухача
        return () => trackEl.removeEventListener('load', handleLoad)
    }, [video.captions]) // знову тільки якщо змінився файл титрів

    // pocas prehravania beriem cas ~60x za sekundu
    // bo timeupdate je moc pomaly pre krok 0,1 s
    useEffect(() => {
        if (!isPlaying) return // на паузі не треба

        let frameId
        function tick() {
            setCurrentTime(videoRef.current.currentTime)
            frameId = requestAnimationFrame(tick) // і знов на наступний кадр
        }
        frameId = requestAnimationFrame(tick)

        return () => cancelAnimationFrame(frameId) // пауза -> стоп
    }, [isPlaying])

    // kratky popis vzhladu pre kartu, напр "125 % · žltá · tmavé pozadie"
    // toLowerCase - з маленької букви, бо це середина речення
    const colorName = labelOf(CAPTION_COLORS, captionStyle.color).toLowerCase()
    const backgroundName = labelOf(
        CAPTION_BACKGROUNDS,
        captionStyle.background,
    ).toLowerCase()
    const styleSummary = `${captionStyle.size * 100} % · ${colorName} · ${backgroundName} pozadie`

    // prehrat / pozastavit
    function togglePlay() {
        const el = videoRef.current
        if (el.paused) {
            el.play()
        } else {
            el.pause()
        }
        // isPlaying тут не міняю, це роблять onPlay / onPause
    }

    // skok na cas (posuvnik aj prepis)
    function seekTo(time) {
        videoRef.current.currentTime = time
        setCurrentTime(time) // одразу, бо інакше стрілки глючать
    }

    // posuvnik = cas v sekundach
    function handleSeek(e) {
        seekTo(Number(e.target.value))
    }

    // video nacitane - dlzka, a ked sme prisli z druhej verzie, ten isty cas
    function handleLoadedMetadata(e) {
        setDuration(e.currentTarget.duration)
        if (start?.time) seekTo(start.time) // ?. - якщо start нема, не падає
    }

    // prepnutie na verziu so samostatnou stopou (tlacidlo v upozorneni)
    function switchToAlternative() {
        onSwitchVideo(video.alternativeId, {
            panel: 'audio', // одразу nastavenia zvuku, бо людина хотіла міняти opis
            time: videoRef.current.currentTime, // продовжити з того ж місця
        })
    }

    // vrati sa o par sekund a prehra znova (krok 3 PP01)
    function replayLast(seconds) {
        const el = videoRef.current
        el.currentTime = Math.max(0, el.currentTime - seconds) // щоб не було мінус
        el.play()
    }

    // otvori panel, alebo zavrie ak uz je otvoreny
    function togglePanel(name) {
        setOpenPanel(openPanel === name ? null : name)
    }

    // hotovo / escape - zavrie panel a fokus ide spat na tlacidlo
    // інакше фокус губиться і юзер з клавіатурою летить на початок
    function closePanel() {
        // яка панель відкрита -> на ту кнопку вертаєм фокус
        const buttons = {
            captions: captionsButtonRef,
            style: styleButtonRef,
            audio: audioButtonRef,
        }
        const button = buttons[openPanel].current
        setOpenPanel(null)
        button.focus()
    }

    return (
        <section className="player" aria-label="Prehrávač videa">
            {/* ліва частина: відео, повзунок, кнопки */}
            <div className="player-main">
                <div className="player-screen">
                    <video
                        ref={videoRef}
                        className="player-video"
                        src={video.src}
                        // стан беру з подій самого відео
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onTimeUpdate={(e) =>
                            setCurrentTime(e.currentTarget.currentTime)
                        }
                        onLoadedMetadata={handleLoadedMetadata}
                    >
                        {/* титри, браузер сам читає .vtt */}
                        <track
                            ref={trackRef}
                            kind="captions"
                            srcLang="sk"
                            label="Slovenčina"
                            src={video.captions}
                        />
                    </video>

                    {/* наші титри поверх відео (тільки коли zapnuté) */}
                    {captionsOn && (
                        <CaptionOverlay
                            cues={cues}
                            currentTime={currentTime}
                            offset={offset}
                            captionStyle={captionStyle}
                        />
                    )}
                </div>

                {/* posuvnik, стрілки +-1 s, Home/End */}
                <input
                    type="range"
                    className="player-progress"
                    min={0}
                    max={duration}
                    step={1}
                    value={currentTime}
                    onChange={handleSeek}
                    aria-label="Pozícia vo videu" // назва для čítačky
                    aria-valuetext={`${formatTime(currentTime)} z ${formatTime(duration)}`} // що скаже čítačka
                />

                <div className="player-controls">
                    <Button variant="primary" onClick={togglePlay}>
                        {isPlaying ? 'Pozastaviť' : 'Prehrať'}
                    </Button>

                    {/* prepinac titulkov, aria-pressed - čítačka скаже stlačené / nestlačené */}
                    {/* текст не міняю, стан видно по галочці і aria-pressed */}
                    <Button
                        aria-pressed={captionsOn}
                        onClick={() => setCaptionsOn(!captionsOn)}
                    >
                        <span className="toggle-mark" aria-hidden="true">
                            {captionsOn ? '✓' : ''}
                        </span>
                        Titulky
                    </Button>

                    {/* rychlost - obycajny select, ide aj klavesnicou aj citackou */}
                    <label className="player-rate">
                        Rýchlosť
                        <select
                            value={playbackRate}
                            onChange={(e) =>
                                setPlaybackRate(Number(e.target.value))
                            }
                        >
                            {RATES.map((rate) => (
                                <option key={rate} value={rate}>
                                    {String(rate).replace('.', ',')}×
                                </option>
                            ))}
                        </select>
                    </label>

                    <span className="player-time">
                        {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                </div>
            </div>

            {/* права частина (на телефоні під відео) */}
            <div className="player-side">
                {/* suhrn nastaveni + tlacidla na panely */}
                <section className="card" aria-labelledby="settings-title">
                    <h3 id="settings-title">Nastavenia prehrávania</h3>
                    <p>
                        Titulky: {captionsOn ? 'zapnuté' : 'vypnuté'} · posun{' '}
                        {formatOffset(offset)}
                    </p>
                    <p>Vzhľad: {styleSummary}</p>
                    <p>
                        {/* ? : = якщо / інакше */}
                        {video.audioDescription
                            ? `Zvuk: pôvodný ${originalVolume} % · opis ${descriptionVolume} %`
                            : `Zvuk: spoločná stopa · hlasitosť ${originalVolume} %`}
                    </p>
                    <Button
                        ref={captionsButtonRef}
                        aria-expanded={openPanel === 'captions'} // čítačka скаже rozbalené / zbalené
                        aria-controls="caption-timing" // яку панель відкриває
                        onClick={() => togglePanel('captions')}
                    >
                        Nastavenia titulkov
                    </Button>
                    <Button
                        ref={styleButtonRef}
                        aria-expanded={openPanel === 'style'}
                        aria-controls="caption-style"
                        onClick={() => togglePanel('style')}
                    >
                        Vzhľad titulkov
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

                {/* panel titulkov (PP01) */}
                {openPanel === 'captions' && (
                    <CaptionTimingPanel
                        id="caption-timing"
                        offset={offset}
                        onChange={setOffset}
                        onReplay={() => replayLast(5)}
                        onClose={closePanel}
                    />
                )}

                {/* vzhlad titulkov - velkost, farba, pozadie (od mentorov) */}
                {openPanel === 'style' && (
                    <CaptionStylePanel
                        id="caption-style"
                        captionStyle={captionStyle}
                        onChange={setCaptionStyle}
                        onClose={closePanel}
                    />
                )}

                {/* oddelene stopy - dve hlasitosti (PP02-H) */}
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

                {/* spolocna stopa - len celkova hlasitost (PP02-P) */}
                {openPanel === 'audio' && !video.audioDescription && (
                    <MixedAudioPanel
                        id="audio-settings"
                        volume={originalVolume}
                        onChange={setOriginalVolume}
                        // кнопка тільки якщо є друга версія відео
                        onSwitch={
                            video.alternativeId ? switchToAlternative : undefined
                        }
                        onClose={closePanel}
                    />
                )}
            </div>

            {/* prepis - na pc pod videom, na mobile uplne dole */}
            <Transcript
                cues={cues}
                descriptions={video.descriptionText ?? []}
                offset={offset}
                currentTime={currentTime}
                onSeek={seekTo}
            />
        </section>
    )
}

export default VideoPlayer
