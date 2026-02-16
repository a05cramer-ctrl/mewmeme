function Tokenomics() {
  const structure = [
    {
      label: 'Total Supply',
      value: '1B $MEW',
      desc: 'Peak bone structure',
    },
    {
      label: 'Liquidity',
      value: 'Locked',
      desc: 'Jawline secured',
    },
    {
      label: 'Tax',
      value: '0%',
      desc: 'No gains tax',
    },
    {
      label: 'Contract',
      value: 'Renounced',
      desc: 'Forever chiseled',
    },
  ]

  return (
    <section className="section tokenomics" id="structure">
      <div className="section-header">
        <h2>Facial Structure</h2>
        <p className="section-subtitle">Tokenomics, but make it aesthetic</p>
      </div>

      <div className="structure-grid">
        {structure.map((item, i) => (
          <div key={i} className="structure-card">
            <div className="structure-value">{item.value}</div>
            <div className="structure-label">{item.label}</div>
            <div className="structure-desc">{item.desc}</div>
          </div>
        ))}
      </div>

      <div className="structure-visual">
        <div className="face-outline-simple">
          <svg viewBox="0 0 200 240" className="structure-face">
            <path
              d="M100 30 Q130 20 160 40 L170 80 Q175 120 165 160 L150 200 Q130 230 100 235 Q70 230 50 200 L35 160 Q25 120 30 80 L40 40 Q70 20 100 30 Z"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="2"
              opacity="0.6"
            />
            <path
              d="M100 50 L100 180"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="1"
              opacity="0.3"
            />
            <circle cx="100" cy="90" r="15" fill="none" stroke="#00d4ff" strokeWidth="1" opacity="0.5" />
          </svg>
        </div>
      </div>
    </section>
  )
}

export default Tokenomics
