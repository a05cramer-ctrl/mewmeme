import { useState } from 'react'
import mascotImage from '../hf_20260216_103548_7eba767d-037b-4904-8c0c-e02f13996a45.png'

const CONTRACT_ADDRESS = 'E56ZEyTjtCTkERTU9NYzxHRPxtF3csa7pou6XZx7pump'

const MEME_POPUPS = [
  '+5 Jawline',
  'Certified Side Profile',
  'Locked In',
  'Structure Maxxed',
  'Chad Energy',
  'Ascension Achieved',
]

function Hero() {
  const [visiblePopups, setVisiblePopups] = useState<{ id: number; idx: number; x: number; y: number }[]>([])

  const copyCA = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS)
      const idx = Math.floor(Math.random() * MEME_POPUPS.length)
      const id = Date.now()
      const x = 35 + Math.random() * 30
      const y = 40 + Math.random() * 25
      setVisiblePopups((prev) => [...prev, { id, idx, x, y }])
      setTimeout(() => {
        setVisiblePopups((prev) => prev.filter((p) => p.id !== id))
      }, 2500)
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = CONTRACT_ADDRESS
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
    }
  }

  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="face-silhouette face-left" />
        <div className="face-silhouette face-right" />
        <div className="chin-glow" />
      </div>

      {visiblePopups.map((p) => (
        <div
          key={p.id}
          className="meme-popup"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          {MEME_POPUPS[p.idx]}
        </div>
      ))}

      <div className="hero-content">
        <div className="hero-mascot">
          <img
            src={mascotImage}
            alt="MewCoin mascot — certified jawline"
            className="mascot-image"
          />
        </div>

        <h1 className="hero-headline">
          LOCK YOUR JAW.
          <br />
          <span className="highlight">UNLOCK YOUR BAG.</span>
        </h1>
        <p className="hero-subheadline">
          MewCoin — built for structure, discipline, and upward momentum.
        </p>

        <div className="hero-ctas">
          <button className="cta-primary" onClick={copyCA}>
            COPY CA
          </button>
          <a
            href="https://x.com/mewc_dev"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-secondary"
          >
            ASCEND ON X
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
