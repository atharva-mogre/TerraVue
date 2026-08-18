import React from 'react';
import type { RegionAnalysisData } from '../utils/geographic';
import { Play, X, ShieldCheck, MapPin } from 'lucide-react';

interface RegionPanelProps {
  regionData: RegionAnalysisData | null;
  onClearRegion: () => void;
  onStartAnalysis: () => void;
  locationName?: string | null;
}

export const RegionPanel: React.FC<RegionPanelProps> = ({
  regionData,
  onClearRegion,
  onStartAnalysis,
  locationName,
}) => {
  if (!regionData) return null;

  return (
    <div className="absolute top-16 right-3 z-20 w-80 md:w-96 bg-[#091320]/95 backdrop-blur-xl border border-[#1B2A3E] rounded-sm shadow-2xl overflow-hidden font-mono text-xs select-none animate-in fade-in duration-150">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#060D17]/90 border-b border-[#1B2A3E]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
          <span className="font-bold tracking-wider text-[#F1F5F9] text-xs">TARGET REGION LOCKED</span>
        </div>
        <button
          id="clear-region-btn"
          onClick={onClearRegion}
          className="text-[#64748B] hover:text-[#EF4444] transition-colors p-0.5 cursor-pointer"
          title="Clear selected region"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Region Content */}
      <div className="p-3 space-y-3 font-mono">
        {locationName && (
          <div className="flex items-center gap-2 text-[#38BDF8] bg-[#38BDF8]/10 px-2.5 py-1.5 rounded-sm border border-[#38BDF8]/20 text-xs">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="font-semibold truncate">LOCATION: {locationName.toUpperCase()}</span>
          </div>
        )}

        {/* Coordinates Grid */}
        <div className="grid grid-cols-2 gap-2 bg-[#060D17]/70 p-2 rounded-sm border border-[#1B2A3E]">
          <div>
            <span className="text-[9px] text-[#64748B] block uppercase tracking-wider">CENTER LAT</span>
            <span className="text-xs font-semibold text-[#F1F5F9]">
              {regionData.centerLat.toFixed(4)}° N
            </span>
          </div>
          <div>
            <span className="text-[9px] text-[#64748B] block uppercase tracking-wider">CENTER LON</span>
            <span className="text-xs font-semibold text-[#F1F5F9]">
              {regionData.centerLon.toFixed(4)}° E
            </span>
          </div>
        </div>

        {/* Bounding Area & Extents */}
        <div className="bg-[#060D17]/70 p-2 rounded-sm border border-[#1B2A3E] space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-[#64748B] uppercase tracking-wider">SURFACE AREA</span>
            <span className="text-xs font-bold text-[#38BDF8]">
              {regionData.areaKm2.toFixed(2)} km²
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-[#64748B] uppercase tracking-wider">EXTENTS (W × H)</span>
            <span className="text-xs text-[#CBD5E1]">
              {regionData.widthKm.toFixed(1)} km × {regionData.heightKm.toFixed(1)} km
            </span>
          </div>
        </div>

        {/* Formatted Bounds */}
        <div className="text-[9px] text-[#94A3B8] bg-[#060D17]/50 px-2 py-1 rounded-sm border border-[#1B2A3E] truncate">
          {regionData.formattedBounds}
        </div>

        {/* Status Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#22C55E]/10 border border-[#22C55E]/20 text-[#22C55E] text-[10px]">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span className="font-semibold tracking-wide">STATUS: READY FOR ANALYSIS</span>
        </div>

        {/* Action Button */}
        <button
          id="analyze-region-btn"
          onClick={onStartAnalysis}
          className="w-full flex items-center justify-center gap-2 bg-[#38BDF8] hover:bg-[#0284C7] text-[#050B14] font-bold py-2 px-3 rounded-sm transition-colors cursor-pointer text-xs tracking-wider uppercase font-mono shadow-md"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>ANALYZE REGION</span>
        </button>
      </div>
    </div>
  );
};
