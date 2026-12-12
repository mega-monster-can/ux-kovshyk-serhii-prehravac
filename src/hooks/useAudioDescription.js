import { useEffect, useRef } from 'react'

// Samostatná stopa zvukového opisu, ktorá ide synchrónne s videom.
// Má vlastnú hlasitosť, nezávislú od pôvodného zvuku videa.
export function useAudioDescription(videoRef, src, volume) {
    const audioRef = useRef(null)

    useEffect(() => {
        if (!src) return

        const video = videoRef.current
        const audio = new Audio(src)
        audio.preload = 'auto'
        audioRef.current = audio

        // Opis vždy nastavíme na rovnaký čas ako video
        function sync() {
            audio.currentTime = video.currentTime
        }
        function handlePlay() {
            sync()
            audio.play()
        }
        function handlePause() {
            audio.pause()
        }
        // Ak sa opis a video rozídu o viac ako 0,3 s, znova ich zosúladíme
        function handleTimeUpdate() {
            if (!video.paused && Math.abs(audio.currentTime - video.currentTime) > 0.3) {
                sync()
            }
        }

        video.addEventListener('play', handlePlay)
        video.addEventListener('pause', handlePause)
        video.addEventListener('seeked', sync)
        video.addEventListener('timeupdate', handleTimeUpdate)

        return () => {
            audio.pause()
            audioRef.current = null
            video.removeEventListener('play', handlePlay)
            video.removeEventListener('pause', handlePause)
            video.removeEventListener('seeked', sync)
            video.removeEventListener('timeupdate', handleTimeUpdate)
        }
    }, [videoRef, src])

    // Hlasitosť opisu: 0 – 100 % -> 0 – 1
    useEffect(() => {
        if (audioRef.current) audioRef.current.volume = volume / 100
    }, [volume, src])
}
