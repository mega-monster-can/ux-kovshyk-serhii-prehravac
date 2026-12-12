// hlavny komponent - nadpis, vyber videa a prehravac
import './App.css'
import VideoList from './components/VideoList.jsx'
import VideoPlayer from './components/VideoPlayer.jsx'
import { videos } from './data/videos.js'
import { usePersistentState } from './hooks/usePersistentState.js'

function App() {
  // яке відео вибране (запамятовує навіть після F5)
  const [selectedId, setSelectedId] = usePersistentState(
    'selected-video',
    videos[0].id,
  )
  // шукаєм відео по id, якщо нема то просто перше
  const video = videos.find((v) => v.id === selectedId) ?? videos[0]

  return (
    <>
      {/* header і main щоб čítačka могла між ними стрибати */}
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

        {/* key - коли міняєш відео, react робить плеєр заново,
                    інакше лишаються налаштування від старого відео */}
        <VideoPlayer key={video.id} video={video} />
      </main>
    </>
  )
}

export default App
