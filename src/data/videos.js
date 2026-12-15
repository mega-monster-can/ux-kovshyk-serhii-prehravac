// zoznam videi (lokalne data, bez servera)
// audioDescription = samostatna stopa opisu, null = opis je uz vo zvuku videa (PP02-P)
// файли в public/media
// BASE_URL = '/' локально, а на GitHub Pages '/ux-kovshyk-serhii-prehravac/'
const media = `${import.meta.env.BASE_URL}media/`

// vety zvukoveho opisu s casom (v sekundach) - pre prepis videa
// ті самі речення що в sluchadla-opis.m4a, на тих самих місцях
const descriptionText = [
    { start: 7.25, text: 'Ukazuje čiernu krabičku so slúchadlami.' },
    { start: 14, text: 'Otvára krabičku a kladie ju na stôl.' },
    { start: 23, text: 'Drží mobil a ťuká na tlačidlo Bluetooth.' },
    { start: 31.5, text: 'Mobil kladie na stôl.' },
]

export const videos = [
    {
        id: 'sluchadla', // id, по ньому ще й зберігаються налаштування
        title: 'Bezdrôtové slúchadlá',
        description:
            'Ako pripojiť slúchadlá k mobilu. Zvukový opis je samostatná stopa.',
        src: `${media}sluchadla.mp4`,
        captions: `${media}sluchadla.sk.vtt`,
        audioDescription: `${media}sluchadla-opis.m4a`,
        descriptionText,
    },
    {
        id: 'sluchadla-mix',
        title: 'Bezdrôtové slúchadlá – spoločná stopa',
        description:
            'To isté video, ale zvukový opis je už zmiešaný so zvukom videa.',
        src: `${media}sluchadla-mix.mp4`,
        captions: `${media}sluchadla.sk.vtt`,
        audioDescription: null, // opis вже в звуці відео
        descriptionText,
        // verzia so samostatnou stopou - tlacidlo v upozorneni (po 2. teste)
        alternativeId: 'sluchadla',
    },
]
