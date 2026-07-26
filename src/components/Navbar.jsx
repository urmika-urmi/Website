import React from 'react';
import { Compass, Sun, Calendar, Phone, MapPin, Sparkles } from 'lucide-react';

export default function Navbar({ onOpenConsultancy, activeTab, setActiveTab, liveTemp }) {
  return (
    <header className="navbar-container">
      <div className="navbar-inner">
        {/* Brand Logo */}
        <div className="brand-logo" onClick={() => setActiveTab('all')}>
          <div className="logo-icon-wrapper">
            <Compass className="brand-icon" size={28} />
          </div>
          <div className="logo-text">
            <div className="brand-title">
              TCS <span className="brand-accent">Travels</span>
            </div>
            <div className="brand-subtitle">Travel Consultancy Services • Telangana</div>
          </div>
        </div>

        {/* Live Weather Ticker */}
        <div className="weather-ticker">
          <div className="weather-ticker-badge">
            <Sun size={16} className="sun-pulse" />
            <span>Telangana Live: <strong>{liveTemp || '28°C'} Sunny</strong></span>
          </div>
          <div className="weather-location-pill">
            <MapPin size={12} /> Hyderabad & Districts
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="nav-menu">
          <button 
            className={`nav-link ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Destinations
          </button>
          <button 
            className={`nav-link ${activeTab === 'traditional' ? 'active' : ''}`}
            onClick={() => setActiveTab('traditional')}
          >
            🏰 Traditional & Heritage
          </button>
          <button 
            className={`nav-link ${activeTab === 'mountains' ? 'active' : ''}`}
            onClick={() => setActiveTab('mountains')}
          >
            ⛰️ Mountains & Nature
          </button>
          <button 
            className={`nav-link ${activeTab === 'famous-times' ? 'active' : ''}`}
            onClick={() => setActiveTab('famous-times')}
          >
            ⏰ Famous Times Guide
          </button>
        </nav>

        {/* Action Button */}
        <div className="nav-actions">
          <button className="btn-consultancy" onClick={onOpenConsultancy}>
            <Sparkles size={16} />
            <span>Book TCS Consultancy</span>
          </button>
        </div>
      </div>
    </header>
  );
}
