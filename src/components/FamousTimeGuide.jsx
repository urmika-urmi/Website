import React, { useState } from 'react';
import { FAMOUS_TIME_SLOTS, PLACES_DATA } from '../data/placesData';
import { Clock, Sun, Sunset, Moon, Sparkles, ArrowRight } from 'lucide-react';

export default function FamousTimeGuide({ onSelectPlace, onOpenConsultancy }) {
  const [selectedSlot, setSelectedSlot] = useState('morning');

  const currentSlot = FAMOUS_TIME_SLOTS.find(s => s.id === selectedSlot) || FAMOUS_TIME_SLOTS[0];
  const recommendedPlaces = PLACES_DATA.filter(p => currentSlot.recommendedIds.includes(p.id));

  return (
    <section className="famous-times-section">
      <div className="section-header center">
        <div className="section-badge">
          <Clock size={14} />
          <span>Timing Precision Guide</span>
        </div>
        <h2 className="section-title">
          At What Time Which Places Are <span className="text-gradient-gold">Famous</span>?
        </h2>
        <p className="section-subtitle">
          Telangana destinations change dramatically throughout the day. Select a time slot below to discover which places offer the most breathtaking experience during those exact hours!
        </p>
      </div>

      {/* Time Slot Selectors */}
      <div className="time-slots-grid">
        {FAMOUS_TIME_SLOTS.map((slot) => {
          const isActive = selectedSlot === slot.id;
          return (
            <div
              key={slot.id}
              className={`time-slot-card ${isActive ? 'active' : ''}`}
              onClick={() => setSelectedSlot(slot.id)}
            >
              <div className="slot-icon-row">
                {slot.id === 'morning' && <Sun size={24} className="icon-morning" />}
                {slot.id === 'afternoon' && <Sun size={24} className="icon-afternoon" />}
                {slot.id === 'sunset' && <Sunset size={24} className="icon-sunset" />}
                {slot.id === 'night' && <Moon size={24} className="icon-night" />}
                <span className="slot-pill">{slot.id.toUpperCase()}</span>
              </div>

              <h3 className="slot-title">{slot.label}</h3>
              <p className="slot-desc">{slot.tagline}</p>
            </div>
          );
        })}
      </div>

      {/* Display Recommended Destinations for Active Slot */}
      <div className="famous-results-container">
        <div className="results-header-banner">
          <Sparkles size={20} className="text-gold" />
          <div>
            <h3>Famous Places to Visit During: <span className="text-gold">{currentSlot.label}</span></h3>
            <p>{currentSlot.tagline}</p>
          </div>
        </div>

        <div className="famous-places-grid">
          {recommendedPlaces.map((place) => (
            <div key={place.id} className="famous-place-mini-card">
              <div className="mini-card-image-box">
                <img src={place.image} alt={place.name} />
                <span className={`category-badge mini ${place.category === 'traditional' ? 'bg-gold' : 'bg-emerald'}`}>
                  {place.category === 'traditional' ? 'Heritage' : 'Highlands'}
                </span>
              </div>

              <div className="mini-card-content">
                <span className="mini-district">{place.district} District</span>
                <h4 className="mini-title">{place.name}</h4>
                
                <div className="famous-time-highlight-pill">
                  <Clock size={13} />
                  <span>{place.famousTimeOfDay}</span>
                </div>

                <p className="mini-desc">{place.tcsSpecialTip}</p>

                <div className="mini-card-footer">
                  <button className="btn-text-action" onClick={() => onSelectPlace(place)}>
                    <span>View Details</span>
                    <ArrowRight size={14} />
                  </button>
                  <button className="btn-mini-consult" onClick={() => onOpenConsultancy(place)}>
                    <span>Plan Trip</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
