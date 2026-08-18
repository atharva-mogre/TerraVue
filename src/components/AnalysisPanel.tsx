import React, { useState, useEffect } from 'react';
import type { RegionAnalysisData } from '../utils/geographic';
import { X, CheckCircle2, Loader2, AlertCircle, BarChart3, Sparkles, Download } from 'lucide-react';

interface AnalysisPanelProps {
  regionData: RegionAnalysisData;
  locationName?: string | null;
  onClose: () => void;
}

interface Step {
  id: number;
  label: string;
  sublabel: string;
  duration: number;
}

const STEPS: Step[] = [
  { id: 1, label: 'Region Boundaries Locked', sublabel: 'Geospatial vector extent verified', duration: 400 },
  { id: 2, label: 'Satellite Telemetry Stream Connected', sublabel: 'Sentinel-2 & Landsat-9 imagery indexed', duration: 700 },
  { id: 3, label: 'Multi-Spectral Normalization', sublabel: 'Radiometric calibration (B2, B3, B4, B8)', duration: 600 },
  { id: 4, label: 'Neural Spatial Segmentation Engine', sublabel: 'Deep U-Net / ResNet inference initialized', duration: 900 },
  { id: 5, label: 'Temporal Surface Shift Extracted', sublabel: 'Baseline vs current band differential calculated', duration: 600 },
];

export const AnalysisPanel: React.FC<AnalysisPanelProps> = ({
  regionData,
  locationName,
  onClose,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isComplete, setIsComplete] = useState<boolean>(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const runStep = (stepIdx: number) => {
      if (stepIdx < STEPS.length) {
        timeoutId = setTimeout(() => {
          setCurrentStep(stepIdx + 1);
          runStep(stepIdx + 1);
        }, STEPS[stepIdx].duration);
      } else {
        setIsComplete(true);
      }
    };

    runStep(0);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="absolute top-16 right-3 z-30 w-80 md:w-[420px] bg-[#091320]/95 backdrop-blur-xl border border-[#1B2A3E] rounded-sm shadow-2xl overflow-hidden font-mono text-xs select-none animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#060D17]/90 border-b border-[#1B2A3E]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
          <div>
            <span className="font-bold tracking-wider text-[#F1F5F9] text-xs block">GEOAI ANALYSIS ENGINE</span>
            <span className="text-[9px] text-[#64748B] font-mono">ESTIMATED REGION: {regionData.areaKm2.toFixed(1)} km²</span>
          </div>
        </div>
        <button
          id="close-analysis-btn"
          onClick={onClose}
          className="text-[#64748B] hover:text-[#F1F5F9] p-0.5 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Prototype Disclosure Banner */}
      <div className="px-3 py-1.5 bg-[#38BDF8]/10 border-b border-[#38BDF8]/20 flex items-center gap-2 text-[#38BDF8] text-[10px] font-mono">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
        <span className="font-medium">PROTOTYPE PIPELINE — Simulated Neural Inference</span>
      </div>

      <div className="p-3 space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto font-mono">
        {/* Execution Pipeline Steps */}
        <div className="space-y-2 bg-[#060D17]/80 p-2.5 rounded-sm border border-[#1B2A3E]">
          <div className="text-[9px] text-[#64748B] uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>PIPELINE EXECUTION LOG</span>
            <span>{isComplete ? '100% COMPLETE' : `STEP ${Math.min(currentStep, STEPS.length)} / ${STEPS.length}`}</span>
          </div>

          {STEPS.map((step) => {
            const stepDone = currentStep >= step.id;
            const stepActive = currentStep === step.id - 1;

            return (
              <div
                key={step.id}
                className={`flex items-start gap-2 transition-colors duration-150 ${
                  stepDone
                    ? 'text-[#F1F5F9]'
                    : stepActive
                    ? 'text-[#38BDF8]'
                    : 'text-[#64748B]/50'
                }`}
              >
                {stepDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E] shrink-0 mt-0.5" />
                ) : stepActive ? (
                  <Loader2 className="w-3.5 h-3.5 text-[#38BDF8] animate-spin shrink-0 mt-0.5" />
                ) : (
                  <div className="w-3.5 h-3.5 rounded-full border border-current shrink-0 mt-0.5 text-[8px] flex items-center justify-center">
                    {step.id}
                  </div>
                )}
                <div>
                  <div className="font-medium text-xs">{step.label}</div>
                  <div className="text-[9px] text-[#64748B]">{step.sublabel}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Conceptual Change Detection Metrics Preview */}
        {isComplete && (
          <div className="space-y-2.5 animate-in fade-in duration-200">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F1F5F9]">
              <BarChart3 className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>SIMULATED GEOSPATIAL INTELLIGENCE PARAMETERS</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-[#060D17]/80 p-2 rounded-sm border border-[#1B2A3E]">
                <span className="text-[9px] text-[#64748B] block uppercase tracking-wider">SURFACE CHANGE RATE</span>
                <span className="text-xs font-bold text-[#38BDF8]">+4.2%</span>
                <span className="text-[9px] text-[#64748B] block mt-0.5">Vegetation to built-up</span>
              </div>

              <div className="bg-[#060D17]/80 p-2 rounded-sm border border-[#1B2A3E]">
                <span className="text-[9px] text-[#64748B] block uppercase tracking-wider">NDVI VEGETATION</span>
                <span className="text-xs font-bold text-[#22C55E]">0.64 (MODERATE)</span>
                <span className="text-[9px] text-[#64748B] block mt-0.5">Seasonal canopy shift</span>
              </div>

              <div className="bg-[#060D17]/80 p-2 rounded-sm border border-[#1B2A3E]">
                <span className="text-[9px] text-[#64748B] block uppercase tracking-wider">INFRASTRUCTURE</span>
                <span className="text-xs font-bold text-[#F1F5F9]">HIGH CANOPY</span>
                <span className="text-[9px] text-[#64748B] block mt-0.5">Urban expansion delta</span>
              </div>

              <div className="bg-[#060D17]/80 p-2 rounded-sm border border-[#1B2A3E]">
                <span className="text-[9px] text-[#64748B] block uppercase tracking-wider">RISK CLASSIFICATION</span>
                <span className="text-xs font-bold text-[#F59E0B]">MONITORED</span>
                <span className="text-[9px] text-[#64748B] block mt-0.5">Coastal runoff zone</span>
              </div>
            </div>

            <div className="p-2 rounded-sm bg-[#060D17]/60 border border-[#1B2A3E] text-[10px] text-[#94A3B8] space-y-1 font-mono">
              <div className="flex items-center gap-1.5 text-[#F1F5F9] font-medium">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Next Architecture Phase</span>
              </div>
              <p className="text-[9px] text-[#64748B] leading-relaxed">
                Connect Sentinel STAC API, PyTorch U-Net land cover inference server, and PostGIS geo-temporal database for live satellite delta analysis.
              </p>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center gap-2 pt-2 border-t border-[#1B2A3E]">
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
              a.download = `GeoAI_Region_${locationName || 'Bounds'}.geojson`;
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="flex-1 flex items-center justify-center gap-1.5 bg-[#0F1C2D] hover:bg-[#15263C] border border-[#1B2A3E] text-[#F1F5F9] py-2 px-3 rounded-sm transition-colors text-xs font-mono cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>EXPORT GEOJSON</span>
          </button>
          <button
            id="analysis-close-btn"
            onClick={onClose}
            className="bg-[#060D17] hover:bg-[#0F1C2D] border border-[#1B2A3E] text-[#94A3B8] hover:text-[#F1F5F9] py-2 px-3 rounded-sm transition-colors text-xs font-mono cursor-pointer"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
