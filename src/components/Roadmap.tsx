function Roadmap() {
  const phases = [
    {
      phase: 'Phase 1',
      title: 'The Awakening',
      desc: 'Community formation. First mews. Structure awareness begins.',
      progress: 100,
    },
    {
      phase: 'Phase 2',
      title: 'The Lock',
      desc: 'CEX listings. Jawline goes mainstream. Side profiles everywhere.',
      progress: 65,
    },
    {
      phase: 'Phase 3',
      title: 'The Ascension',
      desc: 'Global dominance. Every mirror reflects gains. Peak structure.',
      progress: 20,
    },
  ]

  return (
    <section className="section roadmap" id="phases">
      <div className="section-header">
        <h2>Glow-Up Phases</h2>
        <p className="section-subtitle">The transformation roadmap</p>
      </div>

      <div className="phases-list">
        {phases.map((p, i) => (
          <div key={i} className="phase-card">
            <div className="phase-header">
              <span className="phase-badge">{p.phase}</span>
              <h3>{p.title}</h3>
            </div>
            <p className="phase-desc">{p.desc}</p>
            <div className="progress-container">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${p.progress}%` }}
                />
              </div>
              <span className="progress-label">{p.progress}% Glow-Up</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Roadmap
