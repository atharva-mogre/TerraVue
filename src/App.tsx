import React, { useState, useEffect, useCallback } from 'react';
import { CesiumGlobe } from './components/CesiumGlobe';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { RegionPanel } from './components/RegionPanel';
import { AnalysisPanel } from './components/AnalysisPanel';
import { LayerControl } from './components/LayerControl';
import { TimelineSelector } from './components/TimelineSelector';
import { HistoricalPanel } from './components/HistoricalPanel';
import type { DemoLocation } from './data/demoLocations';
import type { RegionAnalysisData } from './utils/geographic';
import { calculateRegionData } from './utils/geographic';
import { getHistoricalDataset, CAMPUS_BBOXES } from './data/historicalData';
import * as Cesium from 'cesium';

// ---------------------------------------------------------------------------
// UI State Machine
// ---------------------------------------------------------------------------
type AppMode =
  | 'idle'
  | 'region_summary'
  | 'timeline'
  | 'historical'
  | 'analysis';

export const App: React.FC = () => {
  const [viewer, setViewer] = useState<Cesium.Viewer | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<DemoLocation | null>(null);
  const [detectedLocationName, setDetectedLocationName] = useState<string | null>(null);

  // Region Selection
  const [isSelectingRegion, setIsSelectingRegion] = useState<boolean>(false);
  const [regionData, setRegionData] = useState<RegionAnalysisData | null>(null);

  // Mode state machine
  const [mode, setMode] = useState<AppMode>('idle');
  const [historicalFrom, setHistoricalFrom] = useState<number>(2010);
  const [historicalTo, setHistoricalTo]   = useState<number>(2025);

  // Layer Controls
  const [terrainEnabled, setTerrainEnabled]   = useState<boolean>(false);
  const [lightingEnabled, setLightingEnabled] = useState<boolean>(true);

  const tokenConfigured = Boolean(import.meta.env.VITE_CESIUM_ION_ACCESS_TOKEN);

  // ------------------------------------------------------------------
  // Camera helpers
  // ------------------------------------------------------------------
  const handleResetView = useCallback(() => {
    if (!viewer || viewer.isDestroyed()) return;
    setSelectedLocation(null);
    setDetectedLocationName(null);
    setRegionData(null);
    setMode('idle');
    setIsSelectingRegion(false);
    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(78.9629, 20.5937, 16_000_000),
      orientation: {
        heading: Cesium.Math.toRadians(0),
        pitch: Cesium.Math.toRadians(-70),
        roll: 0,
      },
      duration: 2.5,
      easingFunction: Cesium.EasingFunction.QUINTIC_IN_OUT,
    });
  }, [viewer]);

  // ------------------------------------------------------------------
  // Keyboard shortcuts
  // ------------------------------------------------------------------
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSelectingRegion(false);
        setMode((prev) => {
          if (prev === 'analysis' || prev === 'historical') return 'region_summary';
          if (prev === 'timeline') return 'region_summary';
          if (prev === 'region_summary') return 'idle';
          return prev;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // ------------------------------------------------------------------
  // Clear all state when region is cleared
  // ------------------------------------------------------------------
  const handleClearRegion = () => {
    setRegionData(null);
    setMode('idle');
    setIsSelectingRegion(false);
    setDetectedLocationName(null);
  };

  /** Resolved display name — prefer selectedLocation.name, then detectedLocationName */
  const resolvedLocationName = selectedLocation?.name ?? detectedLocationName ?? null;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#F2F8F8] font-body antialiased text-[#10262B]">

      {/* 3D Cesium Engine Container */}
      <CesiumGlobe
        onViewerReady={(v) => setViewer(v)}
        onPointerMove={(lat, lon) => setCoords({ lat, lon })}
        selectedLocation={selectedLocation}
        isSelectingRegion={isSelectingRegion}
        onRegionSelected={(data) => {
          setRegionData(data);
          setIsSelectingRegion(false);

          // Auto-detect location name from region coordinates if not explicitly set
          if (!selectedLocation) {
            const dataset = getHistoricalDataset(null, data.centerLat, data.centerLon);
            if (dataset) {
              setDetectedLocationName(dataset.location);
            }
          }

          setMode('region_summary');
        }}
        regionData={regionData}
        terrainEnabled={terrainEnabled}
        lightingEnabled={lightingEnabled}
      />

      {/* Header Overlay Navigation */}
      <Header
        onResetView={handleResetView}
        isSelectionActive={isSelectingRegion}
        onToggleSelection={() => {
          setIsSelectingRegion(!isSelectingRegion);
          setMode('idle');
        }}
        selectedLocationName={resolvedLocationName}
      />

      {/* Location Search Bar */}
      <SearchBar
        onSelectLocation={(loc) => {
          setSelectedLocation(loc);
          setDetectedLocationName(null);

          // Auto-lock region and open dialogue box for preset campuses!
          const campusBbox = CAMPUS_BBOXES[loc.id];
          if (campusBbox) {
            const region = calculateRegionData(campusBbox);
            setRegionData(region);
            setHistoricalFrom(2010);
            setHistoricalTo(2025);
            setMode('timeline');
          } else {
            setRegionData(null);
            setMode('idle');
          }
        }}
        currentLocation={selectedLocation}
        onClearLocation={() => {
          setSelectedLocation(null);
          setRegionData(null);
          setMode('idle');
        }}
      />

      {/* Region Selection Banner (while drawing bbox) */}
      {isSelectingRegion && !regionData && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20 bg-white/95 border-2 border-[#0B7285] text-[#031519] px-5 py-2.5 rounded-sm shadow-[0_8px_32px_rgba(0,0,0,0.25)] text-xs flex items-center gap-3 font-mono select-none backdrop-blur-xl">
          <div className="w-2.5 h-2.5 rounded-full bg-[#0B7285] animate-ping" />
          <span className="tracking-widest font-bold text-[#0B7285] text-sm">SELECT REGION</span>
          <span className="text-[#3D5A60] tracking-wider font-semibold">CLICK &amp; DRAG CURSOR ON GLOBE TO BOUND TARGET</span>
          <button
            onClick={() => setIsSelectingRegion(false)}
            className="ml-2 text-[#C4453B] hover:text-[#901F18] text-[10px] uppercase transition-colors font-bold cursor-pointer tracking-wider border border-[#C4453B]/30 px-1.5 py-0.5 rounded bg-[#C4453B]/10"
          >
            CANCEL (ESC)
          </button>
        </div>
      )}

      {/* ── STATE MACHINE ── */}

      {/* REGION SUMMARY — shown after region drawn, before choosing action */}
      {regionData && mode === 'region_summary' && (
        <RegionPanel
          regionData={regionData}
          onClearRegion={handleClearRegion}
          onStartAnalysis={() => setMode('analysis')}
          onStartHistoricalAnalysis={() => setMode('timeline')}
          locationName={resolvedLocationName}
        />
      )}

      {/* TIMELINE SELECTOR — choose from/to years */}
      {regionData && mode === 'timeline' && (
        <TimelineSelector
          regionData={regionData}
          locationName={resolvedLocationName}
          onConfirm={(from, to) => {
            setHistoricalFrom(from);
            setHistoricalTo(to);
            setMode('historical');
          }}
          onBack={() => setMode('region_summary')}
          onClose={handleClearRegion}
        />
      )}

      {/* HISTORICAL PANEL — full intelligence dashboard */}
      {regionData && mode === 'historical' && (
        <HistoricalPanel
          regionData={regionData}
          locationName={resolvedLocationName}
          fromYear={historicalFrom}
          toYear={historicalTo}
          onClose={() => setMode('region_summary')}
          onViewCurrentAnalysis={() => setMode('analysis')}
        />
      )}

      {/* ANALYSIS PANEL — existing current-state analysis */}
      {regionData && mode === 'analysis' && (
        <AnalysisPanel
          regionData={regionData}
          locationName={resolvedLocationName}
          onClose={() => setMode('region_summary')}
        />
      )}

      {/* Map Layers Control */}
      <LayerControl
        terrainEnabled={terrainEnabled}
        onToggleTerrain={() => setTerrainEnabled(!terrainEnabled)}
        lightingEnabled={lightingEnabled}
        onToggleLighting={() => setLightingEnabled(!lightingEnabled)}
      />

      {/* Access Token Warning */}
      {!tokenConfigured && (
        <div className="absolute bottom-10 right-3 z-20 bg-white/95 backdrop-blur-xl border border-[#B8752E]/40 text-[#10262B] px-3.5 py-1.5 rounded-md text-[10px] flex items-center gap-2 shadow-md font-mono">
          <span className="text-[#B8752E] font-bold">⚠</span>
          <span className="text-[#5C7C82] font-semibold tracking-wider">ION TOKEN UNCONFIGURED — USING DEFAULT IMAGERY</span>
        </div>
      )}

      {/* Coordinate & System Telemetry Status Bar */}
      <footer className="absolute bottom-2 left-3 right-3 flex items-center justify-between z-10 pointer-events-none font-mono text-[10px] select-none">
        <div className="bg-white/95 backdrop-blur-xl px-3.5 py-1.5 rounded-md border border-[#D2E4E6] text-[#5C7C82] pointer-events-auto flex items-center gap-3 shadow-md">
          {coords ? (
            <span>
              LAT: <strong className="text-[#0B7285] font-bold text-xs">{coords.lat.toFixed(4)}°</strong>
              <span className="text-[#D2E4E6] mx-1.5">|</span>
              LON: <strong className="text-[#0B7285] font-bold text-xs">{coords.lon.toFixed(4)}°</strong>
            </span>
          ) : (
            <span className="tracking-wider font-bold text-[#10262B]">CURSOR TELEMETRY: READY</span>
          )}
          {selectedLocation && (
            <>
              <span className="text-[#D2E4E6]">|</span>
              <span className="text-white bg-[#B8752E] px-1.5 py-0.2 rounded font-bold tracking-wider uppercase shadow-sm">TARGET: {resolvedLocationName?.toUpperCase()}</span>
            </>
          )}
        </div>

        <div className="bg-white/95 backdrop-blur-xl px-3.5 py-1.5 rounded-md border border-[#D2E4E6] text-[#5C7C82] pointer-events-auto flex items-center gap-2 shadow-md">
          <span className="tracking-wider font-bold">ENGINE:</span>
          <span className="text-[#10262B] font-bold tracking-wider">CESIUMJS 1.144</span>
          <span className="w-2 h-2 rounded-full bg-[#2F8F5B]" />
        </div>
      </footer>
    </div>
  );
};

export default App;
