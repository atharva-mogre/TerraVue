/**
 * TerraVue — Historical Satellite Analysis Demo Datasets
 */

export interface LandCoverSnapshot {
  barren: number;      // % of area that is barren / open land
  vegetation: number;  // % dense vegetation / forest
  trees: number;       // % tree canopy cover
  builtUp: number;     // % construction / built-up area
  water: number;       // % water bodies
}

export interface YearSnapshot {
  year: number;
  landCover: LandCoverSnapshot;
  roadNetworkKm: number;
}

export interface HistoricalDataset {
  id: string;
  location: string;
  lat: number;
  lon: number;
  beforeImage: string;
  afterImage: string;
  aiInsight: string;
  snapshots: Record<number, YearSnapshot>;
}

// ---------------------------------------------------------------------------
// Campus Datasets
// ---------------------------------------------------------------------------

export const VIT_CHENNAI_HISTORICAL: HistoricalDataset = {
  id: 'vit-chennai',
  location: 'VIT Chennai Campus',
  lat: 12.8406,
  lon: 80.1534,
  beforeImage: '/images/vit-2005.png',
  afterImage: '/images/vit-2025.png',
  aiInsight:
    'Between 2005 and 2025, the selected VIT Chennai region demonstrates substantial urban and infrastructure expansion. Built-up area surged from 4% to 31% while barren land contracted sharply from 68% to 18%, indicating aggressive campus construction activity. The road network expanded 400% — from 10 km to 50 km — reflecting major connectivity improvements across the campus. Simultaneously, vegetation and tree canopy grew from 26% to 46%, indicating deliberate greening initiatives alongside infrastructure development.',
  snapshots: {
    2000: { year: 2000, landCover: { barren: 80, vegetation: 12, trees: 4, builtUp: 2, water: 2 }, roadNetworkKm: 4 },
    2005: { year: 2005, landCover: { barren: 76, vegetation: 14, trees: 5, builtUp: 3, water: 2 }, roadNetworkKm: 6 },
    2010: { year: 2010, landCover: { barren: 68, vegetation: 18, trees: 8, builtUp: 4, water: 2 }, roadNetworkKm: 10 },
    2015: { year: 2015, landCover: { barren: 48, vegetation: 20, trees: 14, builtUp: 14, water: 4 }, roadNetworkKm: 24 },
    2020: { year: 2020, landCover: { barren: 28, vegetation: 22, trees: 18, builtUp: 27, water: 5 }, roadNetworkKm: 38 },
    2025: { year: 2025, landCover: { barren: 18, vegetation: 24, trees: 22, builtUp: 31, water: 5 }, roadNetworkKm: 50 },
  },
};

export const IIT_BOMBAY_HISTORICAL: HistoricalDataset = {
  id: 'iit-bombay',
  location: 'IIT Bombay',
  lat: 19.1334,
  lon: 72.9133,
  beforeImage: '/images/iitb-2010.png',
  afterImage: '/images/iitb-2025.png',
  aiInsight:
    'From 2010 to 2025, the Powai lakefront and IIT Bombay perimeter experienced intensive research park and residential block additions. Built-up density expanded by +18%, while maintaining crucial green canopy corridors adjacent to Sanjay Gandhi National Park buffer zones.',
  snapshots: {
    2000: { year: 2000, landCover: { barren: 40, vegetation: 35, trees: 15, builtUp: 8, water: 2 }, roadNetworkKm: 12 },
    2005: { year: 2005, landCover: { barren: 35, vegetation: 35, trees: 16, builtUp: 12, water: 2 }, roadNetworkKm: 16 },
    2010: { year: 2010, landCover: { barren: 30, vegetation: 34, trees: 18, builtUp: 16, water: 2 }, roadNetworkKm: 20 },
    2015: { year: 2015, landCover: { barren: 22, vegetation: 32, trees: 20, builtUp: 24, water: 2 }, roadNetworkKm: 28 },
    2020: { year: 2020, landCover: { barren: 15, vegetation: 30, trees: 22, builtUp: 31, water: 2 }, roadNetworkKm: 35 },
    2025: { year: 2025, landCover: { barren: 10, vegetation: 28, trees: 24, builtUp: 36, water: 2 }, roadNetworkKm: 42 },
  },
};

export const IIT_DELHI_HISTORICAL: HistoricalDataset = {
  id: 'iit-delhi',
  location: 'IIT Delhi',
  lat: 28.5450,
  lon: 77.1926,
  beforeImage: '/images/iitd-2005.png',
  afterImage: '/images/iitd-2025.png',
  aiInsight:
    'Analyzing the Hauz Khas campus footprint between 2005 and 2025 shows targeted vertical expansion of academic complexes and multi-story hostel infrastructure with high canopy preservation along the primary avenues.',
  snapshots: {
    2000: { year: 2000, landCover: { barren: 30, vegetation: 40, trees: 18, builtUp: 10, water: 2 }, roadNetworkKm: 15 },
    2005: { year: 2005, landCover: { barren: 25, vegetation: 40, trees: 19, builtUp: 14, water: 2 }, roadNetworkKm: 18 },
    2010: { year: 2010, landCover: { barren: 20, vegetation: 38, trees: 20, builtUp: 20, water: 2 }, roadNetworkKm: 22 },
    2015: { year: 2015, landCover: { barren: 15, vegetation: 36, trees: 22, builtUp: 25, water: 2 }, roadNetworkKm: 28 },
    2020: { year: 2020, landCover: { barren: 10, vegetation: 34, trees: 23, builtUp: 31, water: 2 }, roadNetworkKm: 33 },
    2025: { year: 2025, landCover: { barren: 6, vegetation: 32, trees: 24, builtUp: 36, water: 2 }, roadNetworkKm: 38 },
  },
};

export const IIM_AHMEDABAD_HISTORICAL: HistoricalDataset = {
  id: 'iim-ahmedabad',
  location: 'IIM Ahmedabad',
  lat: 23.0300,
  lon: 72.5340,
  beforeImage: '/images/iima-2015.png',
  afterImage: '/images/iima-2025.png',
  aiInsight:
    'Between 2015 and 2025, the IIM Ahmedabad precinct underwent significant institutional expansion with modern building clusters integrated around historic brick architectural zones.',
  snapshots: {
    2000: { year: 2000, landCover: { barren: 50, vegetation: 25, trees: 12, builtUp: 10, water: 3 }, roadNetworkKm: 8 },
    2005: { year: 2005, landCover: { barren: 45, vegetation: 26, trees: 14, builtUp: 12, water: 3 }, roadNetworkKm: 11 },
    2010: { year: 2010, landCover: { barren: 38, vegetation: 27, trees: 15, builtUp: 17, water: 3 }, roadNetworkKm: 15 },
    2015: { year: 2015, landCover: { barren: 30, vegetation: 28, trees: 16, builtUp: 23, water: 3 }, roadNetworkKm: 20 },
    2020: { year: 2020, landCover: { barren: 20, vegetation: 28, trees: 18, builtUp: 31, water: 3 }, roadNetworkKm: 26 },
    2025: { year: 2025, landCover: { barren: 12, vegetation: 28, trees: 20, builtUp: 37, water: 3 }, roadNetworkKm: 32 },
  },
};

export const HISTORICAL_DATASETS: Record<string, HistoricalDataset> = {
  'vit-chennai': VIT_CHENNAI_HISTORICAL,
  'iit-bombay': IIT_BOMBAY_HISTORICAL,
  'iit-delhi': IIT_DELHI_HISTORICAL,
  'iim-ahmedabad': IIM_AHMEDABAD_HISTORICAL,
};

export function getHistoricalDataset(
  locationNameOrId?: string | null,
  lat?: number,
  lon?: number
): HistoricalDataset {
  // 1. Proximity matching by center latitude / longitude coordinates (within ~30km)
  if (typeof lat === 'number' && typeof lon === 'number') {
    if (Math.hypot(lat - 12.8406, lon - 80.1534) < 0.3) return VIT_CHENNAI_HISTORICAL;
    if (Math.hypot(lat - 19.1334, lon - 72.9133) < 0.3) return IIT_BOMBAY_HISTORICAL;
    if (Math.hypot(lat - 28.5450, lon - 77.1926) < 0.3) return IIT_DELHI_HISTORICAL;
    if (Math.hypot(lat - 23.0300, lon - 72.5340) < 0.3) return IIM_AHMEDABAD_HISTORICAL;
  }

  // 2. Name matching by location string
  if (locationNameOrId) {
    const normalized = locationNameOrId.toLowerCase();
    if (normalized.includes('bombay') || normalized.includes('iitb') || normalized.includes('powai') || normalized.includes('mumbai')) return IIT_BOMBAY_HISTORICAL;
    if (normalized.includes('delhi') || normalized.includes('iitd') || normalized.includes('hauz')) return IIT_DELHI_HISTORICAL;
    if (normalized.includes('ahmedabad') || normalized.includes('iima')) return IIM_AHMEDABAD_HISTORICAL;
    if (normalized.includes('vit') || normalized.includes('chennai')) return VIT_CHENNAI_HISTORICAL;
    if (HISTORICAL_DATASETS[locationNameOrId]) return HISTORICAL_DATASETS[locationNameOrId];
  }

  return VIT_CHENNAI_HISTORICAL;
}

import type { BoundingBox } from '../utils/geographic';

export const AVAILABLE_YEARS = [2000, 2005, 2010, 2015, 2020, 2025] as const;

/** Preset bounding boxes for academic demo campuses */
export const CAMPUS_BBOXES: Record<string, BoundingBox> = {
  'vit-chennai': {
    west: 80.1450,
    east: 80.1634,
    south: 12.8300,
    north: 12.8520,
  },
  'iit-bombay': {
    west: 72.9050,
    east: 72.9234,
    south: 19.1250,
    north: 19.1420,
  },
  'iit-delhi': {
    west: 77.1830,
    east: 77.2020,
    south: 28.5370,
    north: 28.5530,
  },
  'iim-ahmedabad': {
    west: 72.5250,
    east: 72.5430,
    south: 23.0220,
    north: 23.0380,
  },
};

export const VIT_CHENNAI_BBOX = CAMPUS_BBOXES['vit-chennai'];
