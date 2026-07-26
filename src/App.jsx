import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WeatherWidget from './components/WeatherWidget';
import PlaceCard from './components/PlaceCard';
import PlaceDetailModal from './components/PlaceDetailModal';
import FamousTimeGuide from './components/FamousTimeGuide';
import ConsultancyPlanner from './components/ConsultancyPlanner';
import Footer from './components/Footer';

import { PLACES_DATA, TELANGANA_DISTRICTS } from './data/placesData';
import { Compass, Sparkles, Filter, Clock, MapPin } from 'lucide-react';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all'); // 'all', 'traditional', 'mountains', 'famous-times'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('hyderabad');
  const [selectedPlaceForModal, setSelectedPlaceForModal] = useState(null);
  const [consultancyTargetPlace, setConsultancyTargetPlace] = useState(null);
  const [isConsultancyOpen, setIsConsultancyOpen] = useState(false);

  // Filtered places calculation
  const filteredPlaces = useMemo(() => {
    return PLACES_DATA.filter(place => {
      // Category match
      const matchesCategory = 
        activeCategory === 'all' || 
        activeCategory === 'famous-times' || 
        place.category === activeCategory;

      // Search match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        !query ||
        place.name.toLowerCase().includes(query) ||
        place.district.toLowerCase().includes(query) ||
        place.tagline.toLowerCase().includes(query) ||
        place.famousTimeOfDay.toLowerCase().includes(query) ||
        place.highlights.some(h => h.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleOpenConsultancy = (place = null) => {
    setConsultancyTargetPlace(place);
    setIsConsultancyOpen(true);
    const element = document.getElementById('consultancy-planner');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-main-wrapper">
      {/* Top Navbar */}
      <Navbar 
        onOpenConsultancy={() => handleOpenConsultancy(null)}
        activeTab={activeCategory}
        setActiveTab={setActiveCategory}
        liveTemp="28°C"
      />

      {/* Hero Section */}
      <Hero 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        onOpenConsultancy={() => handleOpenConsultancy(null)}
        totalResults={filteredPlaces.length}
      />

      <main className="main-content-area">
        {/* Real-time Weather Monitor Section */}
        <section className="section-container" id="weather-section">
          <WeatherWidget 
            selectedDistrict={selectedDistrict}
            setSelectedDistrict={setSelectedDistrict}
          />
        </section>

        {/* Famous Time Breakdown Guide Section (Shown when category is famous-times or available on demand) */}
        {activeCategory === 'famous-times' ? (
          <section className="section-container">
            <FamousTimeGuide 
              onSelectPlace={(place) => setSelectedPlaceForModal(place)}
              onOpenConsultancy={(place) => handleOpenConsultancy(place)}
            />
          </section>
        ) : (
          /* Main Categorized Destinations Grid */
          <section className="section-container" id="places-grid-section">
            <div className="section-header space-between">
              <div>
                <div className="section-badge">
                  <Compass size={14} />
                  <span>Telangana Destination Explorer</span>
                </div>
                <h2 className="section-title">
                  {activeCategory === 'traditional' && '🏰 Traditional & Royal Heritage Monuments'}
                  {activeCategory === 'mountains' && '⛰️ Mountains, Hills & Scenic Waterfalls'}
                  {activeCategory === 'all' && 'Explore All Telangana Treasures'}
                </h2>
                <p className="section-subtitle">
                  {activeCategory === 'traditional' && 'Ancient Kakatiya temples, UNESCO world heritage sites, Qutb Shahi citadel fortresses & royal bazaars.'}
                  {activeCategory === 'mountains' && 'Telangana Highlands: Ananthagiri misty hills, roaring multi-tiered waterfalls & island basin lakes.'}
                  {activeCategory === 'all' && 'Handpicked destinations categorized by traditional heritage and mountain hill retreats.'}
                </p>
              </div>

              {/* Quick Filter Buttons */}
              <div className="grid-quick-filters">
                <button 
                  className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveCategory('all')}
                >
                  All ({PLACES_DATA.length})
                </button>
                <button 
                  className={`filter-btn heritage ${activeCategory === 'traditional' ? 'active' : ''}`}
                  onClick={() => setActiveCategory('traditional')}
                >
                  🏰 Heritage (8)
                </button>
                <button 
                  className={`filter-btn mountain ${activeCategory === 'mountains' ? 'active' : ''}`}
                  onClick={() => setActiveCategory('mountains')}
                >
                  ⛰️ Mountains (6)
                </button>
              </div>
            </div>

            {/* Empty Search State */}
            {filteredPlaces.length === 0 ? (
              <div className="no-results-card">
                <h3>No destinations matched "{searchQuery}"</h3>
                <p>Try searching for "Charminar", "Ananthagiri", "Warangal", "Waterfalls" or reset filters.</p>
                <button className="btn-reset-search" onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}>
                  Reset Search & Filters
                </button>
              </div>
            ) : (
              <div className="places-cards-grid">
                {filteredPlaces.map(place => (
                  <PlaceCard 
                    key={place.id}
                    place={place}
                    onSelectPlace={(p) => setSelectedPlaceForModal(p)}
                    onOpenConsultancy={(p) => handleOpenConsultancy(p)}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Famous Time Guide Banner & Callout if on main view */}
        {activeCategory !== 'famous-times' && (
          <section className="section-container mt-8">
            <FamousTimeGuide 
              onSelectPlace={(place) => setSelectedPlaceForModal(place)}
              onOpenConsultancy={(place) => handleOpenConsultancy(place)}
            />
          </section>
        )}

        {/* TCS Travel Consultancy Booking & Itinerary Form */}
        <section className="section-container mt-12">
          <ConsultancyPlanner 
            initialPlace={consultancyTargetPlace}
            onClose={() => setIsConsultancyOpen(false)}
          />
        </section>
      </main>

      {/* Place Detail Modal */}
      {selectedPlaceForModal && (
        <PlaceDetailModal 
          place={selectedPlaceForModal}
          onClose={() => setSelectedPlaceForModal(null)}
          onOpenConsultancy={(place) => handleOpenConsultancy(place)}
        />
      )}

      {/* Footer */}
      <Footer onNavigate={(cat) => setActiveCategory(cat)} />
    </div>
  );
}
