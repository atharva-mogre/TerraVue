import React, { useState } from 'react';
import { Layers, ChevronUp, ChevronDown, Check } from 'lucide-react';

interface LayerControlProps {
  terrainEnabled: boolean;
  onToggleTerrain: () => void;
  lightingEnabled: boolean;
  onToggleLighting: () => void;
}

interface LayerItem {
  id: string;
  name: string;
  category: string;
  active: boolean;
  isCustomToggle?: boolean;
}

export const LayerControl: React.FC<LayerControlProps> = ({
  terrainEnabled,
  onToggleTerrain,
  lightingEnabled,
  onToggleLighting,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const layers: LayerItem[] = [
    {
      id: 'imagery',
      name: 'Cesium ion World Imagery',
      category: 'BASE MAP',
      active: true,
    },
    {
      id: 'terrain',
      name: 'World Terrain Elevation 3D',
      category: 'TOPOGRAPHY',
      active: terrainEnabled,
      isCustomToggle: true,
    },
    {
      id: 'lighting',
      name: 'Solar Lighting & Atmosphere',
      category: 'ENVIRONMENT',
      active: lightingEnabled,
      isCustomToggle: true,
    },
    {
      id: 'infrastructure',
      name: 'Infrastructure & Urban Growth',
      category: 'PROTOTYPE AI',
      active: false,
    },
    {
      id: 'agriculture',
      name: 'Agriculture & Canopy Stress',
      category: 'PROTOTYPE AI',
      active: false,
    },
    {
      id: 'disaster',
      name: 'Disaster Impact & Runoff',
      category: 'PROTOTYPE AI',
      active: false,
    },
  ];

  return (
    <div className="absolute bottom-10 left-3 z-20 font-mono text-xs select-none">
      {/* Layer Options Drawer (Opens above trigger) */}
      {isOpen && (
        <div className="mb-2 w-72 bg-white/95 backdrop-blur-xl border border-white/80 rounded-sm shadow-[0_12px_40px_rgba(0,0,0,0.22)] overflow-hidden divide-y divide-[#D2E4E6] animate-in fade-in duration-150">
          <div className="px-3 py-1.5 bg-[#F2F8F8] flex items-center justify-between text-[9px] font-mono text-[#3D5A60] font-bold tracking-wider">
            <span>SATELLITE & AI LAYERS</span>
            <span>CESIUMJS PROTOTYPE</span>
          </div>

          <div className="p-1 space-y-0.5 font-mono">
            {layers.map((layer) => {
              const isAvailable = layer.active || layer.isCustomToggle;

              return (
                <div
                  id={`layer-${layer.id}`}
                  key={layer.id}
                  onClick={() => {
                    if (layer.id === 'terrain') onToggleTerrain();
                    if (layer.id === 'lighting') onToggleLighting();
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-sm transition-all ${
                    layer.isCustomToggle
                      ? 'hover:bg-[#F2F8F8] cursor-pointer text-[#031519]'
                      : layer.active
                      ? 'bg-[#0B7285]/15 text-[#031519]'
                      : 'opacity-50 cursor-not-allowed text-[#3D5A60]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-3.5 h-3.5 rounded-sm flex items-center justify-center border text-[9px] ${
                        layer.active
                          ? 'bg-[#0B7285] border-[#0B7285] text-white'
                          : 'border-[#D2E4E6] text-transparent'
                      }`}
                    >
                      {layer.active && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <div>
                      <div className="font-bold text-xs text-[#031519] font-mono">{layer.name}</div>
                      <div className="text-[9px] text-[#3D5A60] font-mono font-semibold">{layer.category}</div>
                    </div>
                  </div>

                  {!isAvailable && (
                    <span className="text-[8px] font-mono px-1 py-0.2 rounded-sm bg-[#F2F8F8] text-[#3D5A60] border border-[#D2E4E6] font-bold">
                      SOON
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Trigger Toggle Button */}
      <button
        id="map-layers-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-white hover:bg-[#F2F8F8] border border-[#D2E4E6] hover:border-[#0B7285] text-[#10262B] hover:text-[#0B7285] px-3.5 py-2 rounded-md transition-all duration-150 cursor-pointer shadow-md font-mono text-xs font-bold active:scale-95"
      >
        <Layers className="w-3.5 h-3.5 text-[#0B7285] stroke-[2.5]" />
        <span className="tracking-wider text-[#10262B] font-bold">MAP LAYERS</span>
        {isOpen ? <ChevronDown className="w-3.5 h-3.5 text-[#0B7285] stroke-[2.5]" /> : <ChevronUp className="w-3.5 h-3.5 text-[#0B7285] stroke-[2.5]" />}
      </button>
    </div>
  );
};
