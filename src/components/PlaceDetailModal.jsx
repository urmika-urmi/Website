import React from 'react';
import { X, Clock, Calendar, MapPin, DollarSign, Star, Sparkles, ShieldCheck, Sun, CheckCircle, Navigation } from 'lucide-react';

export default function PlaceDetailModal({ place, onClose, onOpenConsultancy }) {
  if (!place) return null;

  const isTraditional = place.category === 'traditional';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        {/* Modal Banner Image */}
        <div className="modal-hero-image-wrapper">
          <img src={place.image} alt={place.name} className="modal-hero-img" />
          <div className="modal-hero-overlay"></div>
          
          <div className="modal-hero-content">
            <span className={`category-badge ${isTraditional ? 'bg-gold' : 'bg-emerald'}`}>
              {isTraditional ? '🏰 Traditional & Heritage' : '⛰️ Mountains & Nature'}
            </span>
            <h2 className="modal-title">{place.name}</h2>
            <p className="modal-tagline">{place.tagline}</p>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="modal-body">
          {/* Quick Metrics Bar */}
          <div className="modal-quick-bar">
            <div className="quick-item">
              <MapPin size={16} className="text-gold" />
              <div>
                <span className="quick-label">Location</span>
                <span className="quick-val">{place.location}</span>
              </div>
            </div>

            <div className="quick-item">
              <Navigation size={16} className="text-emerald" />
              <div>
                <span className="quick-label">Distance</span>
                <span className="quick-val">{place.distanceFromHyderabad}</span>
              </div>
            </div>

            <div className="quick-item">
              <Star size={16} className="text-gold" />
              <div>
                <span className="quick-label">TCS Rating</span>
                <span className="quick-val">{place.rating} / 5.0</span>
              </div>
            </div>

            <div className="quick-item">
              <Sun size={16} className="text-cyan" />
              <div>
                <span className="quick-label">Weather Suitability</span>
                <span className="quick-val">{place.weatherPreset.suitability}</span>
              </div>
            </div>
          </div>

          {/* Famous Hours Highlight Box */}
          <div className="famous-time-detailed-box">
            <div className="famous-box-header">
              <Clock size={20} className="text-gold" />
              <h3>When & Why This Place Is Famous</h3>
            </div>
            
            <div className="famous-grid">
              <div className="famous-card time-card">
                <span className="famous-card-title">⏰ Golden Hours of the Day</span>
                <span className="famous-card-value">{place.famousTimeOfDay}</span>
                <p className="famous-card-desc">
                  Atmospheric lighting, serene temperature, and optimal crowd levels occur during these specific hours.
                </p>
              </div>

              <div className="famous-card season-card">
                <span className="famous-card-title">🗓️ Best Months & Season</span>
                <span className="famous-card-value">{place.famousSeason}</span>
                <p className="famous-card-desc">
                  Ideal climate condition, water flow peak, or festival atmosphere.
                </p>
              </div>
            </div>
          </div>

          {/* Key Details Grid */}
          <div className="modal-details-grid">
            {/* Left Column: Description & Highlights */}
            <div className="modal-left-col">
              <h3 className="section-heading">Overview & History</h3>
              <p className="modal-description-text">{place.description}</p>

              <h3 className="section-heading mt-4">Top Key Attractions & Highlights</h3>
              <div className="modal-highlights-list">
                {place.highlights.map((h, i) => (
                  <div key={i} className="modal-highlight-item">
                    <CheckCircle size={16} className="text-emerald" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Timings, Fees & TCS Advice */}
            <div className="modal-right-col">
              <div className="modal-info-card">
                <h4 className="info-card-title">Visiting Logistics</h4>
                
                <div className="info-row">
                  <Clock size={16} className="text-gold" />
                  <div>
                    <span className="info-label">Operating Hours</span>
                    <span className="info-val">{place.timings}</span>
                  </div>
                </div>

                <div className="info-row">
                  <DollarSign size={16} className="text-gold" />
                  <div>
                    <span className="info-label">Entry Fee & Tickets</span>
                    <span className="info-val">{place.entryFee}</span>
                  </div>
                </div>
              </div>

              {/* TCS Consultant Special Advice */}
              <div className="tcs-advice-card">
                <div className="tcs-advice-header">
                  <Sparkles size={18} className="text-gold" />
                  <span>TCS Expert Consultant Tip</span>
                </div>
                <p className="tcs-advice-text">{place.tcsSpecialTip}</p>
              </div>
            </div>
          </div>

          {/* Modal Footer CTA */}
          <div className="modal-footer">
            <div className="footer-price-hint">
              <span>Ready to visit {place.name}?</span>
              <span className="hint-sub">Let TCS arrange custom transport, guide & itinerary</span>
            </div>
            
            <button 
              className="btn-modal-cta"
              onClick={() => {
                onClose();
                onOpenConsultancy(place);
              }}
            >
              <Sparkles size={18} />
              <span>Book TCS Consultancy for {place.name}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
