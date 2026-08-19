# 🌍 TerraVue — Geospatial Intelligence Platform

> Turning Earth observation into actionable intelligence.

A modern, interactive geospatial intelligence platform built with **React**, **TypeScript**, **Vite**, and **CesiumJS**. Designed for the Smart India Hackathon (SIH) presentation.

---

## ✨ Features

- 🌐 **Interactive 3D Earth** — Full CesiumJS globe with smooth camera controls
- 🔍 **Location Search** — Search and fly to any location worldwide with preset landmarks
- 📌 **Location Markers** — Visual markers with camera fly-to animation
- 🗺️ **Region Selection** — Click and drag to select and analyze any geographic region
- 📊 **TerraVue Analysis Pipeline** — Conceptual AI-powered geospatial analysis modal
- 🗻 **Layer Controls** — Toggle terrain and atmospheric lighting
- 🎯 **Earth Exploration Mode** — Click-to-activate immersive globe interaction
- ⌨️ **Keyboard Shortcuts** — `R` to reset view, `Esc` to exit modes
- 📡 **Telemetry Bar** — Real-time cursor coordinates and engine status

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 6 |
| 3D Engine | CesiumJS 1.144 |
| Styling | Tailwind CSS v4 |
| Geo Analysis | Turf.js |
| Linting | Oxlint |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd TerraVue

# Install dependencies
npm install
```

### Environment Setup

Copy the example env file and add your Cesium Ion token:

```bash
cp .env.example .env
```

Then edit `.env`:

```env
VITE_CESIUM_ION_ACCESS_TOKEN=your_cesium_ion_token_here
```

> **Note:** A Cesium Ion access token is required for premium terrain and imagery layers.  
> Get one free at [cesium.com/ion](https://cesium.com/ion/signup).  
> The app works without a token using default Bing imagery.

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
TerraVue/
├── src/
│   ├── components/          # UI Components
│   │   ├── CesiumGlobe.tsx  # Main 3D globe component
│   │   ├── Header.tsx       # Top navigation controls
│   │   ├── SearchBar.tsx    # Location search with suggestions
│   │   ├── RegionPanel.tsx  # Region info drawer
│   │   ├── AnalysisPanel.tsx# TerraVue analysis modal
│   │   └── LayerControl.tsx # Map layer toggles
│   ├── data/
│   │   └── demoLocations.ts # Preset location data
│   ├── utils/
│   │   └── geographic.ts    # Geographic computation utilities
│   ├── App.tsx              # Root application component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── .env.example             # Environment variable template
├── vite.config.ts           # Vite + Cesium plugin config
├── tsconfig.json            # TypeScript config
└── package.json
```

---

## 🔑 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_CESIUM_ION_ACCESS_TOKEN` | Optional | Cesium Ion token for premium layers |

---

## 📝 Notes for Handover

- All source code is in `src/`. The app is a **frontend-only** React SPA.
- `node_modules/` and `dist/` are gitignored — run `npm install` after cloning.
- The `.env` file is gitignored for security. Use `.env.example` as a template.
- The `prompt.md` file contains the detailed UX specification for the interaction model.
- Platform-specific native binaries (`@rollup/rollup-win32-x64-msvc`, etc.) are in `devDependencies` — they install automatically on the correct OS.

---

## 📄 License

Internal project — Smart India Hackathon 2025.
