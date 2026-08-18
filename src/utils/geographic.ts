import * as turf from '@turf/turf';

export interface BoundingBox {
  west: number;
  south: number;
  east: number;
  north: number;
}

export interface RegionAnalysisData {
  bbox: BoundingBox;
  centerLat: number;
  centerLon: number;
  areaKm2: number;
  widthKm: number;
  heightKm: number;
  formattedCenter: string;
  formattedBounds: string;
}

/**
 * Format decimal degrees to string with N/S E/W suffix
 */
export function formatCoordinate(lat: number, lon: number): string {
  const latStr = `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'}`;
  const lonStr = `${Math.abs(lon).toFixed(4)}° ${lon >= 0 ? 'E' : 'W'}`;
  return `${latStr}, ${lonStr}`;
}

/**
 * Calculate geographic area and dimensions from bounding box coordinates
 */
export function calculateRegionData(bbox: BoundingBox): RegionAnalysisData {
  const { west, south, east, north } = bbox;

  const centerLat = (south + north) / 2;
  const centerLon = (west + east) / 2;

  // Turf polygon for precise geodesic surface area
  const polygon = turf.polygon([
    [
      [west, south],
      [east, south],
      [east, north],
      [west, north],
      [west, south],
    ],
  ]);

  const areaM2 = turf.area(polygon);
  const areaKm2 = areaM2 / 1000000;

  // Calculate width and height in km along center lines
  const southWest = turf.point([west, south]);
  const southEast = turf.point([east, south]);
  const northWest = turf.point([west, north]);

  const widthKm = turf.distance(southWest, southEast, { units: 'kilometers' });
  const heightKm = turf.distance(southWest, northWest, { units: 'kilometers' });

  const formattedCenter = formatCoordinate(centerLat, centerLon);
  const formattedBounds = `SW [${south.toFixed(3)}°, ${west.toFixed(3)}°] → NE [${north.toFixed(3)}°, ${east.toFixed(3)}°]`;

  return {
    bbox,
    centerLat,
    centerLon,
    areaKm2,
    widthKm,
    heightKm,
    formattedCenter,
    formattedBounds,
  };
}
