// Slovenský formát čísla: desatinná čiarka, znamienko pri kladných aj záporných
const numberFormat = new Intl.NumberFormat('sk-SK', {
    maximumFractionDigits: 1,
    signDisplay: 'exceptZero',
})

// -0.5 -> "−0,5 s", 0 -> "0 s", 1 -> "+1 s"
export function formatOffset(seconds) {
    return `${numberFormat.format(seconds).replace('-', '−')} s`
}

// Dĺžka bez znamienka: 0.5 -> "0,5 s"
export function formatSeconds(seconds) {
    return formatOffset(Math.abs(seconds)).replace('+', '')
}

// Slovný opis posunu pre používateľa
export function describeOffset(seconds) {
    if (seconds === 0) return 'Pôvodné časovanie titulkov.'
    const amount = formatSeconds(seconds)
    return seconds < 0
        ? `Titulky sa zobrazujú o ${amount} skôr.`
        : `Titulky sa zobrazujú o ${amount} neskôr.`
}
