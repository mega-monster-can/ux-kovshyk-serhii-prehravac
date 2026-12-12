// Zoznam videí v prehrávači
// audioDescription: samostatná stopa zvukového opisu, alebo null,
// ak je opis už zmiešaný so zvukom videa (scenár PP02-P)
export const videos = [
    {
        id: 'test',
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
        audioDescription: null,
    },
]
