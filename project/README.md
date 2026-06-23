# Zenith — Explore What's Above You

An interactive web application that lets users explore the sky above any location on Earth in real time. Built with React, TypeScript, Vite, Three.js, and Supabase.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Dependencies](#dependencies)
- [API Keys & External Services](#api-keys--external-services)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Languages](#languages)
- [Data Sources](#data-sources)
- [Supabase Edge Functions](#supabase-edge-functions)

---

## Overview

Zenith is a space exploration web app that combines real-time astronomical calculations, satellite tracking, weather data, and interactive educational features into a single-page experience. Users can search any location on Earth, see what's visible in the sky right now (planets, stars, satellites, the Moon), time-travel to any date, and explore a collection of interactive modules — all from the browser.

---

## Features

### Core Sky Tool (always visible)
- **2D World Map / 3D Globe toggle** — interactive map or Three.js globe with satellite ground tracks
- **Live Sky Panel** — real-time altitude/azimuth of the Sun, Moon, planets, bright stars, and satellites for the selected location
- **Location Search** — search any place on Earth via OpenStreetMap Nominatim
- **My Location** — geolocation button to jump to the user's current position
- **Time Travel** — scrub to any date/time to see the sky as it was or will be
- **Language Selector** — switch between 7 languages (English, German, French, Japanese, Chinese, Portuguese, Hindi)

### Scroll-Down Sections
- **Weather** — current conditions for the selected location (Open-Meteo API)
- **Satellite Heatmap** — density visualization of satellites by orbit type
- **Quote of the Day** — a daily space-related quote
- **Ask Zenith AI** — a space chatbot powered by a Supabase Edge Function with a built-in knowledge base

### Interactive Feature Cards (click to open one at a time)
1. **Recommendations** — personalized viewing suggestions ranked by visibility, brightness, and sky conditions
2. **Games** — three mini-games:
   - *Space Quiz* — 8-question multiple-choice quiz with instant feedback
   - *Satellite Puzzle* — drag satellites to order them by orbital altitude
   - *Space Photo Studio* — upload or capture a photo, apply full-body space suit filters (helmet, astronaut, alien, rocket) like Snapchat, add stickers, and download the result
3. **Age Calculator** — enter your birthday and see your age on every planet
4. **Satellite Museum** — browse 7 famous satellites with photos and descriptions
5. **Moon Phase** — current lunar phase rendered as SVG, with illumination, distance, altitude chart, and next full moon countdown
6. **Solar System** — animated visualization of all 8 planets revolving around the Sun with speed controls and planet detail panels
7. **Star Museum** — gallery of 6 famous stars with images, spectral types, and descriptions
8. **Timeline** — 10 key space events from 1926 to 2021 with images and English voice narration (Web Speech API)
9. **Astronaut Hall** — 15 notable astronauts with photos, achievements, and biographies

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Language | TypeScript 5.5 |
| Build tool | Vite 5.4 |
| Styling | Tailwind CSS 3.4 |
| 3D rendering | Three.js 0.184 |
| Icons | Lucide React 0.344 |
| Backend | Supabase (PostgreSQL, Edge Functions) |
| Linting | ESLint 9 |

---

## Dependencies

### Runtime dependencies
- `react` ^18.3.1 — UI framework
- `react-dom` ^18.3.1 — React DOM renderer
- `three` ^0.184.0 — 3D globe rendering
- `@types/three` ^0.184.1 — TypeScript types for Three.js
- `lucide-react` ^0.344.0 — icon library
- `@supabase/supabase-js` ^2.57.4 — Supabase client (edge function calls)

### Dev dependencies
- `vite` ^5.4.2 — build tool and dev server
- `@vitejs/plugin-react` ^4.3.1 — React plugin for Vite
- `typescript` ^5.5.3 — type checking
- `tailwindcss` ^3.4.1 — utility-first CSS framework
- `postcss` ^8.4.35 — CSS processing
- `autoprefixer` ^10.4.18 — vendor prefix automation
- `eslint` ^9.9.1 — code linting
- `typescript-eslint` ^8.3.0 — TypeScript ESLint rules
- `eslint-plugin-react-hooks` ^5.1.0-rc.0 — React hooks linting
- `eslint-plugin-react-refresh` ^0.4.11 — React Fast Refresh linting

---

## API Keys & External Services

### Required (pre-configured)

| Service | Purpose | Key needed? |
|---------|---------|-------------|
| **Supabase** | Edge function hosting (AI chatbot) | Yes — `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` |

These are **already set** in the `.env` file. No manual configuration is needed.

### No API key required (free public APIs)

| Service | Purpose | Endpoint |
|---------|---------|----------|
| **OpenStreetMap Nominatim** | Location search (geocoding) | `https://nominatim.openstreetmap.org/search` |
| **Open-Meteo** | Weather data | `https://api.open-meteo.com/v1/forecast` |
| **Web Speech API** | Voice narration in Timeline | Browser built-in (`window.speechSynthesis`) |
| **Geolocation API** | "My Location" button | Browser built-in (`navigator.geolocation`) |

### No external API at all

- **Astronomical calculations** (planet/sun/moon positions) — computed in-browser using simplified Keplerian elements (VSOP87 / Meeus algorithms) in `src/lib/astronomy.ts`
- **Satellite propagation** — computed in-browser using SGP4-lite Keplerian propagation in `src/lib/satellite.ts`
- **AI Chatbot** — runs as a Supabase Edge Function with a built-in knowledge base (no external LLM API)

---

## Project Structure

```
zenith/
├── .env                          # Supabase credentials (pre-configured)
├── index.html                    # HTML entry point
├── package.json                  # Dependencies and scripts
├── tailwind.config.js            # Tailwind theme (space color palette)
├── postcss.config.js             # PostCSS config
├── vite.config.ts                # Vite build config
├── tsconfig.json                 # TypeScript config
├── tsconfig.app.json             # App-specific TS config
├── eslint.config.js             # ESLint config
│
├── supabase/
│   └── functions/
│       └── space_chat/
│           └── index.ts          # AI chatbot edge function (built-in knowledge base)
│
└── src/
    ├── main.tsx                  # React entry point
    ├── App.tsx                   # Root component — layout, sections, feature grid
    ├── index.css                 # Global styles + Tailwind directives
    ├── vite-env.d.ts             # Vite type declarations
    │
    ├── components/
    │   ├── Globe3D.tsx           # 3D globe (Three.js, lazy-loaded)
    │   ├── WorldMap2D.tsx        # 2D world map with satellite tracks
    │   ├── SkyPanel.tsx          # Live sky objects list (alt/az, visibility)
    │   ├── TimeTravel.tsx        # Date/time scrubber + live toggle
    │   ├── LocationSearch.tsx    # Location search bar (Nominatim)
    │   ├── LanguageSelector.tsx  # 7-language dropdown
    │   ├── WeatherPanel.tsx      # Current weather (Open-Meteo)
    │   ├── SpaceHeatmap.tsx      # Satellite density heatmap
    │   ├── QuoteOfDay.tsx        # Daily space quote
    │   ├── ChatBot.tsx           # AI space chatbot UI
    │   ├── Recommendations.tsx   # Viewing suggestions based on sky data
    │   ├── Games.tsx             # Tabbed game container
    │   ├── AgeCalculator.tsx     # Age on other planets
    │   ├── SatelliteMuseum.tsx    # Satellite gallery + detail modal
    │   ├── MoonPhase.tsx          # Lunar phase SVG + data
    │   ├── SolarSystem.tsx        # Animated orbiting planets
    │   ├── StarMuseum.tsx         # Star gallery + detail modal
    │   ├── Timeline.tsx           # Space events timeline + voice narration
    │   ├── AstronautHall.tsx     # Astronaut gallery + biography modal
    │   └── games/
    │       ├── SpaceQuiz.tsx     # Multiple-choice quiz
    │       ├── SatellitePuzzle.tsx # Drag-to-order puzzle
    │       └── PhotoEditor.tsx   # Photo studio with suit filters + stickers
    │
    ├── data/
    │   ├── planets.ts            # Planet metadata, language list, LangCode type
    │   ├── stars.ts              # 19 bright stars (RA/Dec for sky engine)
    │   ├── starMuseum.ts         # 6 museum stars (images + descriptions)
    │   ├── satellites.ts         # Satellite orbital elements (TLE-derived)
    │   ├── satelliteMuseum.ts    # 7 museum satellites (images + descriptions)
    │   ├── timeline.ts           # 10 space events (1926–2021) + narration text
    │   └── astronauts.ts         # 15 astronauts (images, achievements, bios)
    │
    └── lib/
        ├── astronomy.ts          # Sun/Moon/planet position calculations
        ├── satellite.ts          # Satellite propagation (Keplerian)
        ├── geocode.ts            # Nominatim location search
        └── useSkyData.ts         # React hook: combines all sky data for a location+date
```

---

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (runs automatically in Bolt)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview

# 5. Type-check
npm run typecheck

# 6. Lint
npm run lint
```

The Supabase credentials in `.env` are pre-configured — no additional setup is needed.

### Environment Variables

The `.env` file contains:

```
VITE_SUPABASE_URL=<your-project-url>
VITE_SUPABASE_ANON_KEY=<your-anon-key>
```

These are used by the ChatBot component to call the `space_chat` Supabase Edge Function.

---

## Languages

The app supports **7 languages**, selectable from the header:

| Code | Language | Flag |
|------|----------|------|
| `en` | English | EN |
| `de` | Deutsch (German) | DE |
| `fr` | Français (French) | FR |
| `ja` | 日本語 (Japanese) | JA |
| `zh` | 中文 (Chinese) | ZH |
| `pt` | Português (Portuguese) | PT |
| `hi` | हिन्दी (Hindi) | HI |

All UI labels, planet descriptions, star descriptions, satellite descriptions, timeline events, astronaut biographies, weather conditions, and chatbot messages are translated into all 7 languages. The timeline voice narration is in English (via the Web Speech API).

---

## Data Sources

### Computed at runtime (no external data)
- **Planet positions** — Simplified Keplerian elements based on VSOP87 and Meeus' *Astronomical Algorithms*. Accurate to within ~1 degree. (`src/lib/astronomy.ts`)
- **Satellite positions** — SGP4-lite propagation from orbital elements (mean motion, inclination, eccentricity, etc.). Computes sub-satellite point (lat/lng) for any given time. (`src/lib/satellite.ts`)
- **Moon phase** — Calculated from the Moon's geocentric ecliptic longitude relative to the Sun. (`src/lib/astronomy.ts`)

### Static data files (bundled in `src/data/`)
| File | Contents | Count |
|------|----------|-------|
| `planets.ts` | Planet metadata (color, symbol, descriptions in 7 languages) + language list | 7 bodies (Sun, Moon, Mercury–Saturn) |
| `stars.ts` | Bright stars with J2000 RA/Dec coordinates for the sky engine | 19 stars |
| `starMuseum.ts` | Famous stars with images, spectral types, and descriptions | 6 stars |
| `satellites.ts` | Orbital elements for satellite propagation | 6 satellites |
| `satelliteMuseum.ts` | Famous satellites with images and descriptions | 7 satellites |
| `timeline.ts` | Space exploration events with images, descriptions, and narration text | 10 events (1926–2021) |
| `astronauts.ts` | Astronauts with images, achievements, and biographies | 15 astronauts |

### External APIs (called at runtime)
| API | Used by | Data returned |
|-----|---------|---------------|
| OpenStreetMap Nominatim | `LocationSearch` | Geocoding (place name → lat/lng) |
| Open-Meteo | `WeatherPanel` | Temperature, wind, humidity, visibility, weather code |
| Supabase Edge Function | `ChatBot` | AI space Q&A responses |

### Images
- Astronaut, satellite, star, and timeline images are sourced from **Pexels** (stock photos, referenced via URL — not downloaded)
- Moon phase is rendered as an inline SVG (no image needed)
- Solar system planets are rendered as colored CSS circles (no images needed)

---

## Supabase Edge Functions

### `space_chat`
- **Location:** `supabase/functions/space_chat/index.ts`
- **Purpose:** Answers user questions about space (planets, stars, satellites, solar system, astronomy)
- **How it works:** Uses a built-in keyword-matching knowledge base — no external LLM API is called
- **CORS:** Fully configured with the required headers
- **JWT verification:** Disabled (`verify_jwt: false`) for public access
- **No additional API keys needed** — the knowledge base is embedded in the function source
