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
      <div className="flex items-center gap-3 bg-[#091320]/90 backdrop-blur-md px-3.5 py-2 rounded-sm border border-[#1B2A3E] pointer-events-auto shadow-2xl">
        <div className="w-7 h-7 rounded-sm bg-[#38BDF8]/10 border border-[#38BDF8]/25 flex items-center justify-center text-[#38BDF8] shrink-0">
          <Cpu className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-wider text-sm text-[#F1F5F9] font-mono">GEOAI</span>
            <span className="text-[9px] px-1.5 py-0.2 rounded-sm bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20 font-mono tracking-wider">
              PLATFORM PROTOTYPE
            </span>
          </div>
          <p className="text-[9px] text-[#64748B] font-mono tracking-widest uppercase">
            Geospatial Intelligence System
          </p>
        </div>
      </div>

      {/* Control Actions & Telemetry Header */}
      <div className="flex items-center gap-2 pointer-events-auto">
        {/* Reset Camera Button */}
        <button
          id="global-view-btn"
          onClick={onResetView}
          className="flex items-center gap-2 bg-[#091320]/90 backdrop-blur-md px-3 py-1.5 rounded-sm border border-[#1B2A3E] text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#38BDF8]/40 hover:bg-[#122238] transition-colors duration-150 text-xs font-mono cursor-pointer shadow-lg"
          title="Reset to global camera view"
        >
          <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
          <span>GLOBAL VIEW</span>
        </button>

        {/* Region Selection Toggle Button */}
        <button
          id="select-region-btn"
          onClick={onToggleSelection}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-sm border transition-colors duration-150 text-xs font-mono cursor-pointer shadow-lg ${
            isSelectionActive
              ? 'bg-[#38BDF8]/15 border-[#38BDF8] text-[#38BDF8]'
              : 'bg-[#091320]/90 backdrop-blur-md border-[#1B2A3E] text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#38BDF8]/40 hover:bg-[#122238]'
          }`}
        >
          <Crosshair className="w-3.5 h-3.5" />
          <span>{isSelectionActive ? 'SELECTION ACTIVE' : 'SELECT REGION'}</span>
        </button>

        {/* System Telemetry Badge */}
        <div className="hidden md:flex items-center gap-2 bg-[#091320]/90 backdrop-blur-md px-3 py-1.5 rounded-sm border border-[#1B2A3E] font-mono text-[11px] text-[#64748B] shadow-lg">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
            <span className="text-[#CBD5E1]">ONLINE</span>
          </div>
          <span className="text-[#1B2A3E]">|</span>
          <span className="text-[#94A3B8]">
            {selectedLocationName ? `TARGET: ${selectedLocationName.toUpperCase()}` : 'GLOBAL COVERAGE'}
          </span>
        </div>
      </div>
    </header>
  );
};
