import React, { useState, useEffect } from 'react';
import { CesiumGlobe } from './components/CesiumGlobe';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { RegionPanel } from './components/RegionPanel';
import { AnalysisPanel } from './components/AnalysisPanel';
import { LayerControl } from './components/LayerControl';
import type { DemoLocation } from './data/demoLocations';
import type { RegionAnalysisData } from './utils/geographic';
import * as Cesium from 'cesium';

export const App: React.FC = () => {
  const [viewer, setViewer] = useState<Cesium.Viewer | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<DemoLocation | null>(null);

  // Region Selection State
  const [isSelectingRegion, setIsSelectingRegion] = useState<boolean>(false);
  const [regionData, setRegionData] = useState<RegionAnalysisData | null>(null);
  const [showAnalysis, setShowAnalysis] = useState<boolean>(false);

  // Layer Controls State
  const [terrainEnabled, setTerrainEnabled] = useState<boolean>(false);
  const [lightingEnabled, setLightingEnabled] = useState<boolean>(true);

  const tokenConfigured = Boolean(import.meta.env.VITE_CESIUM_ION_ACCESS_TOKEN);

  // Handle Reset View to initial angled globe camera
  const handleResetView = () => {
    if (!viewer || viewer.isDestroyed()) return;
    setSelectedLocation(null);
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
  };

  // Keyboard Navigation Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSelectingRegion(false);
        setShowAnalysis(false);
      }
      if (e.key.toLowerCase() === 'r' && !e.ctrlKey && !e.metaKey && !e.target) {
        handleResetView();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewer]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#050B14] font-sans antialiased text-[#F8FAFC]">
      {/* 3D Cesium Engine Container */}
      <CesiumGlobe
        onViewerReady={(v) => setViewer(v)}
        onPointerMove={(lat, lon) => setCoords({ lat, lon })}
        selectedLocation={selectedLocation}
        isSelectingRegion={isSelectingRegion}
        onRegionSelected={(data) => {
          setRegionData(data);
          setIsSelectingRegion(false);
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
          setShowAnalysis(false);
        }}
        selectedLocationName={selectedLocation?.name}
      />

      {/* Location Search Bar */}
      <SearchBar
        onSelectLocation={(loc) => {
          setSelectedLocation(loc);
          setShowAnalysis(false);
        }}
        currentLocation={selectedLocation}
        onClearLocation={() => setSelectedLocation(null)}
      />

      {/* Region Selection Drawer Prompt */}
      {isSelectingRegion && !regionData && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20 bg-[#091320]/95 border border-[#38BDF8]/60 text-[#F1F5F9] px-4 py-2 rounded-sm shadow-2xl text-xs flex items-center gap-3 font-mono select-none">
          <div className="w-2 h-2 rounded-full bg-[#38BDF8] animate-ping" />
          <span className="tracking-wider">SELECT REGION: CLICK & DRAG CURSOR ON GLOBE TO BOUND TARGET</span>
          <button
            onClick={() => setIsSelectingRegion(false)}
            className="ml-2 text-[#64748B] hover:text-[#EF4444] text-[10px] uppercase transition-colors"
          >
            CANCEL (ESC)
          </button>
        </div>
      )}

      {/* Selected Region Information Panel */}
      {regionData && !showAnalysis && (
        <RegionPanel
          regionData={regionData}
          onClearRegion={() => {
            setRegionData(null);
            setShowAnalysis(false);
          }}
          onStartAnalysis={() => setShowAnalysis(true)}
          locationName={selectedLocation?.name}
        />
      )}

      {/* Conceptual GeoAI Analysis Pipeline Modal */}
      {showAnalysis && regionData && (
        <AnalysisPanel
          regionData={regionData}
          locationName={selectedLocation?.name}
          onClose={() => setShowAnalysis(false)}
        />
      )}

      {/* Map Layers Control */}
      <LayerControl
        terrainEnabled={terrainEnabled}
        onToggleTerrain={() => setTerrainEnabled(!terrainEnabled)}
        lightingEnabled={lightingEnabled}
        onToggleLighting={() => setLightingEnabled(!lightingEnabled)}
      />

      {/* Access Token Warning (Only if environment variable is missing) */}
      {!tokenConfigured && (
        <div className="absolute bottom-10 right-3 z-20 bg-[#091320]/95 border border-[#F59E0B]/40 text-[#F1F5F9] px-3 py-1.5 rounded-sm text-[10px] flex items-center gap-2 shadow-xl font-mono">
          <span className="text-[#F59E0B]">⚠️</span>
          <span>ION TOKEN UNCONFIGURED — USING DEFAULT IMAGERY</span>
        </div>
      )}

      {/* Coordinate & System Telemetry Status Bar */}
      <footer className="absolute bottom-2 left-3 right-3 flex items-center justify-between z-10 pointer-events-none font-mono text-[10px] select-none">
        <div className="bg-[#091320]/90 backdrop-blur-md px-3 py-1 rounded-sm border border-[#1B2A3E] text-[#64748B] pointer-events-auto flex items-center gap-3 shadow-lg">
          {coords ? (
            <span>
              LAT: <strong className="text-[#38BDF8] font-semibold">{coords.lat.toFixed(4)}° N</strong> | LON:{' '}
              <strong className="text-[#38BDF8] font-semibold">{coords.lon.toFixed(4)}° E</strong>
            </span>
          ) : (
            <span>CURSOR TELEMETRY: READY</span>
          )}
          {selectedLocation && (
            <>
              <span className="text-[#1B2A3E]">|</span>
              <span className="text-[#CBD5E1]">TARGET: {selectedLocation.name.toUpperCase()}</span>
            </>
          )}
        </div>

        <div className="bg-[#091320]/90 backdrop-blur-md px-3 py-1 rounded-sm border border-[#1B2A3E] text-[#64748B] pointer-events-auto flex items-center gap-2 shadow-lg">
          <span>ENGINE:</span>
          <span className="text-[#CBD5E1] font-semibold">CESIUMJS 1.144</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
        </div>
      </footer>
    </div>
  );
};

export default App;
