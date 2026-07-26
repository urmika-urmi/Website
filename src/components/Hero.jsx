import React from 'react';
import { Search, MapPin, Sparkles, ShieldCheck, Sun, Clock, Compass } from 'lucide-react';

export default function Hero({ 
  searchQuery, 
  setSearchQuery, 
  activeCategory, 
  setActiveCategory, 
  onOpenConsultancy,
  totalResults 
}) {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-badge">
          <Sparkles size={14} />
          <span>Official Travel Consultancy Services (TCS) • Telangana Special</span>
        </div>

        <h1 className="hero-title">
          Explore Telangana’s Royal <span className="text-gradient-gold">Heritage</span> & Misty <span className="text-gradient-emerald">Highlands</span>
        </h1>

        <p className="hero-description">
          Curated travel consultancy by TCS. Discover ancient Kakatiya monuments, floating brick temples, roaring mountain waterfalls, and hill station mist with real-time weather & golden visiting hours.
        </p>

        {/* Quick Category Filter Bar */}
        <div className="category-tabs-container">
          <button 
            className={`cat-tab ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            <Compass size={16} />
            <span>All Telangana Gems</span>
          </button>
          <button 
            className={`cat-tab traditional ${activeCategory === 'traditional' ? 'active' : ''}`}
            onClick={() => setActiveCategory('traditional')}
          >
            <span>🏰 Traditional & Heritage</span>
          </button>
          <button 
            className={`cat-tab mountains ${activeCategory === 'mountains' ? 'active' : ''}`}
            onClick={() => setActiveCategory('mountains')}
          >
            <span>⛰️ Mountains & Nature</span>
          </button>
          <button 
            className={`cat-tab famous ${activeCategory === 'famous-times' ? 'active' : ''}`}
            onClick={() => setActiveCategory('famous-times')}
          >
            <Clock size={16} />
            <span>⏰ Famous Times Breakdown</span>
          </button>
        </div>

        {/* Search Box */}
        <div className="hero-search-wrapper">
          <div className="search-input-group">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search places by name (e.g. Charminar, Ananthagiri, Ramappa, Bogatha), district, or best time..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="hero-search-input"
            />
            {searchQuery && (
              <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
                ✕
              </button>
            )}
          </div>
          <button className="search-cta-btn" onClick={onOpenConsultancy}>
            <span>Custom Trip Plan</span>
          </button>
        </div>

        {/* Result Counter & Live Metrics */}
        <div className="hero-metrics-bar">
          <div className="metric-pill">
            <span className="metric-num">{totalResults}</span>
            <span className="metric-text">Featured Places</span>
          </div>
          <div className="metric-divider"></div>
          <div className="metric-pill">
            <ShieldCheck size={16} className="text-emerald" />
            <span className="metric-text">TCS Verified Ratings</span>
          </div>
          <div className="metric-divider"></div>
          <div className="metric-pill">
            <Sun size={16} className="text-gold" />
            <span className="metric-text">Live Weather Tracker</span>
          </div>
        </div>
      </div>
    </section>
  );
}
