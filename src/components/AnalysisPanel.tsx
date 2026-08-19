import React from 'react';
import type { RegionAnalysisData } from '../utils/geographic';
import { X, AlertCircle, BarChart3, Sparkles, Download } from 'lucide-react';

interface AnalysisPanelProps {
  regionData: RegionAnalysisData;
  locationName?: string | null;
  onClose: () => void;
}

export const AnalysisPanel: React.FC<AnalysisPanelProps> = ({
  regionData,
  locationName,
  onClose,
}) => {
  return (
    <div className="absolute top-16 right-3 z-30 w-80 md:w-[420px] bg-white/95 backdrop-blur-xl border border-white/80 rounded-sm shadow-[0_12px_40px_rgba(0,0,0,0.22)] overflow-hidden font-body text-xs select-none animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-white/95 border-b border-[#D2E4E6]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0B7285] animate-pulse" />
          <div>
            <span className="font-bold tracking-wider text-[#031519] text-xs block uppercase font-display">TERRAVUE ANALYSIS ENGINE</span>
            <span className="text-[9px] text-[#3D5A60] font-mono font-semibold mt-0.5">ESTIMATED REGION: {regionData.areaKm2.toFixed(1)} km²</span>
          </div>
        </div>
        <button
          id="close-analysis-btn"
          onClick={onClose}
          className="text-[#3D5A60] hover:text-[#C4453B] p-0.5 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* Prototype Disclosure Banner — outline only chip style per p3.md */}
      <div className="px-3.5 py-1.5 bg-[#FFFFFF] border-b border-[#D2E4E6] flex items-center gap-2 text-[#5C7C82] text-[10px] font-mono">
        <AlertCircle className="w-3.5 h-3.5 shrink-0 text-[#0B7285]" />
        <span className="font-semibold tracking-wider text-[#10262B]">PROTOTYPE PIPELINE — Simulated Neural Inference</span>
      </div>

      <div className="p-3.5 space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto font-mono">
        {/* Conceptual Change Detection Metrics Preview */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#10262B] font-display">
            <BarChart3 className="w-3.5 h-3.5 text-[#0B7285]" />
            <span>SIMULATED GEOSPATIAL INTELLIGENCE PARAMETERS</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[#F2F8F8] p-2.5 rounded-sm border border-[#D2E4E6]">
              <span className="text-[9px] text-[#5C7C82] block uppercase tracking-widest mb-1">SURFACE CHANGE</span>
              <span className="text-xs font-bold text-[#2F8F5B] font-mono">+4.2%</span>
              <span className="text-[9px] text-[#5C7C82] block mt-0.5 font-body">Vegetation to built-up</span>
            </div>

            <div className="bg-[#F2F8F8] p-2.5 rounded-sm border border-[#D2E4E6]">
              <span className="text-[9px] text-[#5C7C82] block uppercase tracking-widest mb-1">NDVI VEGETATION</span>
              <span className="text-xs font-bold text-[#2F8F5B] font-mono">0.64 (MODERATE)</span>
              <span className="text-[9px] text-[#5C7C82] block mt-0.5 font-body">Seasonal canopy shift</span>
            </div>

            <div className="bg-[#F2F8F8] p-2.5 rounded-sm border border-[#D2E4E6]">
              <span className="text-[9px] text-[#5C7C82] block uppercase tracking-widest mb-1">INFRASTRUCTURE</span>
              <span className="text-xs font-bold text-[#10262B] font-mono">HIGH CANOPY</span>
              <span className="text-[9px] text-[#5C7C82] block mt-0.5 font-body">Urban expansion delta</span>
            </div>

            <div className="bg-[#F2F8F8] p-2.5 rounded-sm border border-[#D2E4E6]">
              <span className="text-[9px] text-[#5C7C82] block uppercase tracking-widest mb-1">RISK CLASS</span>
              <span className="text-xs font-bold text-[#B8752E] font-mono">MONITORED</span>
              <span className="text-[9px] text-[#5C7C82] block mt-0.5 font-body">Coastal runoff zone</span>
            </div>
          </div>

          <div className="p-2.5 rounded-sm bg-[#F2F8F8] border border-[#D2E4E6] text-[10px] text-[#5C7C82] space-y-1.5 font-mono">
            <div className="flex items-center gap-1.5 text-[#10262B] font-semibold font-display">
              <Sparkles className="w-3.5 h-3.5 text-[#0B7285]" />
              <span>Next Architecture Phase</span>
            </div>
            <p className="text-[9px] text-[#5C7C82] leading-relaxed font-body">
              Connect Sentinel STAC API, PyTorch U-Net land cover inference server, and PostGIS geo-temporal database for live satellite delta analysis.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center gap-2 pt-2.5 border-t border-[#D2E4E6] font-mono">
          <button
            id="export-geojson-btn"
            onClick={() => {
              const geojson = {
                type: 'Feature',
                geometry: {
                  type: 'Polygon',
                  coordinates: [
                    [
                      [regionData.bbox.west, regionData.bbox.south],
                      [regionData.bbox.east, regionData.bbox.south],
                      [regionData.bbox.east, regionData.bbox.north],
                      [regionData.bbox.west, regionData.bbox.north],
                      [regionData.bbox.west, regionData.bbox.south],
                    ],
                  ],
                },
                properties: {
                  location: locationName || 'Custom Selected Bounding Box',
                  areaKm2: regionData.areaKm2,
                  timestamp: new Date().toISOString(),
                },
              };
              const blob = new Blob([JSON.stringify(geojson, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `TerraVue_Region_${locationName || 'Bounds'}.geojson`;
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="flex-1 flex items-center justify-center gap-1.5 bg-[#0B7285] hover:bg-[#0B7285]/90 border border-[#0B7285] text-[#FFFFFF] py-2 px-3 rounded-sm transition-all duration-150 text-xs font-mono cursor-pointer font-semibold tracking-wide shadow-sm"
          >
            <Download className="w-3.5 h-3.5 text-[#FFFFFF]" />
            <span>EXPORT GEOJSON</span>
          </button>
          <button
            id="analysis-close-btn"
            onClick={onClose}
            className="bg-[#FFFFFF] hover:bg-[#F2F8F8] border border-[#D2E4E6] text-[#5C7C82] hover:text-[#10262B] py-2 px-3 rounded-sm transition-all duration-150 text-xs font-mono cursor-pointer font-semibold"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
