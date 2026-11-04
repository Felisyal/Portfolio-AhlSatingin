// Renders one gallery image full screen, with previous/next buttons, arrow keys, and Esc to close.
import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { asset } from '../content.js'
import './Lightbox.css'

export default function Lightbox({ images, title, startIndex, onClose }) {
  const dialogRef = useRef(null)
  const [index, setIndex] = useState(startIndex)
  const image = images[index]
  const hasMany = images.length > 1

  const showPrevious = () => setIndex((i) => (i - 1 + images.length) % images.length)
  const showNext = () => setIndex((i) => (i + 1) % images.length)

  // Open as a modal dialog (gives focus trapping and Esc-to-close for free).
  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const handleKeyDown = (event) => {
    if (!hasMany) return
    if (event.key === 'ArrowLeft') showPrevious()
    if (event.key === 'ArrowRight') showNext()
  }

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={`${title} screenshots`}
      onClose={(event) => event.target === event.currentTarget && onClose()}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        event.stopPropagation()
        // Clicking the dark area around the image closes the lightbox.
        if (event.target === event.currentTarget) dialogRef.current.close()
      }}
    >
      <div className="lightbox-inner" onClick={(event) => event.target === event.currentTarget && dialogRef.current.close()}>
        <button type="button" className="lightbox-btn lightbox-close" onClick={() => dialogRef.current.close()} aria-label="Close">
          <X size={20} aria-hidden="true" />
        </button>

        <figure className="lightbox-figure">
          <img key={image.src} src={asset(image.src)} alt={image.caption} />
          <figcaption>
            {hasMany && <span className="lightbox-count">{index + 1} / {images.length}</span>}
            {image.caption}
          </figcaption>
        </figure>

        {hasMany && (
          <>
            <button type="button" className="lightbox-btn lightbox-prev" onClick={showPrevious} aria-label="Previous screenshot">
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button type="button" className="lightbox-btn lightbox-next" onClick={showNext} aria-label="Next screenshot">
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </dialog>
  )
}
