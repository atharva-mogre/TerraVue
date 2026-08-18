import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin, X, Navigation } from 'lucide-react';
import { DEMO_LOCATIONS } from '../data/demoLocations';
import type { DemoLocation } from '../data/demoLocations';

interface SearchBarProps {
  onSelectLocation: (location: DemoLocation) => void;
  currentLocation: DemoLocation | null;
  onClearLocation: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectLocation,
  currentLocation,
  onClearLocation,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = DEMO_LOCATIONS.filter(
    (loc) =>
      loc.name.toLowerCase().includes(query.toLowerCase()) ||
      loc.stateCountry.toLowerCase().includes(query.toLowerCase()) ||
      loc.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (loc: DemoLocation) => {
    onSelectLocation(loc);
    setQuery('');
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIsOpen(true);
      setSelectedIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIsOpen(true);
      setSelectedIndex((prev) => (filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered.length > 0 && filtered[selectedIndex]) {
        handleSelect(filtered[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const quickCities = ['chennai', 'mumbai', 'delhi', 'london', 'tokyo'];

  return (
    <div className="absolute top-16 left-3 z-20 w-80 md:w-96 select-none font-mono" ref={dropdownRef}>
      {/* Search Input Bar */}
      <div
        className={`flex items-center gap-2.5 bg-[#091320]/95 backdrop-blur-md px-3 py-2 rounded-sm border transition-colors duration-150 shadow-2xl ${
          isOpen
            ? 'border-[#38BDF8] bg-[#091320]'
            : 'border-[#1B2A3E] hover:border-[#38BDF8]/40'
        }`}
      >
        <Search className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
        <input
          id="location-search-input"
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search location (e.g. Chennai, Mumbai, Tokyo)..."
          className="w-full bg-transparent text-xs text-[#F1F5F9] placeholder-[#64748B] outline-none font-mono"
        />
        {query ? (
          <button
            id="clear-search-query-btn"
            onClick={() => setQuery('')}
            className="text-[#64748B] hover:text-[#F1F5F9] p-0.5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        ) : currentLocation ? (
          <button
            id="clear-target-location-btn"
            onClick={onClearLocation}
            className="text-[#38BDF8] hover:text-[#EF4444] p-0.5 cursor-pointer flex items-center gap-1 text-[10px] font-mono border border-[#38BDF8]/30 px-1.5 py-0.5 rounded-sm"
            title="Clear target location"
          >
            <span>CLEAR</span>
          </button>
        ) : null}
      </div>

      {/* Quick Location Preset Bar */}
      <div className="mt-1 flex items-center gap-1 overflow-x-auto py-0.5 scrollbar-none">
        <span className="text-[9px] text-[#64748B] font-mono shrink-0 mr-0.5">PRESETS:</span>
        {quickCities.map((cityId) => {
          const loc = DEMO_LOCATIONS.find((l) => l.id === cityId);
          if (!loc) return null;
          const isSelected = currentLocation?.id === cityId;
          return (
            <button
              id={`chip-${cityId}`}
              key={cityId}
              onClick={() => handleSelect(loc)}
              className={`px-2 py-0.5 rounded-sm text-[10px] font-mono transition-colors border cursor-pointer shrink-0 ${
                isSelected
                  ? 'bg-[#38BDF8] text-[#050B14] font-bold border-[#38BDF8]'
                  : 'bg-[#091320]/80 text-[#94A3B8] border-[#1B2A3E] hover:border-[#38BDF8]/40 hover:text-[#F1F5F9]'
              }`}
            >
              {loc.name.toUpperCase()}
            </button>
          );
        })}
      </div>

      {/* Dropdown Suggestions */}
      {isOpen && (
        <div className="mt-1 bg-[#091320]/95 backdrop-blur-xl border border-[#1B2A3E] rounded-sm shadow-2xl overflow-hidden max-h-80 overflow-y-auto divide-y divide-[#1B2A3E]/60">
          <div className="px-3 py-1.5 text-[9px] font-mono text-[#64748B] bg-[#060D17]/80 flex items-center justify-between">
            <span>PRESET GEOSPATIAL TARGETS</span>
            <span>{filtered.length} LOCATIONS</span>
          </div>

          {filtered.length > 0 ? (
            filtered.map((loc, idx) => (
              <button
                id={`search-option-${loc.id}`}
                key={loc.id}
                onClick={() => handleSelect(loc)}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`w-full text-left px-3 py-2 transition-colors duration-150 flex items-center justify-between group cursor-pointer ${
                  idx === selectedIndex
                    ? 'bg-[#101F33] text-[#38BDF8]'
                    : 'hover:bg-[#0D1929]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <MapPin className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                    idx === selectedIndex ? 'text-[#38BDF8]' : 'text-[#64748B]'
                  }`} />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-semibold font-mono ${
                        idx === selectedIndex ? 'text-[#38BDF8]' : 'text-[#F1F5F9]'
                      }`}>
                        {loc.name}
                      </span>
                      <span className="text-[9px] px-1 py-0.2 rounded-sm bg-[#1B2A3E]/60 text-[#94A3B8] font-mono">
                        {loc.category}
                      </span>
                    </div>
                    <p className="text-[10px] text-[#64748B] line-clamp-1">
                      {loc.stateCountry} — {loc.description}
                    </p>
                  </div>
                </div>
                <Navigation className={`w-3 h-3 shrink-0 transition-opacity ${
                  idx === selectedIndex ? 'text-[#38BDF8] opacity-100' : 'opacity-0'
                }`} />
              </button>
            ))
          ) : (
            <div className="px-3 py-2.5 text-xs text-[#64748B] text-center font-mono">
              No matching target. Try 'Chennai', 'Mumbai', 'Delhi', 'London', or 'Tokyo'.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
