import React, { useState, useEffect } from 'react';
import { TELANGANA_DISTRICTS } from '../data/placesData';
import { Sun, CloudRain, Wind, Droplets, ShieldAlert, Sparkles, MapPin, RefreshCw, Thermometer } from 'lucide-react';

export default function WeatherWidget({ selectedDistrict, setSelectedDistrict }) {
  const [districtWeather, setDistrictWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const activeDistrictObj = TELANGANA_DISTRICTS.find(d => d.id === selectedDistrict) || TELANGANA_DISTRICTS[0];

  useEffect(() => {
    fetchWeather(activeDistrictObj);
  }, [selectedDistrict]);

  const fetchWeather = async (districtObj) => {
    setLoading(true);
    try {
      // Fetch live weather from Open-Meteo free API
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${districtObj.lat}&longitude=${districtObj.lon}&current_weather=true&hourly=relativehumidity_2m`
      );
      if (res.ok) {
        const data = await res.json();
        const current = data.current_weather;
        const temp = Math.round(current.temperature);
        const wind = current.windspeed;
        const code = current.weathercode;
        
        let condition = 'Clear & Pleasant';
        let suitability = 'Optimal for Outdoor Tours';
        if (code > 0 && code <= 3) { condition = 'Partly Cloudy'; suitability = 'Ideal for Walking & Photography'; }
        else if (code >= 51 && code <= 67) { condition = 'Light Rain / Drizzle'; suitability = 'Great for Waterfall Views & Lush Hills'; }
        else if (code >= 80) { condition = 'Monsoon Showers'; suitability = 'Waterfall Flow Peak! Carry Rainwear'; }

        setDistrictWeather({
          temp: `${temp}°C`,
          condition,
          wind: `${wind} km/h`,
          humidity: `${data.hourly?.relativehumidity_2m?.[0] || 60}%`,
          suitability,
          isLive: true
        });
      } else {
        throw new Error('API offline');
      }
    } catch (e) {
      // Fallback
      setDistrictWeather({
        temp: '27°C',
        condition: 'Clear Sky & Soft Breeze',
        wind: '12 km/h',
        humidity: '58%',
        suitability: 'Ideal for Heritage & Nature Exploration',
        isLive: false
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-dashboard-card">
      <div className="weather-card-header">
        <div className="weather-header-title">
          <div className="weather-icon-badge">
            <Sun size={20} className="weather-sun-icon" />
          </div>
          <div>
            <h3 className="weather-title">Telangana Real-Time Weather Monitor</h3>
            <p className="weather-sub">TCS Live Climate Tracker for Travel Planning</p>
          </div>
        </div>
        
        {districtWeather?.isLive && (
          <div className="live-status-pill">
            <span className="pulse-dot"></span> Live OpenMeteo Data
          </div>
        )}
      </div>

      {/* District Selector Tabs */}
      <div className="district-tabs-row">
        {TELANGANA_DISTRICTS.map((d) => (
          <button
            key={d.id}
            className={`district-btn ${selectedDistrict === d.id ? 'active' : ''}`}
            onClick={() => setSelectedDistrict(d.id)}
          >
            <MapPin size={13} />
            <span>{d.name}</span>
          </button>
        ))}
      </div>

      {/* Weather Metrics Display */}
      {loading ? (
        <div className="weather-loading-box">
          <RefreshCw size={24} className="spin-icon" />
          <span>Fetching live weather metrics for {activeDistrictObj.name}...</span>
        </div>
      ) : districtWeather ? (
        <div className="weather-metrics-grid">
          <div className="weather-metric-box main-temp">
            <div className="metric-icon-bg">
              <Thermometer size={32} />
            </div>
            <div>
              <div className="weather-temp-val">{districtWeather.temp}</div>
              <div className="weather-condition-txt">{districtWeather.condition}</div>
              <div className="weather-region-tag">{activeDistrictObj.type}</div>
            </div>
          </div>

          <div className="weather-metric-box">
            <Droplets size={20} className="text-blue" />
            <div>
              <span className="metric-label">Humidity</span>
              <span className="metric-value">{districtWeather.humidity}</span>
            </div>
          </div>

          <div className="weather-metric-box">
            <Wind size={20} className="text-cyan" />
            <div>
              <span className="metric-label">Wind Speed</span>
              <span className="metric-value">{districtWeather.wind}</span>
            </div>
          </div>

          <div className="weather-metric-box suitability-box">
            <Sparkles size={20} className="text-gold" />
            <div>
              <span className="metric-label">TCS Travel Suitability</span>
              <span className="metric-value suitability-text">{districtWeather.suitability}</span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
