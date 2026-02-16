function Community() {
  const stats = [
    { value: '50K+', label: 'Jawline Enthusiasts' },
    { value: '100K+', label: 'Side Profiles Certified' },
    { value: '∞', label: 'Structure Maxxers' },
  ]

  return (
    <section className="section community" id="society">
      <div className="section-header">
        <h2>The Jawline Society</h2>
        <p className="section-subtitle">Where structure meets community</p>
      </div>

      <div className="society-stats">
        {stats.map((s, i) => (
          <div key={i} className="society-stat">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="community-cta">
        <p>Join the ascension. Lock in. Hold structure.</p>
        <div className="community-buttons">
          <button className="cta-secondary">Follow Twitter</button>
        </div>
      </div>

      <div className="certified-badges">
        <div className="badge">Certified Side Profile</div>
        <div className="badge">Structure Locked</div>
        <div className="badge">Jawline Maxxed</div>
      </div>
    </section>
  )
}

export default Community
