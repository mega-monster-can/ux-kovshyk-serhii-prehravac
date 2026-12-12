import './App.css'
import VideoPlayer from './components/VideoPlayer.jsx'
import { videos } from './data/videos.js'

function App() {
  const video = videos[0]

  return (
    <>
      <header className="app-header">
        <h1>Prístupný prehrávač</h1>
      </header>

      <main className="app-main">
        <h2>{video.title}</h2>
        <p className="app-subtitle">{video.description}</p>
        <VideoPlayer video={video} />
      </main>
    </>
  )
}

export default App
