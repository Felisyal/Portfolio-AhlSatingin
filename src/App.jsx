// Renders the whole one-page site, section by section.
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Stack from './components/Stack.jsx'
import Projects from './components/Projects.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Stack />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
