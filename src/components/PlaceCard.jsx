import React from 'react';
import { Star, Clock, MapPin, Sun, ChevronRight, Sparkles, ShieldCheck } from 'lucide-react';

export default function PlaceCard({ place, onSelectPlace, onOpenConsultancy }) {
  const isTraditional = place.category === 'traditional';

  return (
    <div className={`place-card ${isTraditional ? 'border-heritage' : 'border-mountain'}`}>
      {/* Thumbnail Container */}
      <div className="place-image-wrapper">
        <img 
          src={place.image} 
          alt={place.name} 
          className="place-image"
          loading="lazy"
        />
        <div className="place-image-overlay"></div>
        
        {/* Category Pill */}
        <div className={`category-badge ${isTraditional ? 'bg-gold' : 'bg-emerald'}`}>
          {isTraditional ? '🏰 Traditional & Heritage' : '⛰️ Mountains & Nature'}
        </div>

        {/* Rating Pill */}
        <div className="rating-pill">
          <Star size={14} className="star-icon" />
          <span>{place.rating}</span>
          <span className="reviews-count">({place.reviewsCount.toLocaleString()})</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="place-card-body">
        <div className="place-location-row">
          <span className="district-tag">
            <MapPin size={12} /> {place.district} District
          </span>
          <span className="distance-tag">{place.distanceFromHyderabad}</span>
        </div>

        <h3 className="place-title" onClick={() => onSelectPlace(place)}>
          {place.name}
        </h3>

        <p className="place-tagline">{place.tagline}</p>

        {/* Famous Visiting Time Section */}
        <div className="famous-time-box">
          <div className="famous-time-header">
            <Clock size={14} className="text-gold" />
            <span className="famous-time-label">Famous Visiting Hours:</span>
          </div>
          <div className="famous-time-value">{place.famousTimeOfDay}</div>
          <div className="famous-season-value">🗓️ Best Season: {place.famousSeason}</div>
        </div>

        {/* Highlights Pills */}
        <div className="highlights-row">
          {place.highlights.slice(0, 2).map((h, i) => (
            <span key={i} className="highlight-chip">
              ✓ {h}
            </span>
          ))}
        </div>

        {/* Weather Snippet */}
        <div className="card-weather-snippet">
          <Sun size={14} className="weather-chip-icon" />
          <span>Avg Weather: <strong>{place.weatherPreset.temp}</strong> ({place.weatherPreset.condition})</span>
        </div>

        {/* Footer Actions */}
        <div className="place-card-footer">
          <button 
            className="btn-details"
            onClick={() => onSelectPlace(place)}
          >
            <span>Details & Timings</span>
            <ChevronRight size={16} />
          </button>
          
          <button 
            className="btn-quick-consult"
            onClick={() => onOpenConsultancy(place)}
            title="Book TCS Travel Consultancy for this place"
          >
            <Sparkles size={14} />
            <span>Consultancy</span>
          </button>
        </div>
      </div>
    </div>
  );
}
