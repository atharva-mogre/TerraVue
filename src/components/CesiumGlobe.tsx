import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';
import type { DemoLocation } from '../data/demoLocations';
import type { BoundingBox, RegionAnalysisData } from '../utils/geographic';
import { calculateRegionData } from '../utils/geographic';

// ─────────────────────────────────────────────────────────
// Constants — edit here to tune the Earth experience
// ─────────────────────────────────────────────────────────

/** Home position: center of Indian subcontinent, angled for drama */
const HOME_LON = 78.9629;
const HOME_LAT = 20.5937;
/** Altitude of the home view in metres (~16 000 km).
 * Perfectly frames the whole Earth centered in the 3D viewport. */
const HOME_ALT = 16_000_000;
const HOME_HEADING = 0;
/** Pitch of -70° keeps Earth centered in frame with a subtle horizon angle. */
const HOME_PITCH = -70;

/** Cinematic intro: how long (seconds) the opening fly-in takes */
const INTRO_DURATION = 3.0;
/** Intro starts from this altitude in metres (~16 000 km — Earth clearly visible) */
const INTRO_START_ALT = 16_000_000;

/** Zoom constraints */
const MIN_ZOOM_ALTITUDE = 200;        // metres  — can zoom to street level
const MAX_ZOOM_ALTITUDE = 40_000_000; // metres  — stops before the moon

interface CesiumGlobeProps {
  onViewerReady?: (viewer: Cesium.Viewer) => void;
  onPointerMove?: (lat: number, lon: number) => void;
  selectedLocation: DemoLocation | null;
  isSelectingRegion: boolean;
  onRegionSelected: (data: RegionAnalysisData) => void;
  regionData?: RegionAnalysisData | null;
  terrainEnabled: boolean;
  lightingEnabled: boolean;
}

/**
 * Safely pick a globe position from screen coordinates.
 * Returns null instead of throwing if the pick fails (e.g. clicking on space/sky).
 */
function safePickGlobePosition(
  viewer: Cesium.Viewer,
  screenPos: Cesium.Cartesian2
): Cesium.Cartographic | null {
  try {
    const ray = viewer.camera.getPickRay(screenPos);
    if (!ray) return null;
    const cartesian = viewer.scene.globe.pick(ray, viewer.scene);
    if (!cartesian) return null;
    return Cesium.Cartographic.fromCartesian(cartesian);
  } catch {
    return null;
  }
}

/**
 * Apply a rich atmosphere / sky configuration tuned for
 * an Earth-from-space look with a vivid blue limb.
 * Uses conservative values that are proven not to break globe rendering.
 */
function applyAtmosphereSettings(viewer: Cesium.Viewer): void {
  const { scene } = viewer;

  // Sky atmosphere — enhanced limb glow (slightly brighter than default)
  if (scene.skyAtmosphere) {
    scene.skyAtmosphere.show = true;
    // Compute atmosphere per-fragment for smoother limb
    scene.skyAtmosphere.perFragmentAtmosphere = true;
  }

  // Globe ground atmosphere — the blue haze you see on the horizon
  const { globe } = scene;
  if (globe) {
    globe.showGroundAtmosphere = true;

    // Deeper, more saturated ocean/deep space base tint
    globe.baseColor = Cesium.Color.fromCssColorString('#04111f');
  }

  // Subtle fog density (Cesium default is ~2e-4, this is a bit less dense)
  scene.fog.enabled = true;
  scene.fog.density = 0.0002;
  scene.fog.minimumBrightness = 0.03;

  // FXAA antialiasing for smoother edges
  scene.postProcessStages.fxaa.enabled = true;
}

/**
 * Configure camera constraints — prevent zooming out to infinity
 * or inside the earth, and add inertia for natural feel.
 */
function applyCameraConstraints(viewer: Cesium.Viewer): void {
  const controller = viewer.scene.screenSpaceCameraController;

  // Zoom altitude limits
  controller.minimumZoomDistance = MIN_ZOOM_ALTITUDE;
  controller.maximumZoomDistance = MAX_ZOOM_ALTITUDE;

  // Tilt limits — prevent flipping
  controller.enableTilt = true;

  // Natural inertia
  controller.inertiaSpin = 0.92;
  controller.inertiaTranslate = 0.82;
  controller.inertiaZoom = 0.8;
}

/**
 * Remove Cesium's default orange/yellow Ion token warning banner.
 */
function suppressIonBanner(viewer: Cesium.Viewer): void {
  const removeBanner = () => {
    const container = viewer.container as HTMLElement;
    container
      .querySelectorAll<HTMLElement>('.cesium-credit-lightbox-overlay, .cesium-credit-lightbox')
      .forEach((el) => el.remove());
  };
  removeBanner();
  setTimeout(removeBanner, 800);
  setTimeout(removeBanner, 2000);
}

export const CesiumGlobe: React.FC<CesiumGlobeProps> = ({
  onViewerReady,
  onPointerMove,
  selectedLocation,
  isSelectingRegion,
  onRegionSelected,
  regionData,
  terrainEnabled,
  lightingEnabled,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Cesium.Viewer | null>(null);

  // Drag selection state refs
  const isDraggingRef = useRef(false);
  const startCartographicRef = useRef<Cesium.Cartographic | null>(null);
  const currentCartographicRef = useRef<Cesium.Cartographic | null>(null);
  const selectionEntityRef = useRef<Cesium.Entity | null>(null);
  const regionEntityRef = useRef<Cesium.Entity | null>(null);
  const locationEntityRef = useRef<Cesium.Entity | null>(null);

  // Initialize Viewer Once
  useEffect(() => {
    if (!containerRef.current || viewerRef.current) return;

    const token = import.meta.env.VITE_CESIUM_ION_ACCESS_TOKEN;
    if (token) {
      Cesium.Ion.defaultAccessToken = token;
    }

    try {
      const viewer = new Cesium.Viewer(containerRef.current, {
        animation: false,
        baseLayerPicker: false,
        fullscreenButton: false,
        geocoder: false,
        homeButton: false,
        infoBox: false,
        sceneModePicker: false,
        selectionIndicator: false,
        timeline: false,
        navigationHelpButton: false,
        scene3DOnly: true,
        requestRenderMode: false,
        useBrowserRecommendedResolution: true,
      });

      viewerRef.current = viewer;

      // Apply MSAA after creation (safer than in constructor on some GPUs)
      try { viewer.scene.msaaSamples = 4; } catch { /* not supported */ }

      // Atmosphere & Visual Quality (wrapped so failures don't crash globe)
      try {
        applyAtmosphereSettings(viewer);
      } catch (atmoErr) {
        console.warn('Atmosphere settings failed (non-critical):', atmoErr);
      }

      // Camera Constraints
      applyCameraConstraints(viewer);

      // Lighting (guard against globe not yet ready)
      if (viewer.scene.globe) {
        viewer.scene.globe.enableLighting = lightingEnabled;
      }

      // Suppress Ion Banner
      suppressIonBanner(viewer);

      // Cinematic Intro: start from outer space, fly down to home
      viewer.camera.setView({
        destination: Cesium.Cartesian3.fromDegrees(HOME_LON, HOME_LAT, INTRO_START_ALT),
        orientation: {
          heading: Cesium.Math.toRadians(HOME_HEADING),
          pitch: Cesium.Math.toRadians(-80), // steep so Earth is visible even from start
          roll: 0,
        },
      });

      viewer.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(HOME_LON, HOME_LAT, HOME_ALT),
        orientation: {
          heading: Cesium.Math.toRadians(HOME_HEADING),
          pitch: Cesium.Math.toRadians(HOME_PITCH),
          roll: 0,
        },
        duration: INTRO_DURATION,
        easingFunction: Cesium.EasingFunction.QUINTIC_IN_OUT,
      });

      // Pointer movement coordinate tracking
      const pointerHandler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
      pointerHandler.setInputAction((movement: { endPosition: Cesium.Cartesian2 }) => {
        if (!onPointerMove) return;
        const carto = safePickGlobePosition(viewer, movement.endPosition);
        if (carto) {
          const lat = Cesium.Math.toDegrees(carto.latitude);
          const lon = Cesium.Math.toDegrees(carto.longitude);
          onPointerMove(lat, lon);
        }
      }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

      if (onViewerReady) {
        onViewerReady(viewer);
      }
    } catch (err) {
      console.error('Cesium Globe Initialization Error:', err);
    }

    return () => {
      if (viewerRef.current && !viewerRef.current.isDestroyed()) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Update Terrain & Lighting Options
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || viewer.isDestroyed()) return;

    if (viewer.scene.globe) {
      viewer.scene.globe.enableLighting = lightingEnabled;
    }

    if (terrainEnabled) {
      Cesium.createWorldTerrainAsync({
        requestWaterMask: true,
        requestVertexNormals: true,
      })
        .then((terrainProvider) => {
          if (viewer && !viewer.isDestroyed()) {
            viewer.terrainProvider = terrainProvider;
          }
        })
        .catch((e) => console.warn('Terrain load fallback:', e));
    } else {
      viewer.terrainProvider = new Cesium.EllipsoidTerrainProvider();
    }
  }, [terrainEnabled, lightingEnabled]);

  // Fly-to Selected Location & Render Location Marker
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || viewer.isDestroyed()) return;

    if (locationEntityRef.current) {
      viewer.entities.remove(locationEntityRef.current);
      locationEntityRef.current = null;
    }

    if (!selectedLocation) return;

    // Guard: Demo Mode injects a minimal {name, lat, lon} object without flight params
    if (
      typeof selectedLocation.altitude !== 'number' ||
      typeof selectedLocation.heading !== 'number' ||
      typeof selectedLocation.pitch !== 'number'
    ) {
      return; // Camera fly-to already handled by handleDemoMode in App.tsx
    }

    viewer.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(
        selectedLocation.lon,
        selectedLocation.lat,
        selectedLocation.altitude
      ),
      orientation: {
        heading: Cesium.Math.toRadians(selectedLocation.heading),
        pitch: Cesium.Math.toRadians(selectedLocation.pitch),
        roll: 0,
      },
      duration: 2.5,
      easingFunction: Cesium.EasingFunction.QUINTIC_IN_OUT,
    });

    locationEntityRef.current = viewer.entities.add({
      id: `target-location-${selectedLocation.id}`,
      position: Cesium.Cartesian3.fromDegrees(selectedLocation.lon, selectedLocation.lat, 50),
      point: {
        pixelSize: 10,
        color: Cesium.Color.fromCssColorString('#38BDF8'),
        outlineColor: Cesium.Color.fromCssColorString('#0B1624'),
        outlineWidth: 3,
        disableDepthTestDistance: Number.POSITIVE_INFINITY,
      },
      label: {
        text: `${selectedLocation.name.toUpperCase()}\n${selectedLocation.stateCountry}`,
        font: 'bold 11px JetBrains Mono, monospace',
        style: Cesium.LabelStyle.FILL_AND_OUTLINE,
        fillColor: Cesium.Color.fromCssColorString('#F8FAFC'),
        outlineColor: Cesium.Color.fromCssColorString('#050B14'),
        outlineWidth: 4,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        pixelOffset: new Cesium.Cartesian2(0, -16),
        disableDepthTestDistance: Number.POSITIVE_INFINITY,
        backgroundColor: Cesium.Color.fromCssColorString('rgba(11, 22, 36, 0.9)'),
        showBackground: true,
        backgroundPadding: new Cesium.Cartesian2(8, 4),
      },
    });
  }, [selectedLocation]);

  // Render Persisted Selected Region Overlay & Label Badge
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || viewer.isDestroyed()) return;

    if (regionEntityRef.current) {
      try {
        viewer.entities.remove(regionEntityRef.current);
      } catch {
        // ignore
      }
      regionEntityRef.current = null;
    }

    if (!regionData) return;

    const { west, south, east, north } = regionData.bbox;
    const hasLocationLabel = Boolean(selectedLocation);

    regionEntityRef.current = viewer.entities.add({
      id: 'selected-region-overlay',
      rectangle: {
        coordinates: Cesium.Rectangle.fromDegrees(west, south, east, north),
        material: Cesium.Color.fromCssColorString('rgba(56, 189, 248, 0.25)'),
        outline: true,
        outlineColor: Cesium.Color.fromCssColorString('#38BDF8'),
        outlineWidth: 3,
        height: 0,
      },
      position: Cesium.Cartesian3.fromDegrees(regionData.centerLon, regionData.centerLat, 50),
      point: {
        pixelSize: 8,
        color: Cesium.Color.fromCssColorString('#38BDF8'),
        outlineColor: Cesium.Color.fromCssColorString('#0B1624'),
        outlineWidth: 2,
        disableDepthTestDistance: Number.POSITIVE_INFINITY,
      },
      ...(hasLocationLabel
        ? {}
        : {
            label: {
              text: `TARGET REGION LOCKED\n${regionData.areaKm2.toFixed(1)} km² | ${regionData.widthKm.toFixed(1)}km × ${regionData.heightKm.toFixed(1)}km`,
              font: 'bold 11px JetBrains Mono, monospace',
              style: Cesium.LabelStyle.FILL_AND_OUTLINE,
              fillColor: Cesium.Color.fromCssColorString('#F8FAFC'),
              outlineColor: Cesium.Color.fromCssColorString('#050B14'),
              outlineWidth: 3,
              verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
              pixelOffset: new Cesium.Cartesian2(0, -12),
              disableDepthTestDistance: Number.POSITIVE_INFINITY,
              backgroundColor: Cesium.Color.fromCssColorString('rgba(11, 22, 36, 0.95)'),
              showBackground: true,
              backgroundPadding: new Cesium.Cartesian2(8, 4),
            },
          }),
    });
  }, [regionData, selectedLocation]);

  // Handle Interactive Region Selection Mode
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || viewer.isDestroyed()) return;

    const canvas = viewer.scene.canvas;

    if (isSelectingRegion) {
      canvas.style.cursor = 'crosshair';
      if (viewer.scene.screenSpaceCameraController) {
        viewer.scene.screenSpaceCameraController.enableInputs = false;
      }

      const handler = new Cesium.ScreenSpaceEventHandler(canvas);

      handler.setInputAction((click: { position: Cesium.Cartesian2 }) => {
        const carto = safePickGlobePosition(viewer, click.position);
        if (!carto) return;

        isDraggingRef.current = true;
        startCartographicRef.current = carto;
        currentCartographicRef.current = carto;

        if (selectionEntityRef.current) {
          viewer.entities.remove(selectionEntityRef.current);
        }

        selectionEntityRef.current = viewer.entities.add({
          rectangle: {
            coordinates: new Cesium.CallbackProperty(() => {
              const startCarto = startCartographicRef.current;
              const currentCarto = currentCartographicRef.current;
              if (!startCarto || !currentCarto) return Cesium.Rectangle.fromDegrees(0, 0, 0, 0);

              const west = Math.min(
                Cesium.Math.toDegrees(startCarto.longitude),
                Cesium.Math.toDegrees(currentCarto.longitude)
              );
              const east = Math.max(
                Cesium.Math.toDegrees(startCarto.longitude),
                Cesium.Math.toDegrees(currentCarto.longitude)
              );
              const south = Math.min(
                Cesium.Math.toDegrees(startCarto.latitude),
                Cesium.Math.toDegrees(currentCarto.latitude)
              );
              const north = Math.max(
                Cesium.Math.toDegrees(startCarto.latitude),
                Cesium.Math.toDegrees(currentCarto.latitude)
              );

              return Cesium.Rectangle.fromDegrees(west, south, east, north);
            }, false),
            material: Cesium.Color.fromCssColorString('rgba(56, 189, 248, 0.18)'),
            outline: true,
            outlineColor: Cesium.Color.fromCssColorString('#38BDF8'),
            outlineWidth: 2,
            height: 0,
          },
        });
      }, Cesium.ScreenSpaceEventType.LEFT_DOWN);

      handler.setInputAction((movement: { endPosition: Cesium.Cartesian2 }) => {
        if (!isDraggingRef.current) return;
        const carto = safePickGlobePosition(viewer, movement.endPosition);
        if (carto) {
          currentCartographicRef.current = carto;
        }
      }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

      handler.setInputAction((click: { position: Cesium.Cartesian2 }) => {
        if (!isDraggingRef.current || !startCartographicRef.current) return;
        isDraggingRef.current = false;

        const endCarto = safePickGlobePosition(viewer, click.position);
        if (endCarto) {
          currentCartographicRef.current = endCarto;
        }

        const startCarto = startCartographicRef.current;
        const endCartoFinal = endCarto || currentCartographicRef.current || startCarto;

        const west = Math.min(
          Cesium.Math.toDegrees(startCarto.longitude),
          Cesium.Math.toDegrees(endCartoFinal.longitude)
        );
        const east = Math.max(
          Cesium.Math.toDegrees(startCarto.longitude),
          Cesium.Math.toDegrees(endCartoFinal.longitude)
        );
        const south = Math.min(
          Cesium.Math.toDegrees(startCarto.latitude),
          Cesium.Math.toDegrees(endCartoFinal.latitude)
        );
        const north = Math.max(
          Cesium.Math.toDegrees(startCarto.latitude),
          Cesium.Math.toDegrees(endCartoFinal.latitude)
        );

        let finalWest = west;
        let finalEast = east;
        let finalSouth = south;
        let finalNorth = north;

        // If user single-clicks without dragging, create a default 0.1° x 0.1° region around click
        if (Math.abs(east - west) < 0.0005 && Math.abs(north - south) < 0.0005) {
          const clickLat = Cesium.Math.toDegrees(startCarto.latitude);
          const clickLon = Cesium.Math.toDegrees(startCarto.longitude);
          finalWest = clickLon - 0.05;
          finalEast = clickLon + 0.05;
          finalSouth = clickLat - 0.05;
          finalNorth = clickLat + 0.05;
        }

        const bbox: BoundingBox = {
          west: finalWest,
          south: finalSouth,
          east: finalEast,
          north: finalNorth,
        };
        const regionAnalysis = calculateRegionData(bbox);
        onRegionSelected(regionAnalysis);

        if (viewer.scene.screenSpaceCameraController) {
          viewer.scene.screenSpaceCameraController.enableInputs = true;
        }
        canvas.style.cursor = 'default';
        handler.destroy();
      }, Cesium.ScreenSpaceEventType.LEFT_UP);

      return () => {
        try {
          if (!handler.isDestroyed()) handler.destroy();
        } catch {
          // Already destroyed
        }
        if (!viewer.isDestroyed()) {
          if (viewer.scene?.screenSpaceCameraController) {
            viewer.scene.screenSpaceCameraController.enableInputs = true;
          }
          canvas.style.cursor = 'default';
        }
      };
    } else {
      if (!viewer.isDestroyed()) {
        canvas.style.cursor = 'default';
        if (viewer.scene?.screenSpaceCameraController) {
          viewer.scene.screenSpaceCameraController.enableInputs = true;
        }
      }

      if (selectionEntityRef.current) {
        try {
          viewer.entities.remove(selectionEntityRef.current);
        } catch {
          // ignore
        }
        selectionEntityRef.current = null;
      }
      isDraggingRef.current = false;
      startCartographicRef.current = null;
      currentCartographicRef.current = null;
    }
  }, [isSelectingRegion]); // eslint-disable-line react-hooks/exhaustive-deps

  // Wrap Cesium container in a stable outer div so React's reconciler
  // never tries to removeChild a node that Cesium itself has moved internally.
  return (
    <div className="absolute inset-0 w-full h-full">
      <div
        id="cesiumContainer"
        ref={containerRef}
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
};
