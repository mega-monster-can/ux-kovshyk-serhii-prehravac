// formatovanie posunu po slovensky (ciarka, znamienko)

// Intl.NumberFormat сам пише числа по-словацьки
const numberFormat = new Intl.NumberFormat('sk-SK', {
    maximumFractionDigits: 1, // 1 цифра після коми
    signDisplay: 'exceptZero', // + / - крім нуля
})

// -0.5 -> "−0,5 s", 0 -> "0 s", 1 -> "+1 s"
export function formatOffset(seconds) {
    // дефіс міняю на нормальний мінус як в прототипі
    return `${numberFormat.format(seconds).replace('-', '−')} s`
}

// bez znamienka: 0.5 -> "0,5 s"
export function formatSeconds(seconds) {
    return formatOffset(Math.abs(seconds)).replace('+', '')
}

// text pre pouzivatela
export function describeOffset(seconds) {
    if (seconds === 0) return 'Pôvodné časovanie titulkov.'
    const amount = formatSeconds(seconds)
    return seconds < 0
        ? `Titulky sa zobrazujú o ${amount} skôr.`
        : `Titulky sa zobrazujú o ${amount} neskôr.`
}
