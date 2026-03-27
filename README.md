<p align="center">
  <img src="./public/logo.png" alt="Yalla 30 Logo" width="180" />
</p>

<h1 align="center">Yalla 30 — Morocco 2030 World Cup Platform</h1>

<p align="center">
  A smart digital companion for international visitors attending the 2030 FIFA World Cup in Morocco.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-blue?logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Firebase-Firestore-FFCA28?logo=firebase&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite&logoColor=white" />
</p>

---

## Overview

**Yalla 30** bridges the gap between sports and travel for the millions of fans set to visit Morocco for the 2030 World Cup. It combines real-time tournament tracking with a curated tourism discovery engine — all wrapped in a bilingual, culturally grounded interface.

---

## Features

| Feature | Description |
|---|---|
| Match Tracking | Full tournament schedule, group tables, and live score updates |
| Tourism Discovery | Hotels, restaurants, transport, and attractions filtered by city and category |
| Interactive Maps | Leaflet-powered maps showing stadiums and nearby points of interest |
| AI Chat Assistant | Privacy-first on-page assistant for travel queries and recommendations |
| Ticketing Hub | Category-based ticket browsing with links to official FIFA portals |
| Multilingual | Full support for English, French, and Arabic with RTL layout |
| Firebase Backend | Real-time Firestore sync for all platform data |

---

## Tech Stack

- **Frontend:** React 19 + Vite 8
- **Language:** TypeScript 5.x
- **Styling:** Tailwind CSS v4 with custom Moroccan design tokens
- **Routing:** React Router DOM v7
- **Maps:** React-Leaflet v5
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **i18n:** react-i18next
- **Backend:** Firebase (Firestore + Auth)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

- **`VITE_*` variables** — Firebase config for the React client (from Firebase Console → Project Settings)
- **`FIREBASE_*` variables** — Service account credentials for the migration script (from a downloaded Service Account JSON)

### 3. Seed Firestore (first-time setup)

If your Firestore database is empty, run the migration script to populate all collections:

```bash
npx tsx scripts/migrate.ts
```

This pushes cities, stadiums, teams, matches, tourism entries, news, and group data into Firestore.

### 4. Start the dev server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

---

## Project Structure

```
src/
├── components/       # Reusable UI components (Navbar, Footer, Cards, etc.)
├── data/             # Static seed data (cities, matches, tourism, etc.)
├── i18n/             # Translation files (en, fr, ar)
├── lib/              # Firebase client setup and service helpers
├── pages/            # Page-level components (Home, Matches, Tourism, etc.)
└── types/            # Shared TypeScript interfaces
scripts/
└── migrate.ts        # Firestore data migration script
```

---

## License

This project was developed as part of the **Masterminds 8** hackathon. All rights reserved.
