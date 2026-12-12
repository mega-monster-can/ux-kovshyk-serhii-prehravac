// ako useState, ale si pamata hodnotu aj po F5 (localStorage)
// pre posun, hlasitosti a vybrane video
import { useEffect, useState } from 'react'

export function usePersistentState(key, initialValue) {
    // ця функція виконається тільки 1 раз на початку
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key)
            // в localStorage тільки текст, тому JSON.parse
            return saved !== null ? JSON.parse(saved) : initialValue
        } catch {
            return initialValue
        }
    })

    // po kazdej zmene ulozime
    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value)) // в текст
        } catch {
            // v sukromnom okne to moze nejst, ale nevadi
        }
    }, [key, value])

    return [value, setValue] // як звичайний useState
}
