// zoznam videi (lokalne data, bez servera)
// audioDescription = samostatna stopa opisu, null = opis je uz vo zvuku videa (PP02-P)
// файли в public/media
// BASE_URL = '/' локально, а на GitHub Pages '/ux-kovshyk-serhii-prehravac/'
const media = `${import.meta.env.BASE_URL}media/`

export const videos = [
    {
        id: 'sluchadla', // id, по ньому ще й зберігаються налаштування
        title: 'Bezdrôtové slúchadlá',
        description:
            'Ako pripojiť slúchadlá k mobilu. Zvukový opis je samostatná stopa.',
        src: `${media}sluchadla.mp4`,
        captions: `${media}sluchadla.sk.vtt`,
        audioDescription: `${media}sluchadla-opis.m4a`,
    },
    {
        id: 'sluchadla-mix',
        title: 'Bezdrôtové slúchadlá – spoločná stopa',
        description:
            'To isté video, ale zvukový opis je už zmiešaný so zvukom videa.',
        src: `${media}sluchadla-mix.mp4`,
        captions: `${media}sluchadla.sk.vtt`,
        audioDescription: null, // opis вже в звуці відео
    },
]
