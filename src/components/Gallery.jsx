// Renders a grid of screenshot thumbnails; clicking one opens it full screen in the Lightbox.
import { useState } from 'react'
import { asset } from '../content.js'
import Lightbox from './Lightbox.jsx'
import './Gallery.css'

export default function Gallery({ images, title, className = '' }) {
  const [openIndex, setOpenIndex] = useState(null)

  if (!images || images.length === 0) return null

  return (
    <>
      <ul className={'gallery ' + className}>
        {images.map((image, index) => (
          <li key={image.src}>
            <button
              type="button"
              className="gallery-thumb"
              onClick={(event) => {
                event.stopPropagation()
                setOpenIndex(index)
              }}
              aria-label={`Open screenshot ${index + 1} of ${images.length}: ${image.caption}`}
            >
              <img src={asset(image.thumb || image.src)} alt="" loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>

      {openIndex !== null && (
        <Lightbox
          images={images}
          title={title}
          startIndex={openIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  )
}
