// Prevedie sekundy na text "mm:ss", napr. 75.4 -> "01:15"
export function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return '00:00'
    const total = Math.floor(seconds)
    const min = String(Math.floor(total / 60)).padStart(2, '0')
    const sec = String(total % 60).padStart(2, '0')
    return `${min}:${sec}`
}
