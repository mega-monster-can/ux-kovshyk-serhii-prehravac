// moznosti vzhladu titulkov - velkost, farba, pozadie
// odporucanie od mentorov, plati pre vsetky videa naraz
// готові варіанти мають контраст мін 5,9:1 навіть на білому кадрі
// "Vlastná" = будь-який колір, але панель покаже контраст і попередить якщо мало

// velkost pisma, value = kolkokrat vacsie
export const CAPTION_SIZES = [
    { value: 1, label: '100 %' },
    { value: 1.25, label: '125 %' },
    { value: 1.5, label: '150 %' },
    { value: 2, label: '200 %' },
]

// farba textu, hex treba na vypocet kontrastu
export const CAPTION_COLORS = [
    { value: 'white', label: 'Biela', hex: '#ffffff' },
    { value: 'yellow', label: 'Žltá', hex: '#ffff00' },
    { value: 'cyan', label: 'Svetlomodrá', hex: '#00ffff' },
    { value: 'custom', label: 'Vlastná' }, // колір з customColor
]

// pozadie pod textom, alpha = ako velmi je nepriehladne
// hex + alpha zodpovedaju SDS tokenom black-800 a black-500
// варіанту "без фону" нема - на світлому кадрі текст не прочитаєш
export const CAPTION_BACKGROUNDS = [
    { value: 'dark', label: 'Tmavé', hex: '#0c0c0d', alpha: 0.9 },
    { value: 'transparent', label: 'Polopriehľadné', hex: '#0c0c0d', alpha: 0.7 },
    { value: 'custom', label: 'Vlastné' }, // колір з customBackground, непрозорий
]

// predvolene = tak ako to bolo doteraz
export const DEFAULT_CAPTION_STYLE = {
    size: 1,
    color: 'white',
    background: 'dark',
    customColor: '#ffffff', // що буде в палітрі коли вибереш "Vlastná"
    customBackground: '#000000',
}

// najde nazov moznosti podla hodnoty (pre suhrn v karte)
// напр labelOf(CAPTION_COLORS, 'yellow') -> 'Žltá'
export function labelOf(options, value) {
    const option = options.find((o) => o.value === value)
    return option ? option.label : '' // якщо нема - пусто, щоб не впало
}

// z nastaveni spravi skutocne farby: { text, background, alpha }
// для custom беру колір з палітри, інакше з готового варіанту
export function resolveCaptionColors(style) {
    // ?? [0] - якщо в localStorage щось дивне, беру перший варіант
    const color =
        CAPTION_COLORS.find((c) => c.value === style.color) ?? CAPTION_COLORS[0]
    const bg =
        CAPTION_BACKGROUNDS.find((b) => b.value === style.background) ??
        CAPTION_BACKGROUNDS[0]

    return {
        text: style.color === 'custom' ? style.customColor : color.hex,
        background:
            style.background === 'custom' ? style.customBackground : bg.hex,
        alpha: style.background === 'custom' ? 1 : bg.alpha,
    }
}
