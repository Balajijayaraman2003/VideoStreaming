import { useState } from 'react'
import '@vidstack/react/player/styles/default/theme.css';
import '@vidstack/react/player/styles/default/layouts/audio.css';
import '@vidstack/react/player/styles/default/layouts/video.css';
import { MediaPlayer, MediaProvider, Poster, Track } from "@vidstack/react"
import { DefaultVideoLayout, defaultLayoutIcons } from '@vidstack/react/player/layouts/default';
import "bootstrap/dist/css/bootstrap.min.css"
import { Container, Row, Col } from "react-bootstrap"
function App() {
  const [currentVideo, setCurrentVideo] = useState("http://127.0.0.1:8000/api/api/stream/3/")
  return (
    <>
      <Container fluid>
        <div className=''>
          <MediaPlayer
            src={currentVideo}
            viewType='video'
            streamType='on-demand'
            logLevel='warn'
            crossOrigin
            playsInline
            title='Sprite Fight'
            poster='https://files.vidstack.io/sprite-fight/poster.webp'
          >
            <MediaProvider>
              <Poster className="vds-poster" />
            </MediaProvider>
            <DefaultVideoLayout
              thumbnails='https://files.vidstack.io/sprite-fight/thumbnails.vtt'
              icons={defaultLayoutIcons}
            />
          </MediaPlayer>
        </div>
      </Container>

    </>
  )
}

export default App
