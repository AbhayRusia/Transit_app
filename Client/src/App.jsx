import { useState } from 'react';
import './App.css';

const modeIcons = {
  Bus: { icon: '🚌', color: '#7c3aed', bg: '#f3e8ff' },
  Train: { icon: '🚆', color: '#2563eb', bg: '#dbeafe' },
  Metro: { icon: '🚇', color: '#2563eb', bg: '#dbeafe' },
  Auto: { icon: '🛺', color: '#ea580c', bg: '#ffedd5' },
  Cab: { icon: '🚕', color: '#ca8a04', bg: '#fef9c3' },
  Bike: { icon: '🚲', color: '#16a34a', bg: '#dcfce7' },
  Walk: { icon: '🚶', color: '#16a34a', bg: '#dcfce7' }
};

const categoryStyles = {
  'Best Overall': { bg: '#f0fdf9', border: '#0d9f75', text: '#0d9f75', badge: 'Recommended for you' },
  'Cheapest': { bg: '#fffbeb', border: '#eab308', text: '#a16207', badge: `Save` },
  'Fastest': { bg: '#eff6ff', border: '#2563eb', text: '#1d4ed8', badge: `Save time` },
  'Least Walking': { bg: '#faf5ff', border: '#9333ea', text: '#7e22ce', badge: 'Minimal walking' }
};

function App() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('Best Overall');

  const handleSearch = async () => {
    setError('');
    setResults(null);

    if (!origin.trim() || !destination.trim()) {
      setError('Please enter both origin and destination.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('http://localhost:5050/api/routes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ origin, destination })
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
      } else {
        setResults(data);
        setActiveTab('Best Overall');
      }
    } catch (err) {
      setError('Could not reach the server. Is it running on port 5050?');
    }
    setLoading(false);
  };

  const visibleOptions = results
    ? results.options.filter(o => o.label === activeTab)
    : [];

  return (
    <div className="app-container">
      <div className="hero">
  <div className="hero-top">
    <div className="brand">
      <div className="logo-icon">📍</div>
      <div>
        <h1>Trip<span className="brand-accent">Smart</span></h1>
        <p className="tagline">One trip. Every option. Best journey.</p>
      </div>
    </div>
    <div className="bell">🔔</div>
  </div>

  <div className="hero-bottom">
    <div>
      <h2 className="hero-question">Where are you going?</h2>
      <p className="hero-sub">We'll find you the best way!</p>
    </div>
    <div className="hero-icons">
      <span className="vehicle">🚆</span>
      <span className="vehicle">🛺</span>
    </div>
  </div>
</div>

      <div className="search-box">
        <div className="input-group">
          <span className="dot green" />
          <div className="input-text">
            <label>From</label>
            <input
              type="text"
              placeholder="Current location"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
            />
          </div>
        </div>
        <div className="input-group">
          <span className="dot red" />
          <div className="input-text">
            <label>To</label>
            <input
              type="text"
              placeholder="Enter destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>
        </div>
        <button onClick={handleSearch} disabled={loading}>
          {loading ? 'Searching...' : 'Find Best Journey'}
        </button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {results && (
        <div className="results">
          <h2 className="route-heading">
            {results.origin} <span className="arrow">→</span> {results.destination}
          </h2>

          <div className="tabs">
            {results.options.map((option) => (
              <button
                key={option.label}
                className={`tab ${activeTab === option.label ? 'active' : ''}`}
                onClick={() => setActiveTab(option.label)}
              >
                {option.label}
              </button>
            ))}
          </div>

          {visibleOptions.map((option, idx) => {
            const style = categoryStyles[option.label];
            return (
              <div
                className="journey-card"
                key={idx}
                style={{ background: style.bg, borderColor: style.border }}
              >
                <div className="card-top">
                  <span className="journey-label" style={{ color: style.text }}>
                    {option.label}
                  </span>
                  <span className="badge" style={{ background: style.border }}>
                    {style.badge}
                  </span>
                </div>

                <div className="legs">
                  {option.legs.map((leg, i) => {
                    const m = modeIcons[leg.mode] || { icon: '➡️', color: '#374151', bg: '#f3f4f6' };
                    return (
                      <div key={i} className="leg-block">
                        <div className="leg-icon" style={{ background: m.bg }}>
                          <span>{m.icon}</span>
                        </div>
                        <div className="leg-info">
                          <span className="leg-mode">{leg.mode}</span>
                          <span className="leg-meta">{leg.time} · ₹{leg.fare}</span>
                        </div>
                        {i < option.legs.length - 1 && <span className="leg-arrow">→</span>}
                      </div>
                    );
                  })}
                </div>

                <div className="summary">
                  <div className="summary-item">
                    <span className="summary-value">₹{option.totalFare}</span>
                    <span className="summary-label">Total fare</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-value">{option.totalTime}</span>
                    <span className="summary-label">Total time</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-value">{option.transfers}</span>
                    <span className="summary-label">Transfers</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;