import React, { useState } from 'react';
import { Calendar, ChevronRight, X, MapPin } from 'lucide-react';
import { AVAILABLE_YEARS } from '../data/historicalData';
import type { RegionAnalysisData } from '../utils/geographic';

// Design tokens (shared with the rest of the app)
const ACCENT      = '#0B7285';   // cyan — primary brand
const ACCENT_FILL = '#EBF6F8';   // light cyan fill for selected FROM
const AMBER       = '#F0A93B';   // amber highlight — shared "selected" token
const AMBER_DARK  = '#7A4A10';   // dark amber text on amber bg
const AMBER_FILL  = '#FEF3DC';   // light amber fill for selected TO
const MUTED       = '#5C7C82';
const BORDER      = '#D2E4E6';
const SURFACE     = '#F2F8F8';

interface TimelineSelectorProps {
  regionData: RegionAnalysisData;
  locationName?: string | null;
  onConfirm: (fromYear: number, toYear: number) => void;
  onBack: () => void;
  onClose: () => void;
}

/** All 6 years shown in every column; invalid options are disabled, not hidden. */
const ALL_YEARS = [2000, 2005, 2010, 2015, 2020, 2025];

export const TimelineSelector: React.FC<TimelineSelectorProps> = ({
  regionData,
  locationName,
  onConfirm,
  onBack,
  onClose,
}) => {
  const [fromYear, setFromYear] = useState<number>(2010);
  const [toYear,   setToYear]   = useState<number>(2025);

  const duration = toYear - fromYear;

  return (
    <div className="absolute top-16 right-3 z-20 w-80 md:w-[400px] bg-white/95 backdrop-blur-xl border border-white/80 rounded-sm shadow-[0_12px_40px_rgba(0,0,0,0.22)] overflow-hidden font-body text-xs select-none animate-in fade-in duration-200">

      {/* ── Header ── */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/95 border-b border-[#D2E4E6]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#0B7285] animate-pulse" />
          <span className="font-bold tracking-wider text-[#031519] text-xs uppercase font-display">
            Timeline Analysis
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-[#3D5A60] hover:text-[#C4453B] transition-colors p-0.5 cursor-pointer"
          title="Close"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* ── Body ── */}
      <div className="p-4 space-y-4 font-mono">

        {/* ── 1. Region badge — amber shared token ── */}
        <div className="flex items-start gap-2 bg-[#F2F8F8] border border-[#D2E4E6] rounded-sm px-3 py-2.5">
          <MapPin className="w-3.5 h-3.5 text-[#0B7285] shrink-0 mt-0.5" />
          <div>
            <div className="text-[9px] text-[#5C7C82] uppercase tracking-widest mb-1 font-semibold">
              Region Locked
            </div>
            <div className="text-xs text-[#10262B] font-semibold">
              {locationName ? (
                /* amber = same "active selection" token used for map chips */
                <span
                  className="px-1.5 py-0.5 rounded font-mono font-bold text-[11px]"
                  style={{ background: AMBER_FILL, color: AMBER_DARK, border: `1px solid ${AMBER}` }}
                >
                  {locationName.toUpperCase()}
                </span>
              ) : (
                'Custom Selected Region'
              )}
            </div>
            <div className="text-[9px] text-[#5C7C82] mt-1 tracking-wider">
              {regionData.areaKm2.toFixed(2)} km²
              <span className="mx-1.5 text-[#D2E4E6]">·</span>
              {regionData.centerLat.toFixed(4)}°N, {regionData.centerLon.toFixed(4)}°E
            </div>
          </div>
        </div>

        {/* ── 2. Temporal header + question ── */}
        <div>
          <div className="text-[9px] text-[#5C7C82] uppercase tracking-widest mb-1 font-semibold">
            Temporal Analysis Window
          </div>
          <p className="text-[#10262B] font-semibold text-xs leading-relaxed font-body">
            What timeline would you like to analyze?
          </p>
        </div>

        {/* ── 3. Year pickers — equal 6-option columns ── */}
        <div className="grid grid-cols-2 gap-3">

          {/* FROM column */}
          <div>
            {/* Label: no teal dot, muted text */}
            <div
              className="text-[9px] uppercase tracking-widest mb-2 font-semibold"
              style={{ color: MUTED }}
            >
              FROM
            </div>
            <div className="space-y-1">
              {ALL_YEARS.map((y) => {
                const isSelected  = fromYear === y;
                const isDisabled  = y >= toYear;           // FROM must be < TO
                return (
                  <button
                    key={y}
                    onClick={() => !isDisabled && setFromYear(y)}
                    disabled={isDisabled}
                    className={`w-full px-3 py-1.5 rounded-sm text-xs font-semibold transition-all duration-150 text-left border tracking-wider font-mono ${
                      isDisabled
                        ? 'cursor-not-allowed opacity-35 bg-white text-[#5C7C82] border-[#D2E4E6]'
                        : isSelected
                        ? 'cursor-pointer font-bold shadow-sm'
                        : 'cursor-pointer bg-white text-[#5C7C82] border-[#D2E4E6] hover:border-[#0B7285]/40 hover:text-[#10262B] hover:bg-[#F2F8F8]'
                    }`}
                    style={isSelected && !isDisabled ? {
                      background: ACCENT_FILL,
                      color: ACCENT,
                      borderColor: ACCENT,
                    } : {}}
                  >
                    {y}
                  </button>
                );
              })}
            </div>
          </div>

          {/* TO column */}
          <div>
            <div
              className="text-[9px] uppercase tracking-widest mb-2 font-semibold"
              style={{ color: MUTED }}
            >
              TO
            </div>
            <div className="space-y-1">
              {ALL_YEARS.map((y) => {
                const isSelected  = toYear === y;
                const isDisabled  = y <= fromYear;         // TO must be > FROM
                return (
                  <button
                    key={y}
                    onClick={() => !isDisabled && setToYear(y)}
                    disabled={isDisabled}
                    className={`w-full px-3 py-1.5 rounded-sm text-xs font-semibold transition-all duration-150 text-left border tracking-wider font-mono ${
                      isDisabled
                        ? 'cursor-not-allowed opacity-35 bg-white text-[#5C7C82] border-[#D2E4E6]'
                        : isSelected
                        ? 'cursor-pointer font-bold shadow-sm'
                        : 'cursor-pointer bg-white text-[#5C7C82] border-[#D2E4E6] hover:border-[#F0A93B]/60 hover:text-[#10262B] hover:bg-[#FEF3DC]/40'
                    }`}
                    style={isSelected && !isDisabled ? {
                      background: AMBER_FILL,
                      color: AMBER_DARK,
                      borderColor: AMBER,
                    } : {}}
                  >
                    {y}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── 4. Summary strip — accent cyan text ── */}
        <div className="flex items-center justify-between bg-[#F2F8F8] px-3.5 py-2.5 rounded-sm border border-[#D2E4E6]">
          <span className="text-[9px] text-[#5C7C82] uppercase tracking-widest font-semibold font-mono">
            Analysis Window
          </span>
          <div className="text-right font-mono">
            <div className="font-bold text-xs tracking-widest" style={{ color: ACCENT }}>
              {fromYear} → {toYear}
            </div>
            <div className="text-[9px] text-[#5C7C82] mt-0.5 tracking-wider">
              {duration} YEAR CHANGE ANALYSIS
            </div>
          </div>
        </div>

        {/* ── 5. Actions — primary button in accent cyan ── */}
        <div className="flex gap-2 font-mono">
          <button
            onClick={onBack}
            className="px-3.5 py-2 bg-white hover:bg-[#F2F8F8] border border-[#D2E4E6] text-[#5C7C82] hover:text-[#10262B] rounded-sm transition-all duration-150 text-xs font-semibold cursor-pointer tracking-wider"
          >
            BACK
          </button>
          <button
            id="confirm-timeline-btn"
            onClick={() => onConfirm(fromYear, toYear)}
            className="flex-1 flex items-center justify-center gap-2 text-white font-semibold py-2 px-3 rounded-sm transition-all duration-150 cursor-pointer text-xs tracking-widest uppercase shadow-sm"
            style={{ background: ACCENT }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = '0.9')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = '1')}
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
