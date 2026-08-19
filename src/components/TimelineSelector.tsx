import React, { useState } from 'react';
import { Calendar, ChevronRight, X, MapPin } from 'lucide-react';
import { AVAILABLE_YEARS } from '../data/historicalData';
import type { RegionAnalysisData } from '../utils/geographic';

interface TimelineSelectorProps {
  regionData: RegionAnalysisData;
  locationName?: string | null;
  onConfirm: (fromYear: number, toYear: number) => void;
  onBack: () => void;
  onClose: () => void;
}

export const TimelineSelector: React.FC<TimelineSelectorProps> = ({
  regionData,
  locationName,
  onConfirm,
  onBack,
  onClose,
}) => {
  const [fromYear, setFromYear] = useState<number>(2010);
  const [toYear, setToYear] = useState<number>(2025);

  const duration = toYear - fromYear;

  return (
    <div className="absolute top-16 right-3 z-20 w-80 md:w-[400px] bg-white/95 backdrop-blur-xl border border-white/80 rounded-sm shadow-[0_12px_40px_rgba(0,0,0,0.22)] overflow-hidden font-body text-xs select-none animate-in fade-in duration-200">

      {/* ── Header ── */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-white/95 border-b border-[#D2E4E6]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#0B7285] animate-pulse" />
          <span className="font-bold tracking-wider text-[#031519] text-xs uppercase font-display">Timeline Analysis</span>
        </div>
        <button
          onClick={onClose}
          className="text-[#3D5A60] hover:text-[#C4453B] transition-colors p-0.5 cursor-pointer"
          title="Close"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* ── Region Summary ── */}
      <div className="px-3.5 py-2.5 bg-[#F2F8F8] border-b border-[#D2E4E6]">
        <div className="text-[9px] text-[#5C7C82] uppercase tracking-widest mb-1 font-semibold font-mono">Region Locked</div>
        <div className="flex items-center gap-2">
          <MapPin className="w-3 h-3 text-[#0B7285] shrink-0" />
          <span className="text-[#10262B] font-semibold text-xs">
            {locationName ? (
              <span className="bg-[#B8752E] text-[#3D2610] px-1.5 py-0.5 rounded font-mono font-bold">{locationName.toUpperCase()}</span>
            ) : (
              'Custom Selected Region'
            )}
          </span>
        </div>
        <div className="text-[9px] text-[#5C7C82] mt-1 tracking-wider font-mono">
          {regionData.areaKm2.toFixed(2)} km²
          <span className="mx-1.5 text-[#D2E4E6]">·</span>
          {regionData.centerLat.toFixed(4)}°N, {regionData.centerLon.toFixed(4)}°E
        </div>
      </div>

      <div className="p-3.5 space-y-4 font-mono">

        {/* ── Question ── */}
        <div>
          <div className="text-[9px] text-[#5C7C82] uppercase tracking-widest mb-1 font-semibold">Temporal Analysis Window</div>
          <p className="text-[#10262B] font-semibold text-xs leading-relaxed font-body">
            What timeline would you like to analyze?
          </p>
        </div>

        {/* ── Year Pickers ── */}
        <div className="grid grid-cols-2 gap-3">
          {/* FROM */}
          <div>
            <div className="text-[9px] text-[#5C7C82] uppercase tracking-widest mb-1.5 font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5C7C82]" />
              FROM
            </div>
            <div className="space-y-1">
              {AVAILABLE_YEARS.filter((y) => y < toYear).map((y) => (
                <button
                  key={y}
                  onClick={() => setFromYear(y)}
                  className={`w-full px-3 py-1.5 rounded-sm text-xs font-semibold transition-all duration-150 cursor-pointer text-left border tracking-wider font-mono ${
                    fromYear === y
                      ? 'bg-[#0B7285] text-[#FFFFFF] border-[#0B7285] font-bold shadow-sm'
                      : 'bg-[#FFFFFF] text-[#5C7C82] border-[#D2E4E6] hover:border-[#0B7285]/40 hover:text-[#10262B] hover:bg-[#F2F8F8]'
                  }`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>

          {/* TO */}
          <div>
            <div className="text-[9px] text-[#5C7C82] uppercase tracking-widest mb-1.5 font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2F8F5B]" />
              TO
            </div>
            <div className="space-y-1">
              {AVAILABLE_YEARS.filter((y) => y > fromYear).map((y) => (
                <button
                  key={y}
                  onClick={() => setToYear(y)}
                  className={`w-full px-3 py-1.5 rounded-sm text-xs font-semibold transition-all duration-150 cursor-pointer text-left border tracking-wider font-mono ${
                    toYear === y
                      ? 'bg-[#2F8F5B] text-[#FFFFFF] border-[#2F8F5B] font-bold shadow-sm'
                      : 'bg-[#FFFFFF] text-[#5C7C82] border-[#D2E4E6] hover:border-[#2F8F5B]/40 hover:text-[#10262B] hover:bg-[#F2F8F8]'
                  }`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Duration Badge ── */}
        <div className="flex items-center justify-between bg-[#F2F8F8] px-3.5 py-2.5 rounded-sm border border-[#D2E4E6]">
          <span className="text-[9px] text-[#5C7C82] uppercase tracking-widest font-semibold font-mono">Analysis Window</span>
          <div className="text-right font-mono">
            <div className="text-[#0B7285] font-bold text-xs tracking-widest">
              {fromYear} → {toYear}
            </div>
            <div className="text-[9px] text-[#5C7C82] mt-0.5 tracking-wider">
              {duration} YEAR CHANGE ANALYSIS
            </div>
          </div>
        </div>

        {/* ── Actions ── */}
        <div className="flex gap-2 pt-1 font-mono">
          <button
            onClick={onBack}
            className="px-3.5 py-2 bg-[#FFFFFF] hover:bg-[#F2F8F8] border border-[#D2E4E6] text-[#5C7C82] hover:text-[#10262B] rounded-sm transition-all duration-150 text-xs font-semibold cursor-pointer tracking-wider"
          >
            BACK
          </button>
          <button
            id="confirm-timeline-btn"
            onClick={() => onConfirm(fromYear, toYear)}
            className="flex-1 flex items-center justify-center gap-2 bg-[#0B7285] hover:bg-[#0B7285]/90 text-[#FFFFFF] font-semibold py-2 px-3 rounded-sm transition-all duration-150 cursor-pointer text-xs tracking-widest uppercase shadow-sm"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>ANALYZE {duration} YEARS</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
