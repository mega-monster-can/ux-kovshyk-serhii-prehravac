// samostatna stopa opisu, ide spolu s videom
// ma svoju hlasitost (W3C MAUR DV-6)
import { useEffect, useRef } from 'react'

// rate = rychlost prehravania, opis musi ist rovnako rychlo ako video
export function useAudioDescription(videoRef, src, volume, rate = 1) {
    const audioRef = useRef(null)

    useEffect(() => {
        if (!src) return // нема окремого opisu - виходим

        const video = videoRef.current
        const audio = new Audio(src) // невидимий плеєр тільки для opisu
        audio.preload = 'auto'
        audioRef.current = audio

        // відео головне, opis за ним
        // opis na ten isty cas ako video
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
        // ak sa rozidu o viac ako 0,3 s, zosuladime
        function handleTimeUpdate() {
            if (
                !video.paused &&
                Math.abs(audio.currentTime - video.currentTime) > 0.3
            ) {
                sync()
            }
        }

        video.addEventListener('play', handlePlay)
        video.addEventListener('pause', handlePause)
        video.addEventListener('seeked', sync) // перемотка
        video.addEventListener('timeupdate', handleTimeUpdate)

        // прибирання: старий opis вимикаєм
        return () => {
            audio.pause()
            audioRef.current = null
            video.removeEventListener('play', handlePlay)
            video.removeEventListener('pause', handlePause)
            video.removeEventListener('seeked', sync)
            video.removeEventListener('timeupdate', handleTimeUpdate)
        }
    }, [videoRef, src])

    // hlasitost opisu (0-100 -> 0-1)
    // на айфоні (safari) volume не працює, там завжди 100%
    useEffect(() => {
        if (audioRef.current) audioRef.current.volume = volume / 100
    }, [volume, src])

    // rychlost opisu = rychlost videa, inak by opis utekal
    useEffect(() => {
        if (audioRef.current) audioRef.current.playbackRate = rate
    }, [rate, src])
}
