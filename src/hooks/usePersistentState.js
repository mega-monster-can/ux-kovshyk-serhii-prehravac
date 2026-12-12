import { useEffect, useState } from 'react'

// Ako useState, ale hodnotu si pamätá aj po obnovení stránky (localStorage)
export function usePersistentState(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key)
            return saved !== null ? JSON.parse(saved) : initialValue
        } catch {
            return initialValue
        }
    })

    // Po každej zmene hodnotu uložíme
    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value))
        } catch {
            // Ukladanie nemusí byť dostupné (napr. súkromné okno), prehrávač funguje aj bez neho
        }
    }, [key, value])

    return [value, setValue]
}
