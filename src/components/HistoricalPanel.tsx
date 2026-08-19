import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X, Sparkles, TrendingUp, TrendingDown, BarChart3,
  TreePine, Building2, Droplets, AlertCircle, ChevronRight,
  Minus, Maximize2, Minimize2,
} from 'lucide-react';
import { getHistoricalDataset } from '../data/historicalData';
import type { RegionAnalysisData } from '../utils/geographic';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface HistoricalPanelProps {
  regionData: RegionAnalysisData;
  locationName?: string | null;
  fromYear: number;
  toYear: number;
  onClose: () => void;
  onViewCurrentAnalysis: () => void;
}

// ---------------------------------------------------------------------------
// CSS mock satellite imagery (used if real images fail to load)
// ---------------------------------------------------------------------------
const MOCK_2010_BG =
  'radial-gradient(ellipse 80px 55px at 22% 38%, rgba(55,100,40,0.78) 0%, transparent 100%),' +
  'radial-gradient(ellipse 50px 35px at 76% 62%, rgba(55,100,40,0.55) 0%, transparent 100%),' +
  'radial-gradient(ellipse 22px 18px at 50% 80%, rgba(110,95,80,0.7) 0%, transparent 100%),' +
  'radial-gradient(ellipse 14px 12px at 62% 22%, rgba(105,90,75,0.5) 0%, transparent 100%),' +
  'linear-gradient(160deg,#C4A870 0%,#B8965A 30%,#C2A060 60%,#B0905C 100%)';

const MOCK_2025_BG =
  'radial-gradient(ellipse 110px 80px at 36% 44%, rgba(40,105,30,0.88) 0%, transparent 100%),' +
  'radial-gradient(ellipse 80px 60px at 68% 28%, rgba(88,88,98,0.92) 0%, transparent 100%),' +
  'radial-gradient(ellipse 65px 48px at 18% 70%, rgba(78,84,90,0.88) 0%, transparent 100%),' +
  'radial-gradient(ellipse 55px 42px at 82% 76%, rgba(45,95,35,0.72) 0%, transparent 100%),' +
  'radial-gradient(ellipse 28px 22px at 50% 14%, rgba(56,189,248,0.32) 0%, transparent 100%),' +
  'repeating-linear-gradient(0deg,rgba(0,0,0,0.025) 0,transparent 2px,transparent 18px),' +
  'linear-gradient(135deg,#7A8A6A 0%,#8A9275 30%,#6E8078 60%,#7E8C70 100%)';

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

/** CSS/Real image with fallback */
const SatelliteImage: React.FC<{ src: string; year: number; isBefore: boolean }> = ({
  src, year, isBefore,
}) => {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (!errored) {
    return (
      <img
        src={src}
        onError={() => setErrored(true)}
        className="absolute inset-0 w-full h-full object-cover"
        alt={`${year} satellite view`}
        draggable={false}
      />
    );
  }
  return (
    <div
      className="absolute inset-0 w-full h-full"
      style={{ background: isBefore ? MOCK_2010_BG : MOCK_2025_BG }}
    />
  );
};

/** Draggable before/after slider */
const BeforeAfterSlider: React.FC<{
  beforeImage: string;
  afterImage: string;
  fromYear: number;
  toYear: number;
  isMaximized?: boolean;
}> = ({ beforeImage, afterImage, fromYear, toYear, isMaximized = false }) => {
  const [pos, setPos] = useState(50); // 0–100 %
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePos = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const r = containerRef.current.getBoundingClientRect();
    const x = Math.max(2, Math.min(98, ((clientX - r.left) / r.width) * 100));
    setPos(x);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    updatePos(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => { if (dragging) updatePos(e.clientX); };
  const onPointerUp = () => setDragging(false);

  return (
    <div
      ref={containerRef}
      className={`relative ${isMaximized ? 'h-[480px] lg:h-[540px]' : 'h-80 md:h-[360px]'} w-full overflow-hidden rounded-sm cursor-ew-resize select-none border border-[#D2E4E6] transition-all duration-300 shadow-sm`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      {/* AFTER image (full width, behind) */}
      <div className="absolute inset-0">
        <SatelliteImage src={afterImage} year={toYear} isBefore={false} />
        <div className="absolute bottom-2.5 right-3 bg-[#FFFFFF]/90 text-[#10262B] border border-[#D2E4E6] text-xs font-semibold px-3 py-1 rounded-sm font-mono tracking-widest shadow-sm">
          {toYear} · AFTER
        </div>
      </div>

      {/* BEFORE image (clipped left) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${pos}%` }}
      >
        <div className="absolute inset-0" style={{ width: containerRef.current?.getBoundingClientRect().width ?? 500 }}>
          <SatelliteImage src={beforeImage} year={fromYear} isBefore={true} />
          <div className="absolute bottom-2.5 left-3 bg-[#FFFFFF]/90 text-[#10262B] border border-[#D2E4E6] text-xs font-semibold px-3 py-1 rounded-sm font-mono tracking-widest shadow-sm">
            {fromYear} · BEFORE
          </div>
        </div>
      </div>

      {/* Divider line — thin 1px cyan line with no glow/shadow */}
      <div
        className="absolute top-0 bottom-0 w-[1px] bg-[#0B7285] pointer-events-none"
        style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}
      >
        {/* Signature Element: Thin animated cyan tick that sweeps like a radar pass on load */}
        <div className="absolute top-0 left-0 w-full h-8 bg-[#0B7285] animate-radar-sweep opacity-75" />

        {/* Handle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FFFFFF] shadow-sm flex items-center justify-center border border-[#0B7285]">
          <div className="flex items-center gap-0.5">
            <ChevronRight className="w-2.5 h-2.5 text-[#0B7285] rotate-180" />
            <ChevronRight className="w-2.5 h-2.5 text-[#0B7285]" />
          </div>
        </div>
      </div>

      {/* DEMO watermark */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] text-[#5C7C82] bg-[#FFFFFF]/90 border border-[#D2E4E6] px-2.5 py-0.5 rounded font-mono tracking-widest pointer-events-none shadow-sm">
        HIGH-RESOLUTION SATELLITE COMPARISON
      </div>
    </div>
  );
};

/** Single change metric card — all icons single muted teal-gray tone, deltas in IBM Plex Mono */
const MetricCard: React.FC<{
  label: string;
  before: number;
  after: number;
  unit?: string;
  icon: React.ReactNode;
}> = ({ label, before, after, unit = '%', icon }) => {
  const delta = after - before;
  const isUp = delta > 0;
  const TrendIcon = isUp ? TrendingUp : delta < 0 ? TrendingDown : Minus;
  const trendColor = isUp ? '#2F8F5B' : delta < 0 ? '#C4453B' : '#5C7C82';
  const sign = delta > 0 ? '+' : '';

  return (
    <div className="bg-[#FFFFFF] border border-[#D2E4E6] rounded-sm p-3 space-y-1.5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-[#5C7C82] uppercase tracking-widest font-semibold">{label}</span>
        {/* Single muted teal-gray tone across all cards */}
        <span className="text-[#5C7C82]">{icon}</span>
      </div>
      <div className="flex items-end justify-between gap-2">
        <div>
          <div className="text-[10px] text-[#5C7C82] font-mono">{before}{unit}</div>
          <div className="text-sm font-bold text-[#10262B] font-mono">{after}{unit}</div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 justify-end" style={{ color: trendColor }}>
            <TrendIcon className="w-3.5 h-3.5" />
            <span className="text-xs font-bold font-mono">{sign}{delta}{unit}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/** Horizontal bar row comparing before / after */
const LandCoverBar: React.FC<{
  label: string;
  before: number;
  after: number;
  barColor?: string;
}> = ({ label, before, after, barColor = '#0B7285' }) => (
  <div className="space-y-1">
    <div className="flex items-center justify-between">
      <span className="text-[10px] text-[#5C7C82] uppercase tracking-widest font-semibold">{label}</span>
      <span className="text-[10px] text-[#5C7C82] font-mono">
        {before}% → <span className="text-[#10262B] font-bold">{after}%</span>
      </span>
    </div>
    {/* Before bar */}
    <div className="relative h-2 bg-[#F2F8F8] border border-[#D2E4E6] rounded-full overflow-hidden">
      <div
        className="absolute left-0 top-0 h-full rounded-full opacity-40"
        style={{ width: `${before}%`, backgroundColor: barColor }}
      />
    </div>
    {/* After bar */}
    <div className="relative h-2 bg-[#F2F8F8] border border-[#D2E4E6] rounded-full overflow-hidden">
      <div
        className="absolute left-0 top-0 h-full rounded-full transition-all duration-700"
        style={{ width: `${after}%`, backgroundColor: barColor }}
      />
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// Main HistoricalPanel component
// ---------------------------------------------------------------------------
export const HistoricalPanel: React.FC<HistoricalPanelProps> = ({
  regionData,
  locationName,
  fromYear,
  toYear,
  onClose,
  onViewCurrentAnalysis,
}) => {
  const [isMaximized, setIsMaximized] = useState(false);
  const dataset = getHistoricalDataset(locationName, regionData.centerLat, regionData.centerLon);
  const before = dataset.snapshots[fromYear] ?? dataset.snapshots[2010];
  const after  = dataset.snapshots[toYear]  ?? dataset.snapshots[2025];
  const duration = toYear - fromYear;

  return (
    <div
      className={
        isMaximized
          ? "fixed inset-3 md:inset-5 z-40 bg-white/95 backdrop-blur-xl border border-white/80 rounded-md shadow-[0_16px_50px_rgba(0,0,0,0.3)] overflow-hidden font-body text-xs select-none flex flex-col transition-all duration-300 animate-in fade-in duration-200"
          : "absolute top-14 bottom-2 right-3 z-30 w-[540px] md:w-[620px] bg-white/95 backdrop-blur-xl border border-white/80 rounded-sm shadow-[0_12px_40px_rgba(0,0,0,0.22)] overflow-hidden font-body text-xs select-none flex flex-col transition-all duration-300 animate-in slide-in-from-right-4 duration-300"
      }
    >
      {/* ══ Header ══ */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/95 border-b border-[#D2E4E6] shrink-0">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0B7285] animate-pulse" />
          <div>
            <div className="font-bold tracking-wider text-[#031519] text-sm uppercase flex items-center gap-2 font-display">
              <span>Historical Intelligence Report</span>
              {isMaximized && (
                <span className="text-[9px] px-2 py-0.5 rounded border border-[#D2E4E6] text-[#3D5A60] font-mono font-bold">
                  FULLSCREEN DETAILED MODE
                </span>
              )}
            </div>
            <div className="text-[10px] text-[#3D5A60] mt-0.5 tracking-wider font-mono font-semibold flex items-center gap-2">
              {locationName ? (
                <span
                  className="px-1.5 py-0.5 rounded font-bold shadow-sm text-[10px] font-mono"
                  style={{ background: '#FEF3DC', color: '#7A4A10', border: '1px solid #F0A93B' }}
                >
                  {locationName.toUpperCase()}
                </span>
              ) : (
                <span className="font-bold text-[#031519]">Custom Region</span>
              )}
              <span>· {fromYear}–{toYear}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Outline-only tag chip per p3.md */}
          <span className="text-[8px] px-1.5 py-0.5 rounded-sm border border-[#0B7285]/30 text-[#0B7285] font-mono font-bold tracking-wider uppercase bg-[#0B7285]/10">
            SATELLITE DATA
          </span>
          <button
            onClick={() => setIsMaximized(!isMaximized)}
            className="text-[#3D5A60] hover:text-[#0B7285] transition-colors p-1 cursor-pointer"
            title={isMaximized ? "Restore window" : "Maximize full screen"}
          >
            {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button onClick={onClose} className="text-[#5C7C82] hover:text-[#C4453B] transition-colors p-1 cursor-pointer" title="Close report">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ══ Disclosure banner ══ */}
      <div className="px-4 py-1.5 bg-[#FFFFFF] border-b border-[#D2E4E6] flex items-center justify-between text-[#5C7C82] text-[9px] shrink-0 font-mono">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-[#0B7285]" />
          <span className="font-semibold tracking-wider text-[#10262B]">SATELLITE CHANGE ANALYSIS — COMPARISON TIMELINE {fromYear} → {toYear}</span>
        </div>
        <span className="text-[8px] text-[#5C7C82]">{isMaximized ? 'MODE: FULLSCREEN DUAL PANE' : 'MODE: SIDEBAR'}</span>
      </div>

      {/* ══ Scrollable body ══ */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className="p-4 space-y-4">

          {/* Dual-column grid layout when maximized */}
          {isMaximized ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left Column (7 cols): Satellite Comparison Slider + Timeline */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between bg-[#FFFFFF] px-3.5 py-2.5 rounded border border-[#D2E4E6]">
                  <span className="text-xs text-[#5C7C82] uppercase tracking-widest font-semibold font-mono">Analysis Window</span>
                  <span className="text-[#0B7285] font-bold text-sm tracking-widest font-mono">
                    {fromYear} → {toYear} ({duration} YEARS DIFFERENTIAL)
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="text-xs text-[#10262B] uppercase tracking-widest font-semibold font-display flex items-center justify-between">
                    <span>High-Resolution Satellite Imagery Comparison</span>
                    <span className="text-[10px] text-[#5C7C82] font-mono">DRAG SLIDER TO INSPECT LAND COVER</span>
                  </div>
                  <BeforeAfterSlider
                    beforeImage={dataset.beforeImage}
                    afterImage={dataset.afterImage}
                    fromYear={fromYear}
                    toYear={toYear}
                    isMaximized={true}
                  />
                  <div className="text-[9px] text-[#5C7C82] text-center tracking-wider font-mono">
                    ← DRAG DIVIDER TO COMPARE BEFORE / AFTER SATELLITE SCENES →
                  </div>
                </div>

                {/* Timeline Replay inside left column */}
                <div className="bg-[#FFFFFF] border border-[#D2E4E6] rounded p-3.5 space-y-2.5">
                  <div className="text-[10px] text-[#5C7C82] uppercase tracking-widest font-semibold font-mono">Timeline Replay &amp; Snapshots</div>
                  <div className="flex items-center justify-between gap-2 px-2">
                    {[2000, 2005, 2010, 2015, 2020, 2025].map((y, i, arr) => (
                      <React.Fragment key={y}>
                        <div className="flex flex-col items-center gap-1">
                          <div className={`w-3.5 h-3.5 rounded-full border transition-all ${
                            y === fromYear ? 'bg-[#0B7285] border-[#0B7285] scale-125' :
                            y === toYear   ? 'bg-[#2F8F5B] border-[#2F8F5B] scale-125' :
                            y > fromYear && y < toYear ? 'bg-[#0B7285]/20 border-[#0B7285]/40' :
                            'bg-[#F2F8F8] border-[#D2E4E6]'
                          }`} />
                          <span className={`text-[10px] font-mono font-semibold ${
                            y === fromYear ? 'text-[#0B7285]' :
                            y === toYear   ? 'text-[#2F8F5B]' :
                            'text-[#5C7C82]'
                          }`}>{y}</span>
                        </div>
                        {i < arr.length - 1 && (
                          <div className={`flex-1 h-0.5 ${y >= fromYear && y < toYear ? 'bg-[#0B7285]/40' : 'bg-[#D2E4E6]'}`} />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column (5 cols): Intelligence Metrics & Analytics */}
              <div className="lg:col-span-5 space-y-4">
                {/* Change Metrics Grid */}
                <div className="space-y-2">
                  <div className="text-xs text-[#5C7C82] uppercase tracking-widest font-semibold font-mono">
                    Change Detection Metrics
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <MetricCard label="Built-up" before={before.landCover.builtUp} after={after.landCover.builtUp} icon={<Building2 className="w-3.5 h-3.5" />} />
                    <MetricCard label="Barren Land" before={before.landCover.barren} after={after.landCover.barren} icon={<BarChart3 className="w-3.5 h-3.5" />} />
                    <MetricCard label="Vegetation" before={before.landCover.vegetation} after={after.landCover.vegetation} icon={<TreePine className="w-3.5 h-3.5" />} />
                    <MetricCard label="Tree Canopy" before={before.landCover.trees} after={after.landCover.trees} icon={<TreePine className="w-3.5 h-3.5" />} />
                    <MetricCard label="Road Network" before={before.roadNetworkKm} after={after.roadNetworkKm} unit=" km" icon={<BarChart3 className="w-3.5 h-3.5" />} />
                    <MetricCard label="Water Bodies" before={before.landCover.water} after={after.landCover.water} icon={<Droplets className="w-3.5 h-3.5" />} />
                  </div>
                </div>

                {/* Land Cover Chart */}
                <div className="bg-[#FFFFFF] border border-[#D2E4E6] rounded p-3.5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] text-[#5C7C82] uppercase tracking-widest font-semibold font-mono">Land Cover Transformation</div>
                    <div className="flex items-center gap-3 text-[9px] text-[#5C7C82] font-mono">
                      <span className="flex items-center gap-1"><span className="w-2 h-0.5 bg-[#5C7C82] inline-block" />{fromYear}</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-1 rounded-sm bg-[#0B7285] inline-block" />{toYear}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <LandCoverBar label="Built-up Area" before={before.landCover.builtUp} after={after.landCover.builtUp} barColor="#0B7285" />
                    <LandCoverBar label="Vegetation Cover" before={before.landCover.vegetation} after={after.landCover.vegetation} barColor="#2F8F5B" />
                    <LandCoverBar label="Tree Canopy" before={before.landCover.trees} after={after.landCover.trees} barColor="#2F8F5B" />
                    <LandCoverBar label="Barren Land" before={before.landCover.barren} after={after.landCover.barren} barColor="#5C7C82" />
                    <LandCoverBar label="Water Bodies" before={before.landCover.water} after={after.landCover.water} barColor="#0B7285" />
                  </div>
                </div>

                {/* AI Insight */}
                <div className="bg-[#FFFFFF] border border-[#D2E4E6] rounded p-3.5 space-y-2">
                  <div className="flex items-center gap-2 text-[#0B7285]">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span className="text-[10px] font-bold uppercase tracking-widest font-mono">AI Intelligence Insight</span>
                  </div>
                  <p className="text-xs text-[#10262B] leading-relaxed font-body">
                    {dataset.aiInsight}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Standard Sidebar Layout */
            <>
              {/* Timeline badge */}
              <div className="flex items-center justify-between bg-[#FFFFFF] px-3.5 py-2 rounded-sm border border-[#D2E4E6]">
                <span className="text-[10px] text-[#5C7C82] uppercase tracking-widest font-semibold font-mono">Analysis Window</span>
                <span className="text-[#0B7285] font-bold text-xs tracking-widest font-mono">
                  {fromYear} → {toYear} · {duration} YR COMPARISON
                </span>
              </div>

              {/* Before / After slider */}
              <div className="space-y-2">
                <div className="text-[10px] text-[#5C7C82] uppercase tracking-widest font-semibold font-mono flex items-center justify-between">
                  <span>Satellite Imagery Comparison</span>
                  <button
                    onClick={() => setIsMaximized(true)}
                    className="text-[#0B7285] hover:underline text-[9px] flex items-center gap-1 font-mono cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>ENLARGE VIEW</span>
                  </button>
                </div>
                <BeforeAfterSlider
                  beforeImage={dataset.beforeImage}
                  afterImage={dataset.afterImage}
                  fromYear={fromYear}
                  toYear={toYear}
                  isMaximized={false}
                />
                <div className="text-[9px] text-[#5C7C82] text-center tracking-wider font-mono">
                  ← DRAG DIVIDER TO COMPARE BEFORE / AFTER →
                </div>
              </div>

              {/* Change Metrics Grid */}
              <div className="space-y-2">
                <div className="text-[10px] text-[#5C7C82] uppercase tracking-widest font-semibold font-mono">
                  Change Detection Metrics
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <MetricCard label="Built-up" before={before.landCover.builtUp} after={after.landCover.builtUp} icon={<Building2 className="w-3 h-3" />} />
                  <MetricCard label="Barren Land" before={before.landCover.barren} after={after.landCover.barren} icon={<BarChart3 className="w-3 h-3" />} />
                  <MetricCard label="Vegetation" before={before.landCover.vegetation} after={after.landCover.vegetation} icon={<TreePine className="w-3 h-3" />} />
                  <MetricCard label="Tree Canopy" before={before.landCover.trees} after={after.landCover.trees} icon={<TreePine className="w-3 h-3" />} />
                  <MetricCard label="Road Network" before={before.roadNetworkKm} after={after.roadNetworkKm} unit=" km" icon={<BarChart3 className="w-3 h-3" />} />
                  <MetricCard label="Water Bodies" before={before.landCover.water} after={after.landCover.water} icon={<Droplets className="w-3 h-3" />} />
                </div>
              </div>

              {/* Land Cover Chart */}
              <div className="bg-[#FFFFFF] border border-[#D2E4E6] rounded-sm p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] text-[#5C7C82] uppercase tracking-widest font-semibold font-mono">Land Cover Transformation</div>
                  <div className="flex items-center gap-3 text-[9px] text-[#5C7C82] font-mono">
                    <span className="flex items-center gap-1"><span className="w-2 h-0.5 bg-[#5C7C82] inline-block" />{fromYear}</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-1 rounded-sm bg-[#0B7285] inline-block" />{toYear}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <LandCoverBar label="Built-up Area"   before={before.landCover.builtUp}    after={after.landCover.builtUp}    barColor="#0B7285" />
                  <LandCoverBar label="Vegetation Cover" before={before.landCover.vegetation} after={after.landCover.vegetation} barColor="#2F8F5B" />
                  <LandCoverBar label="Tree Canopy"      before={before.landCover.trees}      after={after.landCover.trees}      barColor="#2F8F5B" />
                  <LandCoverBar label="Barren Land"      before={before.landCover.barren}     after={after.landCover.barren}     barColor="#5C7C82" />
                  <LandCoverBar label="Water Bodies"     before={before.landCover.water}      after={after.landCover.water}      barColor="#0B7285" />
                </div>
              </div>

              {/* Infrastructure + Green Cover */}
              <div className="grid grid-cols-2 gap-2 font-mono">
                <div className="bg-[#FFFFFF] border border-[#D2E4E6] rounded-sm p-2.5 space-y-2">
                  <div className="text-[9px] text-[#5C7C82] uppercase tracking-widest font-semibold">Infrastructure Expansion</div>
                  <div className="space-y-1.5">
                    <div>
                      <div className="text-[9px] text-[#5C7C82]">Road Network</div>
                      <div className="flex items-baseline gap-1.5 mt-0.5 font-mono">
                        <span className="text-[#5C7C82] font-semibold text-xs">{before.roadNetworkKm} km</span>
                        <span className="text-[#D2E4E6] text-[9px]">→</span>
                        <span className="text-[#0B7285] font-bold text-xs">{after.roadNetworkKm} km</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#FFFFFF] border border-[#D2E4E6] rounded-sm p-2.5 space-y-2 font-mono">
                  <div className="text-[9px] text-[#5C7C82] uppercase tracking-widest font-semibold">Green Cover Analysis</div>
                  <div className="space-y-1.5">
                    <div>
                      <div className="text-[9px] text-[#5C7C82]">Vegetation Cover</div>
                      <div className="flex items-baseline gap-1.5 mt-0.5 font-mono">
                        <span className="text-[#5C7C82] font-semibold text-xs">{before.landCover.vegetation}%</span>
                        <span className="text-[#D2E4E6] text-[9px]">→</span>
                        <span className="text-[#2F8F5B] font-bold text-xs">{after.landCover.vegetation}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Insight */}
              <div className="bg-[#FFFFFF] border border-[#D2E4E6] rounded-sm p-3 space-y-2">
                <div className="flex items-center gap-2 text-[#0B7285]">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[9px] font-bold uppercase tracking-widest font-mono">AI Intelligence Insight</span>
                </div>
                <p className="text-[10px] text-[#10262B] leading-relaxed font-body">
                  {dataset.aiInsight}
                </p>
              </div>

              {/* Timeline Replay */}
              <div className="bg-[#FFFFFF] border border-[#D2E4E6] rounded-sm p-2.5 space-y-2">
                <div className="text-[9px] text-[#5C7C82] uppercase tracking-widest font-semibold font-mono">Timeline Replay</div>
                <div className="flex items-center justify-between gap-1">
                  {[2000, 2005, 2010, 2015, 2020, 2025].map((y, i, arr) => (
                    <React.Fragment key={y}>
                      <div className="flex flex-col items-center gap-1">
                        <div className={`w-2.5 h-2.5 rounded-full border transition-all ${
                          y === fromYear ? 'bg-[#0B7285] border-[#0B7285] scale-125' :
                          y === toYear   ? 'bg-[#2F8F5B] border-[#2F8F5B] scale-125' :
                          y > fromYear && y < toYear ? 'bg-[#0B7285]/20 border-[#0B7285]/40' :
                          'bg-[#F2F8F8] border-[#D2E4E6]'
                        }`} />
                        <span className={`text-[8px] font-mono font-semibold ${
                          y === fromYear ? 'text-[#0B7285]' :
                          y === toYear   ? 'text-[#2F8F5B]' :
                          'text-[#5C7C82]'
                        }`}>{y}</span>
                      </div>
                      {i < arr.length - 1 && (
                        <div className={`flex-1 h-px ${y >= fromYear && y < toYear ? 'bg-[#0B7285]/40' : 'bg-[#D2E4E6]'}`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ══ Footer actions ══ */}
      <div className="px-4 py-3 bg-[#FFFFFF] border-t border-[#D2E4E6] flex items-center justify-between gap-3 shrink-0">
        <button
          onClick={() => setIsMaximized(!isMaximized)}
          className="bg-[#FFFFFF] hover:bg-[#F2F8F8] border border-[#D2E4E6] text-[#0B7285] py-2 px-3.5 rounded-sm transition-all duration-150 text-xs font-mono cursor-pointer font-semibold tracking-wider flex items-center gap-1.5"
        >
          {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          <span>{isMaximized ? 'RESTORE SIDEBAR' : 'FULLSCREEN VIEW'}</span>
        </button>

        <div className="flex items-center gap-2 font-mono">
          <button
            id="view-current-analysis-btn"
            onClick={onViewCurrentAnalysis}
            className="flex items-center justify-center gap-1.5 bg-[#0B7285] hover:bg-[#0B7285]/90 text-[#FFFFFF] font-semibold py-2 px-4 rounded-sm transition-all duration-150 cursor-pointer text-xs tracking-widest uppercase shadow-sm"
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>VIEW CURRENT ANALYSIS</span>
          </button>
          <button
            id="historical-close-btn"
            onClick={onClose}
            className="bg-[#FFFFFF] hover:bg-[#F2F8F8] border border-[#D2E4E6] text-[#5C7C82] hover:text-[#10262B] py-2 px-3 rounded-sm transition-all duration-150 text-xs font-semibold cursor-pointer tracking-wider"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
};
