import Button from './Button.jsx'
import './VideoList.css'

// Výber videa. Vybrané video má aria-pressed="true",
// čítačka povie napr. "prepínacie tlačidlo, stlačené"
function VideoList({ videos, selectedId, onSelect }) {
    return (
        <div className="video-list" role="group" aria-label="Výber videa">
            {videos.map((video) => (
                <Button
                    key={video.id}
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
