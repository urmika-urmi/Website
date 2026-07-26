# TCS (Travel Consultancy Services) - Telangana Travel & Weather Web App

A luxury, interactive web application built for **TCS (Travel Consultancy Services)**, dedicated to exploring **Telangana's Heritage & Scenic Mountain Highlands** with real-time weather conditions and golden visiting hours.

![TCS Telangana Travel Hero Banner](./public/hero-banner.jpg)

---

## 🌟 Key Features

### 1. 🏰 Categorized Destinations
- **Traditional & Heritage Module**:
  - *Charminar & Laad Bazaar* (Hyderabad)
  - *Kakatiya Ramappa Temple* (UNESCO World Heritage Site, Mulugu)
  - *Golconda Citadel & Qutb Shahi Tombs* (Hyderabad)
  - *Thousand Pillar Temple* (Warangal)
  - *Bhadrachalam Sita Ramachandra Swamy Temple* (Kothagudem)
  - *Yadadri Sri Lakshmi Narasimha Swamy Temple* (Yadadri Bhuvanagiri)
  - *Warangal Fort & Kakatiya Kala Thoranam* (Warangal)
- **Mountains, Hills & Nature Module ("Telangana Highlands")**:
  - *Ananthagiri Hills & Coffee Plantations* (Vikarabad - Premier Hill Station)
  - *Bogatha Waterfalls* (Mulugu - "Niagara of Telangana")
  - *Kuntala & Pochera Waterfalls* (Adilabad - Sahyadri Mountain Range)
  - *Laknavaram Lake & Suspension Bridge* (Mulugu - 13 islands in a hill basin)
  - *Pakhal Lake & Wildlife Sanctuary* (Warangal)
  - *Mallela Theertham Waterfalls* (Nallamala Forest Hills)

### 2. 🌤️ Real-Time Weather Dashboard
- District climate monitor for Hyderabad, Vikarabad, Mulugu, Adilabad, Warangal, and Bhadrachalam.
- Live integration with **Open-Meteo API** (Temperature, Humidity, Wind speed, and TCS Travel Suitability index).

### 3. ⏰ "At What Time Which Places Are Famous" Breakdown
- **Early Morning (6:00 – 9:30 AM)**: Ananthagiri misty sunrise, Charminar photo serenity, Ramappa morning light.
- **Mid-Day (10:00 AM – 3:30 PM)**: Roaring waterfall flow at Bogatha & Kuntala.
- **Golden Hour & Sunset (4:00 – 7:00 PM)**: Golconda Fort hilltop view, Laknavaram suspension bridge sunset.
- **Evening & Night Lights (7:00 – 10:00 PM)**: Black granite Yadadri temple illuminated view, Golconda sound & light show.

### 4. 📋 TCS Travel Consultancy & Custom Itinerary Planner
- Travel style selector (Heritage, Highlands/Mountains, Family Getaway, Combo).
- Vehicle choice (AC Sedan, SUV, Tempo Traveller).
- Real-time estimated package quote calculator & consultant callback booking.

---

## 📁 Repository Structure

```text
tcs-telangana-travel/
├── public/
│   └── hero-banner.jpg          # Generated hero section visual asset
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Brand header & quick weather ticker
│   │   ├── Hero.jsx             # Hero section with search & filter tabs
│   │   ├── WeatherWidget.jsx    # Real-time OpenMeteo district weather monitor
│   │   ├── PlaceCard.jsx        # Destination card with famous hours & weather
│   │   ├── PlaceDetailModal.jsx # Granular place details popup view
│   │   ├── FamousTimeGuide.jsx  # "Which places are famous at what time" timeline
│   │   ├── ConsultancyPlanner.jsx # TCS custom itinerary & booking form
│   │   └── Footer.jsx           # TCS HQ contact info & navigation links
│   ├── data/
│   │   └── placesData.js        # Detailed Telangana places & timing dataset
│   ├── App.jsx                  # Main application orchestrator
│   ├── main.jsx                 # React entry point
│   └── index.css                # Luxury glassmorphism design system & styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🛠️ Quick Start & Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/tcs-telangana-travel.git

# Navigate into the project folder
cd tcs-telangana-travel

# Install dependencies
npm install

# Start the local development server
npm run dev
```

The application will launch on **http://localhost:3000/**.

---

## 🚀 How to Push to GitHub

To push this project to your own GitHub account:

```bash
# 1. Create a new empty repository on GitHub named "tcs-telangana-travel"

# 2. Add your GitHub repository remote URL
git remote add origin https://github.com/YOUR_USERNAME/tcs-telangana-travel.git

# 3. Rename default branch to main and push
git branch -M main
git push -u origin main
```
