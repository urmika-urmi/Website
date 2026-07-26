import React, { useState } from 'react';
import { Compass, Sparkles, CheckCircle2, User, Phone, Mail, Calendar, MapPin, Car, ShieldCheck, Clock, Send } from 'lucide-react';
import { PLACES_DATA, TELANGANA_DISTRICTS } from '../data/placesData';

export default function ConsultancyPlanner({ initialPlace, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    travelStyle: initialPlace ? (initialPlace.category === 'traditional' ? 'heritage' : 'mountains') : 'mix',
    selectedPlaceId: initialPlace ? initialPlace.id : 'all',
    district: initialPlace ? initialPlace.district : 'all',
    durationDays: 2,
    travelers: 2,
    vehicle: 'suv',
    preferredTiming: 'morning',
    additionalNotes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Estimate price calculation
  const calculateEstimatedQuote = () => {
    const basePerDay = formData.vehicle === 'suv' ? 3800 : formData.vehicle === 'sedan' ? 2600 : 5500;
    const consultancyFee = 500;
    const total = (basePerDay * formData.durationDays) + consultancyFee;
    return total.toLocaleString();
  };

  return (
    <div className="consultancy-section-container" id="consultancy-planner">
      <div className="consultancy-card">
        {/* Header */}
        <div className="consultancy-header">
          <div className="tcs-badge">
            <Sparkles size={16} />
            <span>TCS Travel Consultancy Services • Personal Itinerary Engineer</span>
          </div>
          <h2 className="consultancy-title">
            Book Your Customized <span className="text-gradient-gold">Telangana Travel Experience</span>
          </h2>
          <p className="consultancy-subtitle">
            Let TCS expert consultants handle your heritage guided tours, mountain waterfall treks, live weather-optimized timing, and comfortable AC vehicle transport.
          </p>
        </div>

        {submitted ? (
          <div className="consultancy-success-box">
            <div className="success-icon-wrapper">
              <CheckCircle2 size={48} className="text-emerald" />
            </div>
            <h3>TCS Consultancy Request Submitted!</h3>
            <p>
              Thank you, <strong>{formData.name}</strong>! Your personalized Telangana travel request has been logged under Reference ID: <strong>TCS-TS-2026-{Math.floor(1000 + Math.random() * 9000)}</strong>.
            </p>
            
            <div className="success-details-card">
              <div className="summary-item">
                <span>Selected Focus:</span>
                <strong>{formData.travelStyle.toUpperCase()} TOUR</strong>
              </div>
              <div className="summary-item">
                <span>Duration & Group:</span>
                <strong>{formData.durationDays} Days • {formData.travelers} Travelers</strong>
              </div>
              <div className="summary-item">
                <span>Estimated TCS Quote:</span>
                <strong className="text-gold">₹{calculateEstimatedQuote()} (Incl. Transport & Guide)</strong>
              </div>
            </div>

            <div className="callback-notice">
              <Phone size={16} className="text-gold" />
              <span>A TCS Senior Telangana Travel Advisor will call you at <strong>{formData.phone || '+91 XXXXX XXXXX'}</strong> within 30 minutes!</span>
            </div>

            <button className="btn-reset" onClick={() => { setSubmitted(false); if(onClose) onClose(); }}>
              Plan Another Trip
            </button>
          </div>
        ) : (
          <form className="consultancy-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              {/* Travel Style Selector */}
              <div className="form-group full-width">
                <label className="form-label">
                  <Compass size={16} className="text-gold" />
                  <span>Choose Travel Focus Style</span>
                </label>
                <div className="travel-style-options">
                  <button
                    type="button"
                    className={`style-btn ${formData.travelStyle === 'traditional' ? 'active' : ''}`}
                    onClick={() => setFormData(p => ({ ...p, travelStyle: 'traditional' }))}
                  >
                    <span>🏰 Traditional & Heritage</span>
                    <small>Forts, UNESCO Temples & Royal Monuments</small>
                  </button>

                  <button
                    type="button"
                    className={`style-btn ${formData.travelStyle === 'mountains' ? 'active' : ''}`}
                    onClick={() => setFormData(p => ({ ...p, travelStyle: 'mountains' }))}
                  >
                    <span>⛰️ Mountains & Nature</span>
                    <small>Ananthagiri Hills, Waterfalls & Lakes</small>
                  </button>

                  <button
                    type="button"
                    className={`style-btn ${formData.travelStyle === 'mix' ? 'active' : ''}`}
                    onClick={() => setFormData(p => ({ ...p, travelStyle: 'mix' }))}
                  >
                    <span>✨ Complete Grand Telangana</span>
                    <small>Best of Heritage + Nature Combo</small>
                  </button>
                </div>
              </div>

              {/* Target Destination / Place */}
              <div className="form-group">
                <label className="form-label">
                  <MapPin size={16} /> Primary Destination Interest
                </label>
                <select 
                  name="selectedPlaceId" 
                  value={formData.selectedPlaceId}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="all">Entire Telangana Circuit (Recommended)</option>
                  {PLACES_DATA.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.district})
                    </option>
                  ))}
                </select>
              </div>

              {/* Vehicle Preference */}
              <div className="form-group">
                <label className="form-label">
                  <Car size={16} /> Preferred Transport Vehicle
                </label>
                <select 
                  name="vehicle" 
                  value={formData.vehicle}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="suv">Comfort SUV (Innova / Ertiga - 6 Seater)</option>
                  <option value="sedan">AC Sedan (Dzire / Etios - 4 Seater)</option>
                  <option value="tempo">Tempo Traveller (12-16 Seater)</option>
                </select>
              </div>

              {/* Duration & Group Size */}
              <div className="form-group">
                <label className="form-label">
                  <Calendar size={16} /> Trip Duration (Days)
                </label>
                <input 
                  type="number" 
                  name="durationDays"
                  min="1"
                  max="10"
                  value={formData.durationDays}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <User size={16} /> Number of Travelers
                </label>
                <input 
                  type="number" 
                  name="travelers"
                  min="1"
                  max="30"
                  value={formData.travelers}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              {/* Personal Contact Info */}
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number (For Advice Call)</label>
                <input 
                  type="tel" 
                  name="phone"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="form-group full-width">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="e.g. user@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
            </div>

            {/* Price Preview & Submit */}
            <div className="form-summary-row">
              <div className="quote-preview">
                <span className="quote-label">Estimated TCS Package Quote:</span>
                <span className="quote-amount">₹{calculateEstimatedQuote()}</span>
                <span className="quote-note">*Includes vehicle, fuel, driver allowance & custom itinerary</span>
              </div>

              <button type="submit" className="btn-submit-consultancy">
                <Send size={18} />
                <span>Submit TCS Request</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
