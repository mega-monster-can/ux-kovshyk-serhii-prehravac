import VideoList from './components/VideoList.jsx'
import VideoPlayer from './components/VideoPlayer.jsx'
import { videos } from './data/videos.js'
import { usePersistentState } from './hooks/usePersistentState.js'
import './App.css'

function App() {
  const [selectedId, setSelectedId] = usePersistentState(
    'selected-video',
    videos[0].id,
  )
  const video = videos.find((v) => v.id === selectedId) ?? videos[0]

  return (
    <>
      <header className="app-header">
        <h1>Prístupný prehrávač</h1>
      </header>

      <main className="app-main">
        <VideoList
          videos={videos}
          selectedId={video.id}
          onSelect={setSelectedId}
        />

        <h2>{video.title}</h2>
        <p className="app-subtitle">{video.description}</p>

        {/* key: pri zmene videa React vytvorí prehrávač nanovo,
            so stavom a uloženými nastaveniami nového videa */}
        <VideoPlayer key={video.id} video={video} />
      </main>
    </>
  )
}

export default App
