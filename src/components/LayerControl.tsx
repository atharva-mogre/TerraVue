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
        <div className="mb-1.5 w-72 bg-[#091320]/95 backdrop-blur-xl border border-[#1B2A3E] rounded-sm shadow-2xl overflow-hidden divide-y divide-[#1B2A3E]/60 animate-in fade-in duration-150">
          <div className="px-3 py-1.5 bg-[#060D17]/90 flex items-center justify-between text-[9px] font-mono text-[#64748B]">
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
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-sm transition-colors ${
                    layer.isCustomToggle
                      ? 'hover:bg-[#101F33] cursor-pointer'
                      : layer.active
                      ? 'bg-[#38BDF8]/10 text-[#F1F5F9]'
                      : 'opacity-50 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-3.5 h-3.5 rounded-sm flex items-center justify-center border text-[9px] ${
                        layer.active
                          ? 'bg-[#38BDF8] border-[#38BDF8] text-[#050B14]'
                          : 'border-[#64748B]/40 text-transparent'
                      }`}
                    >
                      {layer.active && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <div>
                      <div className="font-semibold text-xs text-[#F1F5F9] font-mono">{layer.name}</div>
                      <div className="text-[9px] text-[#64748B] font-mono">{layer.category}</div>
                    </div>
                  </div>

                  {!isAvailable && (
                    <span className="text-[8px] font-mono px-1 py-0.2 rounded-sm bg-[#1B2A3E]/60 text-[#64748B]">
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
        className="flex items-center gap-2 bg-[#091320]/90 backdrop-blur-md px-3 py-1.5 rounded-sm border border-[#1B2A3E] text-[#CBD5E1] hover:text-[#F1F5F9] hover:border-[#38BDF8]/40 hover:bg-[#122238] transition-colors duration-150 cursor-pointer shadow-xl font-mono text-xs"
      >
        <Layers className="w-3.5 h-3.5 text-[#38BDF8]" />
        <span>MAP LAYERS</span>
        {isOpen ? <ChevronDown className="w-3 h-3 text-[#64748B]" /> : <ChevronUp className="w-3 h-3 text-[#64748B]" />}
      </button>
    </div>
  );
};
