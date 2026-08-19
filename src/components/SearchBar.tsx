import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, MapPin, X, Navigation, GraduationCap, Building2, Waves, Globe, Cpu, Leaf, Landmark, Factory } from 'lucide-react';
import { DEMO_LOCATIONS } from '../data/demoLocations';
import type { DemoLocation } from '../data/demoLocations';

interface SearchBarProps {
  onSelectLocation: (location: DemoLocation) => void;
  currentLocation: DemoLocation | null;
  onClearLocation: () => void;
}

// Category icon + colour mapping
const CATEGORY_META: Record<string, { icon: React.ReactNode; color: string; short: string }> = {
  'Academic Campus':      { icon: <GraduationCap className="w-3 h-3" />, color: '#A78BFA', short: 'CAMPUS' },
  'Urban Infrastructure': { icon: <Building2 className="w-3 h-3" />,     color: '#F59E0B', short: 'URBAN'  },
  'Coastal & Maritime':   { icon: <Waves className="w-3 h-3" />,          color: '#38BDF8', short: 'COAST'  },
  'Metropolitan':         { icon: <Globe className="w-3 h-3" />,          color: '#94A3B8', short: 'METRO'  },
  'Tech Hub':             { icon: <Cpu className="w-3 h-3" />,            color: '#22C55E', short: 'TECH'   },
  'Global Capital':       { icon: <Landmark className="w-3 h-3" />,       color: '#F8FAFC', short: 'CAPITAL'},
  'Industrial Zone':      { icon: <Factory className="w-3 h-3" />,        color: '#FB923C', short: 'INDUST' },
  'Heritage & Culture':   { icon: <Landmark className="w-3 h-3" />,       color: '#FCD34D', short: 'HERIT'  },
  'Environmental':        { icon: <Leaf className="w-3 h-3" />,           color: '#4ADE80', short: 'ENV'    },
};

const QUICK_CHIPS = ['vit-chennai', 'iit-bombay', 'iit-delhi', 'iim-ahmedabad', 'chennai', 'mumbai', 'delhi', 'bengaluru'];

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectLocation,
  currentLocation,
  onClearLocation,
}) => {
  const [query, setQuery]           = useState('');
  const [isOpen, setIsOpen]         = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef    = useRef<HTMLInputElement>(null);

  // Filtered results — also sorts Academic Campus to top
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    const matches = DEMO_LOCATIONS.filter(
      (loc) =>
        loc.name.toLowerCase().includes(q) ||
        loc.stateCountry.toLowerCase().includes(q) ||
        loc.category.toLowerCase().includes(q) ||
        loc.description.toLowerCase().includes(q)
    );
    if (!q) {
      // Default order: Academic Campus first, then rest
      return [
        ...matches.filter((l) => l.category === 'Academic Campus'),
        ...matches.filter((l) => l.category !== 'Academic Campus'),
      ];
    }
    return matches;
  }, [query]);

  // Group filtered results by category
  const grouped = useMemo(() => {
    const map = new Map<string, DemoLocation[]>();
    filtered.forEach((loc) => {
      const arr = map.get(loc.category) ?? [];
      arr.push(loc);
      map.set(loc.category, arr);
    });
    return map;
  }, [filtered]);

  useEffect(() => { setSelectedIndex(0); }, [query]);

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

  // Flat index across grouped sections for keyboard highlight
  let flatIdx = 0;

  return (
    <div className="absolute top-[68px] left-3 z-20 w-80 md:w-[460px] lg:w-[520px] select-none font-mono" ref={dropdownRef}>

      {/* ── Search Input ── */}
      {/* 12px gap between header block and search bar is handled by top-[68px] offset */}
      <div
        className={`relative flex items-center bg-white/95 backdrop-blur-xl px-3 py-2.5 rounded-md border transition-all duration-150 shadow-md ${
          isOpen ? 'border-[#0B7285] ring-2 ring-[#0B7285]/20' : 'border-[#D2E4E6] hover:border-[#0B7285]/60'
        }`}
      >
        {/* Search icon — left anchor */}
        <Search className="w-4 h-4 text-[#0B7285] shrink-0 stroke-[2.5] mr-2.5" />
        <input
          id="location-search-input"
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setIsOpen(true); }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search location, city, campus..."
          className="w-full bg-transparent text-[14px] font-normal text-[#10262B] placeholder-[#5C7C82] outline-none font-mono tracking-wide"
          style={{ paddingRight: '44px' }}  /* reserves space for absolute clear btn (32px) + 12px gap */
        />
        {/* Clear / active-location button — absolutely positioned, vertically centred, 12px from right edge */}
        {(query || currentLocation) && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {query ? (
              <button
                id="clear-search-query-btn"
                onClick={() => setQuery('')}
                className="flex items-center justify-center w-7 h-7 text-[#5C7C82] hover:text-[#10262B] cursor-pointer transition-colors rounded"
              >
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            ) : (
              <button
                id="clear-target-location-btn"
                onClick={onClearLocation}
                className="flex items-center gap-1 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-sm transition-colors shadow-sm bg-[#0B7285] hover:bg-[#0B7285]/90 cursor-pointer"
                title="Clear target location"
              >
                <span>CLEAR</span>
              </button>
            )}
          </div>
        )}
      </div>


      {/* ── Dropdown ── */}
      {isOpen && (
        <div className="mt-1.5 bg-white/95 backdrop-blur-xl border border-[#D2E4E6] rounded-md shadow-xl overflow-hidden max-h-[460px] overflow-y-auto">

          {/* Header */}
          <div className="px-3.5 py-1.5 text-[9px] font-mono text-[#3D5A60] bg-[#F2F8F8] border-b border-[#D2E4E6] flex items-center justify-between sticky top-0 z-10">
            <span className="font-bold tracking-widest text-[#031519]">GEOSPATIAL TARGET DATABASE</span>
            <span className="font-semibold text-[#5C7C82]">{filtered.length} / {DEMO_LOCATIONS.length} TARGETS</span>
          </div>

          {filtered.length === 0 ? (
            <div className="px-3.5 py-4 text-xs text-[#5C7C82] text-center font-mono tracking-wider">
              No matching location found.
            </div>
          ) : (
            Array.from(grouped.entries()).map(([category, locs]) => {
              const meta = CATEGORY_META[category] ?? { icon: <MapPin className="w-3 h-3" />, color: '#0B7285', short: 'LOC' };
              return (
                <div key={category}>
                  {/* Category Header */}
                  <div
                    className="flex items-center gap-2 px-3.5 py-1.5 text-[9px] font-bold tracking-widest bg-[#F2F8F8] border-b border-[#D2E4E6] uppercase sticky top-[29px] z-[9] text-[#5C7C82]"
                  >
                    <span className="text-[#0B7285]">{meta.icon}</span>
                    <span>{category}</span>
                    <span className="ml-auto text-[#5C7C82] font-semibold">{locs.length}</span>
                  </div>

                  {/* Location rows */}
                  {locs.map((loc) => {
                    const myIdx = flatIdx++;
                    const isHighlighted = myIdx === selectedIndex;
                    const isActive = currentLocation?.id === loc.id;
                    return (
                      <button
                        id={`search-option-${loc.id}`}
                        key={loc.id}
                        onClick={() => handleSelect(loc)}
                        onMouseEnter={() => setSelectedIndex(myIdx)}
                        className={`w-full text-left px-3.5 py-2 transition-all duration-150 flex items-center justify-between cursor-pointer border-b border-[#D2E4E6]/60 ${
                          isActive
                            ? 'bg-[#B8752E]/10 border-l-2 border-l-[#B8752E]'
                            : isHighlighted
                            ? 'bg-[#F2F8F8]'
                            : 'hover:bg-[#F2F8F8]/60'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {/* Category dot */}
                          <div
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${isActive ? 'bg-[#B8752E]' : 'bg-[#0B7285]'}`}
                            style={{ opacity: isHighlighted || isActive ? 1 : 0.5 }}
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-xs font-semibold font-mono tracking-wide ${isActive ? 'text-[#B8752E] font-bold' : 'text-[#10262B]'}`}
                              >
                                {loc.name}
                              </span>
                              {isActive && (
                                <span
                                  className="text-[8px] px-1.5 py-0.5 rounded-sm font-bold tracking-wider border bg-[#B8752E] text-[#3D2610] border-[#B8752E]"
                                >
                                  SELECTED
                                </span>
                              )}
                            </div>
                            <p className="text-[9px] text-[#5C7C82] mt-0.5 font-mono tracking-wide">
                              {loc.stateCountry}
                            </p>
                          </div>
                        </div>
                        <Navigation
                          className="w-3 h-3 shrink-0 text-[#0B7285] transition-opacity"
                          style={{ opacity: isHighlighted ? 1 : 0 }}
                        />
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
