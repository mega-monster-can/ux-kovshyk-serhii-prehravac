// zoznam videi (lokalne data, bez servera)
// audioDescription = samostatna stopa opisu, null = opis je uz vo zvuku videa (PP02-P)
// файли в public/media
export const videos = [
    {
        id: 'test', // id, по ньому ще й зберігаються налаштування
        title: 'Technológie okolo nás',
        description: 'Zvukový opis je samostatná stopa.',
        src: '/media/test-video.mp4',
        captions: '/media/test-video.sk.vtt',
        audioDescription: '/media/test-opis.m4a',
    },
    {
        id: 'test-mix',
        title: 'Technológie okolo nás – spoločná stopa',
        description: 'Zvukový opis je už zmiešaný so zvukom videa.',
        src: '/media/test-video-mix.mp4',
        captions: '/media/test-video.sk.vtt',
        audioDescription: null, // opis вже в звуці відео
    },
]
