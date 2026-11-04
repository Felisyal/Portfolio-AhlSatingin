// Renders an image, or a soft gray placeholder with initials if the file is missing.
import { useState } from 'react'
import './SmartImage.css'

export default function SmartImage({ src, alt, initials, className = '', ...rest }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className={'smart-placeholder ' + className} role="img" aria-label={alt}>
        <span className="smart-placeholder-initials" aria-hidden="true">{initials}</span>
      </div>
    )
  }

  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} {...rest} />
}
