// vyber videa, vybrane ma aria-pressed
// citacka povie "stlacene"
import Button from './Button.jsx'
import './VideoList.css'

function VideoList({ videos, selectedId, onSelect }) {
    return (
        // група кнопок з назвою для čítačky
        // fieldset = група кнопок, legend = назва групи для čítačky
        // (linter radil fieldset namiesto role="group")
        <fieldset className="video-list">
            <legend className="visually-hidden">Výber videa</legend>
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
        </fieldset>
    )
}

export default VideoList
