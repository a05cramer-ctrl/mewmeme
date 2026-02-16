import Hero from './components/Hero'
import HowToMew from './components/HowToMew'
import Roadmap from './components/Roadmap'
import Community from './components/Community'
import ImageGallery from './components/ImageGallery'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="logo-symbol">$MEW</span>
          <span className="logo-text">MewCoin</span>
        </div>
        <nav className="nav">
          <a href="#how-to-mew">How to Mew</a>
          <a href="#phases">Phases</a>
          <a href="#society">Society</a>
        </nav>
      </header>

      <main>
        <Hero />
        <HowToMew />
        <Roadmap />
        <Community />
        <ImageGallery />
      </main>

      <footer className="footer">
        <p>MewCoin — No medical claims. Pure meme energy. Lock your jaw.</p>
      </footer>
    </div>
  )
}

export default App
