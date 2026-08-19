import React from 'react';
import { Globe, Crosshair, Cpu } from 'lucide-react';

interface HeaderProps {
  onResetView: () => void;
  isSelectionActive: boolean;
  onToggleSelection: () => void;
  selectedLocationName?: string | null;
}

export const Header: React.FC<HeaderProps> = ({
  onResetView,
  isSelectionActive,
  onToggleSelection,
  selectedLocationName,
}) => {
  return (
    <header className="absolute top-3 left-3 right-3 flex items-center justify-between z-20 pointer-events-none select-none">
      {/* Brand Identity Panel */}
      <div className="flex items-center gap-3 bg-white/95 backdrop-blur-xl px-4 py-2 rounded-md border border-[#D2E4E6] pointer-events-auto shadow-md">
        <div className="w-7 h-7 rounded-md bg-[#0B7285]/10 border border-[#0B7285]/30 flex items-center justify-center text-[#0B7285] shrink-0">
          <Cpu className="w-4 h-4 stroke-[2.5]" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-wider text-[18px] leading-none text-[#10262B] font-display">TERRAVUE</span>
            <span className="text-[11px] px-2 py-0.5 rounded-sm border border-[#0B7285]/25 text-[#0B7285]/70 font-mono tracking-wider font-semibold uppercase bg-[#0B7285]/8">
              PLATFORM PROTOTYPE
            </span>
          </div>
          <p className="text-[11px] text-[#5C7C82] font-mono font-medium tracking-[0.05em] uppercase mt-1">
            Geospatial Intelligence System
          </p>
        </div>
      </div>

      {/* Control Actions & Telemetry Header */}
      <div className="flex items-center gap-2.5 pointer-events-auto">

        {/* Reset Camera Button */}
        <button
          id="global-view-btn"
          onClick={onResetView}
          className="flex items-center gap-2 bg-white hover:bg-[#F2F8F8] border border-[#D2E4E6] hover:border-[#0B7285] text-[#10262B] hover:text-[#0B7285] px-3.5 py-2 rounded-md transition-all duration-150 text-xs font-mono font-bold cursor-pointer shadow-sm active:scale-95"
          title="Reset to global camera view"
        >
          <Globe className="w-3.5 h-3.5 text-[#0B7285] stroke-[2.5]" />
          <span className="font-bold tracking-wider text-xs">GLOBAL VIEW</span>
        </button>

        {/* Region Selection Toggle Button */}
        <button
          id="select-region-btn"
          onClick={onToggleSelection}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-md transition-all duration-150 text-xs font-mono font-bold cursor-pointer shadow-sm active:scale-95 ${
            isSelectionActive
              ? 'bg-[#0B7285] border border-[#0B7285] text-white shadow-md'
              : 'bg-white hover:bg-[#F2F8F8] border border-[#D2E4E6] hover:border-[#0B7285] text-[#10262B] hover:text-[#0B7285]'
          }`}
        >
          <Crosshair className={`w-3.5 h-3.5 stroke-[2.5] ${isSelectionActive ? 'text-white' : 'text-[#0B7285]'}`} />
          <span className="font-bold tracking-wider text-xs">
            {isSelectionActive ? 'SELECTION ACTIVE' : 'SELECT REGION'}
          </span>
        </button>

        {/* System Telemetry Badge */}
        <div className="hidden md:flex items-center gap-2 bg-white/95 backdrop-blur-xl border border-[#D2E4E6] px-3.5 py-2 rounded-md font-mono text-[11px] font-bold text-[#10262B] shadow-sm">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#2F8F5B] animate-pulse" />
            <span className="text-[#10262B] font-bold">ONLINE</span>
          </div>
          <span className="text-[#D2E4E6]">|</span>
          {selectedLocationName ? (
            <span className="text-[10px] px-2 py-0.5 rounded-sm bg-[#B8752E] text-white font-bold tracking-wider font-mono uppercase shadow-sm">
              TARGET: {selectedLocationName.toUpperCase()}
            </span>
          ) : (
            <span className="text-[#5C7C82] font-semibold">GLOBAL COVERAGE</span>
          )}
        </div>
      </div>
    </header>
  );
};
