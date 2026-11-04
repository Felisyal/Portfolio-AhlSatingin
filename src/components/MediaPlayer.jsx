// Renders a project's demo: a YouTube embed, a local video with poster, or a clean placeholder.
//  - youtube ID set      → poster + play button; click loads a youtube-nocookie iframe
//  - local video loads   → poster (or first frame) + play button; click plays inline
//  - nothing available   → initials + "Demo coming soon" (never a broken icon)
import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { asset } from '../content.js'
import './MediaPlayer.css'

// Only one demo plays at a time: starting a video pauses the others on the page.
function pauseOtherVideos(event) {
  document.querySelectorAll('video').forEach((other) => {
    if (other !== event.target) other.pause()
  })
}

export default function MediaPlayer({ title, initials, video, poster, youtube }) {
  const videoRef = useRef(null)
  const [posterFailed, setPosterFailed] = useState(!poster)
  const [videoFailed, setVideoFailed] = useState(!video)
  const [playing, setPlaying] = useState(false)

  const hasYoutube = Boolean(youtube)
  const canPlay = hasYoutube || !videoFailed
  const showPlaceholder = posterFailed && !canPlay

  const handlePlay = () => {
    setPlaying(true)
    if (!hasYoutube && videoRef.current) {
      videoRef.current.play().catch(() => {
        // If playback is blocked, the visible controls let the visitor start it.
      })
    }
  }

  // Playing a YouTube video: swap in the iframe.
  if (hasYoutube && playing) {
    return (
      <div className="media">
        <iframe
          className="media-fill"
          src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0`}
          title={`${title} demo video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  if (showPlaceholder) {
    return (
      <div className="media media-placeholder">
        <span className="media-initials" aria-hidden="true">{initials}</span>
        <span className="media-soon">Demo coming soon</span>
      </div>
    )
  }

  return (
    <div className="media">
      {/* Local video (kept mounted so we can detect if the file exists) */}
      {!hasYoutube && !videoFailed && (
        <video
          ref={videoRef}
          className="media-fill"
          src={asset(video)}
          preload="metadata"
          playsInline
          controls={playing}
          onError={() => setVideoFailed(true)}
          onPlay={pauseOtherVideos}
          aria-label={`${title} demo video`}
        />
      )}

      {/* Poster on top until the visitor presses play */}
      {!playing && !posterFailed && (
        <img
          className="media-fill media-poster"
          src={asset(poster)}
          alt={`${title} preview`}
          loading="lazy"
          decoding="async"
          onError={() => setPosterFailed(true)}
        />
      )}

      {/* No poster and no YouTube: neutral backdrop behind the play button */}
      {!playing && posterFailed && hasYoutube && <div className="media-fill media-backdrop" />}

      {!playing && canPlay && (
        <button type="button" className="media-play" onClick={handlePlay} aria-label={`Play ${title} demo video`}>
          <span className="media-play-icon">
            <Play size={22} fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  )
}
