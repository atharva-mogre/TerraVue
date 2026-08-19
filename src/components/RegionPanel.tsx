import React from 'react';
import type { RegionAnalysisData } from '../utils/geographic';
import { Play, X, ShieldCheck, MapPin, Clock } from 'lucide-react';

interface RegionPanelProps {
  regionData: RegionAnalysisData | null;
  onClearRegion: () => void;
  onStartAnalysis: () => void;
  onStartHistoricalAnalysis: () => void;
  locationName?: string | null;
}

export const RegionPanel: React.FC<RegionPanelProps> = ({
  regionData,
  onClearRegion,
  onStartAnalysis,
  onStartHistoricalAnalysis,
  locationName,
}) => {
  if (!regionData) return null;

  return (
    <div className="absolute top-16 right-3 z-20 w-80 md:w-96 bg-white/95 backdrop-blur-xl border border-white/80 rounded-sm shadow-[0_12px_40px_rgba(0,0,0,0.22)] overflow-hidden font-body text-xs select-none animate-in fade-in duration-150">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-white/95 border-b border-[#D2E4E6]">
        <div className="flex items-center gap-2 font-display">
          <span className="w-2 h-2 rounded-full bg-[#0B7285] animate-pulse" />
          <span className="font-bold tracking-wider text-[#031519] text-xs uppercase">TARGET REGION LOCKED</span>
        </div>
        <button
          id="clear-region-btn"
          onClick={onClearRegion}
          className="text-[#3D5A60] hover:text-[#C4453B] transition-colors p-0.5 cursor-pointer"
          title="Clear selected region"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* Region Content */}
      <div className="p-3.5 space-y-3 font-mono">
        {locationName && (
          <div className="flex items-center gap-2 text-[#3D2610] bg-[#B8752E] px-2.5 py-1.5 rounded-sm border border-[#B8752E] text-xs font-bold font-mono">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#3D2610]" />
            <span className="truncate tracking-wider">LOCATION: {locationName.toUpperCase()}</span>
          </div>
        )}

        {/* Coordinates Grid */}
        <div className="grid grid-cols-2 gap-2.5 bg-[#F2F8F8] p-2.5 rounded-sm border border-[#D2E4E6]">
          <div>
            <span className="text-[9px] text-[#5C7C82] block uppercase tracking-widest mb-0.5 font-mono">CENTER LAT</span>
            <span className="text-xs font-bold text-[#10262B] font-mono">
              {regionData.centerLat.toFixed(4)}° N
            </span>
          </div>
          <div>
            <span className="text-[9px] text-[#5C7C82] block uppercase tracking-widest mb-0.5 font-mono">CENTER LON</span>
            <span className="text-xs font-bold text-[#10262B] font-mono">
              {regionData.centerLon.toFixed(4)}° E
            </span>
          </div>
        </div>

        {/* Bounding Area & Extents */}
        <div className="bg-[#F2F8F8] p-2.5 rounded-sm border border-[#D2E4E6] space-y-2 font-mono">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-[#5C7C82] uppercase tracking-widest">SURFACE AREA</span>
            <span className="text-xs font-bold text-[#0B7285]">
              {regionData.areaKm2.toFixed(2)} km²
            </span>
          </div>
          <div className="w-full h-px bg-[#D2E4E6]" />
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-[#5C7C82] uppercase tracking-widest">EXTENTS (W × H)</span>
            <span className="text-xs font-semibold text-[#10262B]">
              {regionData.widthKm.toFixed(1)} km × {regionData.heightKm.toFixed(1)} km
            </span>
          </div>
        </div>

        {/* Formatted Bounds */}
        <div className="text-[9px] text-[#5C7C82] bg-[#F2F8F8] px-2.5 py-1.5 rounded-sm border border-[#D2E4E6] truncate font-mono tracking-wider">
          {regionData.formattedBounds}
        </div>

        {/* Status Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-[#2F8F5B]/10 border border-[#2F8F5B]/25 text-[#2F8F5B] text-[10px] font-mono">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span className="font-bold tracking-wider">STATUS: READY FOR ANALYSIS</span>
        </div>

        {/* Primary CTA — Historical Analysis */}
        <button
          id="analyze-history-btn"
          onClick={onStartHistoricalAnalysis}
          className="w-full flex items-center justify-center gap-2 bg-[#0B7285] hover:bg-[#0B7285]/90 text-[#FFFFFF] font-semibold py-2 px-3 rounded-sm transition-all duration-150 cursor-pointer text-xs tracking-widest uppercase font-mono shadow-sm"
        >
          <Clock className="w-3.5 h-3.5" />
          <span>ANALYZE HISTORICAL CHANGE</span>
        </button>

        {/* Secondary CTA — Current State Analysis */}
        <button
          id="analyze-region-btn"
          onClick={onStartAnalysis}
          className="w-full flex items-center justify-center gap-2 bg-[#FFFFFF] hover:bg-[#F2F8F8] border border-[#D2E4E6] text-[#5C7C82] hover:text-[#10262B] font-semibold py-1.5 px-3 rounded-sm transition-all duration-150 cursor-pointer text-xs tracking-widest uppercase font-mono"
        >
          <Play className="w-3 h-3" />
          <span>ANALYZE CURRENT STATE</span>
        </button>
      </div>
    </div>
  );
};
