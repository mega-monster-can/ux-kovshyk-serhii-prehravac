// kontrast dvoch farieb podla WCAG (vzorec z WCAG 2.x)
// vysledok 1 az 21, pre text treba aspon 4,5

// '#ff8800' -> [255, 136, 0]
function hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16) // з 16-кової в число
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255] // червоний, зелений, синій
}

// relativna svetlost farby (0 = cierna, 1 = biela), vzorec z WCAG
function luminance([r, g, b]) {
    const [R, G, B] = [r, g, b].map((c) => {
        const s = c / 255
        // око бачить яскравість не лінійно, тому така формула
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * R + 0.7152 * G + 0.0722 * B // зелений око бачить найсильніше
}

function ratio(a, b) {
    const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
    return (light + 0.05) / (dark + 0.05)
}

// polopriehladne pozadie zmiesa farbu s obrazom pod nim
// alpha 1 = vobec nepriehladne
function blend(color, alpha, under) {
    return color.map((c, i) => alpha * c + (1 - alpha) * under[i])
}

// najhorsi pripad: pod titulkom moze byt biely aj cierny obraz
// тому рахую обидва і беру менший контраст
export function captionContrast(textHex, backgroundHex, backgroundAlpha) {
    const text = hexToRgb(textHex)
    const bg = hexToRgb(backgroundHex)
    const overWhite = blend(bg, backgroundAlpha, [255, 255, 255])
    const overBlack = blend(bg, backgroundAlpha, [0, 0, 0])
    return Math.min(ratio(text, overWhite), ratio(text, overBlack))
}

export const MIN_CONTRAST = 4.5 // WCAG 1.4.3, bezny text
