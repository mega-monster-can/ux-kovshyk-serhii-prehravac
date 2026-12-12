// sekundy na "mm:ss", napr 75.4 -> "01:15"
export function formatTime(seconds) {
    // поки відео не завантажилось там NaN
    if (!Number.isFinite(seconds)) return '00:00'
    const total = Math.floor(seconds) // без дробу
    const min = String(Math.floor(total / 60)).padStart(2, '0') // 5 -> "05"
    const sec = String(total % 60).padStart(2, '0') // % = остача
    return `${min}:${sec}`
}
