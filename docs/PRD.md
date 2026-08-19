# 🌍 TerraVue — Product Requirements Document (PRD)

**Document Version:** 1.0  
**Date:** August 18, 2026  
**Classification:** Confidential — SIH Presentation & Technical Documentation  
**Owner:** Product & Engineering Team, TerraVue  

---

## Executive Summary & Vision

### 1.1 Product Vision
**TerraVue** is a modern, high-performance geospatial intelligence platform designed to transform raw Earth observation data into immediate, actionable visual and analytical insights. Built on **React 19**, **TypeScript**, **Vite 6**, **CesiumJS 1.144**, and **Turf.js**, TerraVue empowers disaster response units, agricultural planners, climate researchers, and government decision-makers to explore, bound, and analyze geographic regions across the globe in real time.

> **Vision Statement:**  
> *"To provide an intuitive, high-fidelity 3D digital twin of Earth that bridges high-resolution satellite remote sensing with automated AI diagnostic pipelines for rapid environmental and structural decision-making."*

---

### 1.2 Core Problem Statement
Traditional geospatial applications (GIS tools, raw satellite data portals) suffer from major friction points:
1. **High Complexity & Steep Learning Curves:** Professional GIS software (QGIS, ArcGIS) requires specialized training and heavy desktop installations.
2. **Slow Diagnostic Turnaround:** Extracting actionable insights (NDVI vegetation indices, land cover changes, flood impact, elevation profiles) requires manually downloading multi-gigabyte GeoTIFF files and processing them in python scripts.
3. **Trapped Interaction Models:** Web-based 3D globes frequently hijack browser scroll wheels, trapping users inside the viewer canvas and ruining the overall web navigation experience.
4. **Poor Visual Hierarchy:** Existing geospatial portals lack modern aesthetics, dynamic telemetry overlays, and cohesive contrast hierarchies for ambient light conditions.

---

### 1.3 Target Audience & User Personas

| Persona | Role / Context | Key Needs & JTBD |
| :--- | :--- | :--- |
| **Disaster Response Coordinator** | Emergency Services / NDRF | • Rapidly bound flooded or disaster-impacted zones.<br>• Instant land cover and population risk summary.<br>• Clean UI for live situational briefings. |
| **Agricultural & Forestry Analyst** | Agri-tech / Forestry Dept | • Monitor vegetation health (NDVI) across crop regions.<br>• Evaluate terrain elevation and slope suitability.<br>• Fly to landmark agricultural regions in one click. |
| **Urban & Infrastructure Planner** | Municipal Corporations | • Bound urban expansion regions for land use analysis.<br>• Toggle atmospheric lighting and terrain for visual simulation.<br>• Export geographic region metrics (area km², perimeter km). |
| **SIH Evaluation Jury & Stakeholders** | Smart India Hackathon Presentation | • Instant visual WOW factor with smooth 3D globe animations.<br>• Seamless hybrid scroll-and-explore interaction mode.<br>• Zero-latency region bounding and AI workflow demo. |

---

## Architecture & System Topology

```
+-----------------------------------------------------------------------------------+
|                                TERRAVUE FRONTEND                                  |
|                                                                                   |
|  +------------------+   +-------------------+   +-------------------------------+  |
|  |    Header UI     |   |   SearchBar UI    |   |      LayerControl UI          |  |
|  | (Mode/Reset View)|   | (Presets/Fly-To)  |   |   (Terrain / Lighting)        |  |
|  +--------+---------+   +---------+---------+   +---------------+---------------+  |
|           |                       |                             |                 |
|           v                       v                             v                 |
|  +-----------------------------------------------------------------------------+  |
|  |                             App Core Controller                             |  |
|  |           (Interaction State, Cursor Telemetry, Selection Handler)          |  |
|  +---+---------------------------------+-----------------------------------+---+  |
|      |                                 |                                   |      |
|      v                                 v                                   v      |
|  +-------+                   +--------------------+             +------------------+  |
|  |Cesium |                   |   RegionPanel UI   |             | AnalysisPanel    |  |
|  |Globe  |                   | (Metrics & Drawer) |             | Modal (AI Stats) |  |
|  +---+---+                   +---------+----------+             +------------------+  |
|      |                                 |                                          |
|      |                                 v                                          |
|      |                       +--------------------+                               |
|      |                       |    Turf.js Geo     |                               |
|      |                       |  Computation Engine|                               |
|      |                       +--------------------+                               |
|      v                                                                            |
|  +-----------------------------------------------------------------------------+  |
|  |                         CesiumJS 3D WebGL Engine                            |  |
|  |               (Bing Maps / Ion Imagery + Ellipsoid Terrain)                 |  |
|  +-----------------------------------------------------------------------------+  |
+-----------------------------------------------------------------------------------+
```

---

## Detailed Functional Requirements

### 1. 3D Earth Exploration Engine (`CesiumGlobe.tsx`)
- **WebGL Rendering:** Powered by CesiumJS 1.144 supporting 60 FPS hardware-accelerated globe rendering.
- **Atmospheric & Lighting Control:** Toggle real-time sun lighting, atmosphere scattering, and ground-atmosphere specular effects.
- **Terrain Provider:** Supports dynamic terrain elevation switching (Ellipsoid Terrain vs Cesium World Terrain).
- **Camera Navigation:** Smooth quintic easing animations for fly-to transitions targeting coordinate vectors `(lat, lon, altitude, pitch, heading)`.
- **Location Markers:** Visual custom billboards/pins rendered at geographic coordinates for active target presets.

### 2. Interaction & Scroll Hybrid Model (`prompt.md` Specs)
- **Passive Scroll Mode (Default):** Mouse wheel over the Earth canvas scrolls the web page naturally without trapping viewer zoom.
- **Active Exploration Mode:** Clicking the Earth canvas activates full 3D navigation (zoom on wheel, pan on drag, tilt on right-drag).
- **Exit Exploration:** Pressing `Esc` or clicking outside the active viewport safely releases pointer capture back to page scroll.

### 3. Location Search & Presets (`SearchBar.tsx`, `demoLocations.ts`)
- **Instant Search Suggestions:** Filter preset locations by city, country, or category (e.g., New Delhi, Himalaya Region, Amazon Rainforest, Tokyo Metro).
- **Auto-Fly Camera:** Selecting a location triggers camera fly-to animation with tailored pitch and altitude for optimal spatial framing.
- **Contrast & Readability Hierarchy:** High-contrast floating glassmorphic surface (`#091320/95`) ensuring search input and suggestion drop-downs remain readable against bright satellite background imagery.

### 4. Interactive Region Bounding (`RegionPanel.tsx`, `geographic.ts`)
- **Click & Drag Rectangular Selection:** Custom ScreenSpaceEventHandler capturing bounding box coordinates `(minLat, maxLat, minLon, maxLon)`.
- **Geographic Calculations (Turf.js):**
  - Surface Area Calculation ($\text{km}^2$)
  - Bounding Polygon Perimeter ($\text{km}$)
  - Geodetic Center Lat/Lon determination
- **Visual Bounding Overlay:** Draws a semi-transparent cyan polygon outline (`#38BDF8`) with glowing corner coordinates on the 3D globe.

### 5. TerraVue Analysis Pipeline Modal (`AnalysisPanel.tsx`)
- **Multi-Tab Intelligence Overview:**
  - **Land Cover Breakdown:** AI-classified surface ratios (Urban, Vegetation, Water Bodies, Bare Soil).
  - **NDVI Health Metrics:** Normalized Difference Vegetation Index distribution histogram.
  - **Elevation Statistics:** Min/Max/Mean elevation in meters above sea level.
  - **Automated Insights:** Synthesized narrative detailing regional environmental condition, risk factors, and land utilization advice.

---

## Technical Stack & Specifications

| Layer | Technology / Package | Purpose |
| :--- | :--- | :--- |
| **UI Framework** | React 19.0.0 | Component rendering & state management |
| **Language** | TypeScript 5.7.2 | Type safety across geo-coordinates & state |
| **Build Tooling** | Vite 6.0.0 + `vite-plugin-cesium` | Fast HMR & optimized Cesium static asset bundling |
| **3D Rendering** | CesiumJS 1.144.0 | 3D Globe WebGL viewport |
| **Geo Math** | `@turf/turf` 7.4.0 | Area, distance, polygon bounding math |
| **Styling** | Tailwind CSS v4.0.0 | Utility styling with customized dark glassmorphism |
| **Icons** | `lucide-react` 1.31.0 | Crisp vector icons |
| **Linter** | `oxlint` 1.78.0 | High-performance JS/TS linting |

---

## Product Roadmap & Phased Execution

```
+-----------------------------------------------------------------------------------+
| PHASE 1: PRESENTATION & INTERACTION (CURRENT MVP)                                 |
| • 3D Globe with CesiumJS & Turf.js Geo Math Integration                           |
| • Preset Location Fly-to & Search System                                          |
| • Bounding Box Selection & Interactive Region Drawer                              |
| • TerraVue Conceptual Analysis Pipeline Modal                                      |
| • Hybrid Page Scroll vs Earth Exploration Interaction Engine                      |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
| PHASE 2: LIVE DATA INGESTION & BACKEND PIPELINE (Q4 2026)                          |
| • Integration with Sentinel-2 & Landsat 9 STAC APIs for Live Satellite Imagery     |
| • FastAPI + PostGIS Backend Service for Vector & Raster Querying                   |
| • Live Cloud-Native GeoTIFF (COG) rendering via Tile Server                       |
| • Real-Time Weather Overlay & Satellite Orbit Tracking Layers                     |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
| PHASE 3: AUTOMATED AI INFERENCE & COMPUTER VISION (Q2 2027)                      |
| • On-Demand Satellite Image Segmentation (U-Net / Segment Anything Model for Geo) |
| • Automated Disaster Damage Triage (Building Destruction, Flood Inundation Maps) |
| • Historical Change Detection & Time-Series Deforestation / Urban Growth Slider   |
| • B2B / Government REST & GeoJSON Export API                                       |
+-----------------------------------------------------------------------------------+
```

---

## Non-Functional Requirements & Design Guidelines

### 1. Performance & Latency Metrics
- **Frame Rate:** Maintain $\ge 45$ FPS (target 60 FPS) during globe rotation and camera fly-to animations.
- **Initial Load Time (LCP):** $< 2.5$ seconds on standard 4G connections.
- **Interaction Latency:** Region selection drag responsiveness $< 16$ms.

### 2. Design System & Visual Aesthetics
- **Theme:** Dark Aero Space (`#050B14` base background, `#091320` glass panels, `#38BDF8` cyan accents, `#22C55E` system status greens).
- **Typography:** Modern clean sans-serif UI font paired with monospaced telemetry fonts for coordinates and system stats.
- **Contrast Ratios:** All UI overlay text must achieve WCAG AA contrast ratio ($\ge 4.5:1$) against variable dark satellite imagery.

### 3. Error Handling & Fallbacks
- **Missing Token Handling:** Soft warning indicator displayed in telemetry footer when `VITE_CESIUM_ION_ACCESS_TOKEN` is unconfigured, falling back gracefully to default tile imagery.
- **WebGL Context Loss:** Error boundary wrapper catching WebGL rendering errors and offering a 1-click engine restart option without losing application state.

---

*End of Product Requirements Document — TerraVue*
