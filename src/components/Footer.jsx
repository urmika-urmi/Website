import React from 'react';
import { Compass, MapPin, Phone, Mail, Clock, Heart, ShieldCheck } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer-container">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-col brand-col">
            <div className="footer-brand">
              <Compass size={28} className="text-gold" />
              <div>
                <div className="footer-brand-name">TCS Travels</div>
                <div className="footer-brand-sub">Travel Consultancy Services</div>
              </div>
            </div>
            <p className="footer-desc">
              Your premier Travel Consultancy Services dedicated exclusively to showcasing Telangana’s traditional heritage monuments, UNESCO architecture, Sahyadri mountain ranges, and misty waterfalls.
            </p>
            <div className="verified-badge">
              <ShieldCheck size={16} className="text-emerald" />
              <span>Certified Telangana Tourism Advisory</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Destinations</h4>
            <ul className="footer-links">
              <li><button onClick={() => onNavigate('traditional')}>🏰 Traditional & Heritage</button></li>
              <li><button onClick={() => onNavigate('mountains')}>⛰️ Ananthagiri & Hills</button></li>
              <li><button onClick={() => onNavigate('mountains')}>🌊 Bogatha Waterfalls</button></li>
              <li><button onClick={() => onNavigate('traditional')}>🏛️ Kakatiya Ramappa Temple</button></li>
              <li><button onClick={() => onNavigate('famous-times')}>⏰ Famous Visiting Hours</button></li>
            </ul>
          </div>

          {/* District Highlights */}
          <div className="footer-col">
            <h4 className="footer-heading">Telangana Regions</h4>
            <ul className="footer-links">
              <li><span>Hyderabad & Cyberabad</span></li>
              <li><span>Vikarabad Highlands</span></li>
              <li><span>Warangal & Mulugu</span></li>
              <li><span>Adilabad Sahyadri Ranges</span></li>
              <li><span>Bhadradri Kothagudem</span></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="footer-col">
            <h4 className="footer-heading">TCS Consultancy HQ</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={16} className="text-gold" />
                <span>Road No. 12, Banjara Hills, Hyderabad, Telangana 500034</span>
              </li>
              <li>
                <Phone size={16} className="text-gold" />
                <span>+91 40-TCS-TELANGANA (+91 40 8278 3526)</span>
              </li>
              <li>
                <Mail size={16} className="text-gold" />
                <span>consultancy@tcstravels-telangana.com</span>
              </li>
              <li>
                <Clock size={16} className="text-gold" />
                <span>Mon - Sun: 8:00 AM - 9:00 PM IST</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 TCS (Travel Consultancy Services). Built with passion for Telangana Tourism.</p>
          <div className="footer-credit">
            Crafted for TCS • Land of Kakatiyas & Scenic Highlands
          </div>
        </div>
      </div>
    </footer>
  );
}
