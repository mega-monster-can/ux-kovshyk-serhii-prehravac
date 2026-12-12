// vyber videa, vybrane ma aria-pressed
// citacka povie "stlacene"
import Button from './Button.jsx'
import './VideoList.css'

function VideoList({ videos, selectedId, onSelect }) {
    return (
        // група кнопок з назвою для čítačky
        <div className="video-list" role="group" aria-label="Výber videa">
            {/* на кожне відео одна кнопка */}
            {videos.map((video) => (
                <Button
                    key={video.id} // key треба реакту для списків
                    // вибране - не тільки колір, ще й aria-pressed
                    variant={video.id === selectedId ? 'primary' : 'neutral'}
                    aria-pressed={video.id === selectedId}
                    onClick={() => onSelect(video.id)}
                >
                    {video.title}
                </Button>
            ))}
        </div>
    )
}

export default VideoList
