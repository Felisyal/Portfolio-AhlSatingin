// Renders the small muted footer line.
import content from '../content.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>{content.footer.left}</p>
        <p>{content.footer.right}</p>
      </div>
    </footer>
  )
}
