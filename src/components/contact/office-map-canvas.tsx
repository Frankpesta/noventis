"use client";

import "leaflet/dist/leaflet.css";

import L from "leaflet";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

import { getOfficeDirectionsUrl, OFFICES, type OfficeId } from "@/lib/constants";
import { getMapBoundsPadding, getOfficesBounds, type UserLocation } from "@/lib/geo";
import { cn } from "@/lib/utils";

type OfficeMapCanvasProps = {
  activeOfficeId: OfficeId;
  userLocation: UserLocation | null;
  className?: string;
};

function officeMarkerIcon(active: boolean) {
  return L.divIcon({
    className: "",
    html: `<span class="office-map-marker ${active ? "office-map-marker--active" : ""}" aria-hidden="true"></span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -28],
  });
}

function userMarkerIcon() {
  return L.divIcon({
    className: "",
    html: `<span class="office-map-marker office-map-marker--user" aria-hidden="true"></span>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -12],
  });
}

const MAP_TILES = {
  light: {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  },
  dark: {
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
  },
} as const;

function isMapUsable(map: L.Map) {
  const container = map.getContainer();
  if (!container?.isConnected) return false;
  return container.clientWidth > 0 && container.clientHeight > 0;
}

function buildOfficeBounds(activeOfficeId: OfficeId, userLocation: UserLocation | null) {
  const active = OFFICES.find((o) => o.id === activeOfficeId)!;

  if (userLocation) {
    const bounds = L.latLngBounds(
      [userLocation.lat, userLocation.lng],
      [active.lat, active.lng],
    );
    OFFICES.forEach((office) => bounds.extend([office.lat, office.lng]));
    return bounds;
  }

  return L.latLngBounds(getOfficesBounds());
}

function fitMapToOffices(
  map: L.Map,
  activeOfficeId: OfficeId,
  userLocation: UserLocation | null,
) {
  if (!isMapUsable(map)) return;

  try {
    const bounds = buildOfficeBounds(activeOfficeId, userLocation);
    if (!bounds.isValid()) {
      map.setView([20, 0], 2, { animate: false });
      return;
    }

    const padding = getMapBoundsPadding().padding;
    map.invalidateSize({ animate: false });
    map.fitBounds(bounds, {
      padding,
      maxZoom: userLocation ? (userLocation.source === "browser" ? 8 : 5) : 4,
      animate: false,
    });
  } catch {
    map.setView([20, 0], 2, { animate: false });
  }
}

function scheduleFitMap(
  map: L.Map,
  activeOfficeId: OfficeId,
  userLocation: UserLocation | null,
  isCancelled: () => boolean,
) {
  map.whenReady(() => {
    if (isCancelled()) return;
    requestAnimationFrame(() => {
      if (isCancelled()) return;
      fitMapToOffices(map, activeOfficeId, userLocation);
    });
  });
}

export function OfficeMapCanvas({ activeOfficeId, userLocation, className }: OfficeMapCanvasProps) {
  const { resolvedTheme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const officeMarkersRef = useRef<L.Marker[]>([]);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const mapReadyRef = useRef(false);
  const viewRef = useRef({ activeOfficeId, userLocation });

  useEffect(() => {
    viewRef.current = { activeOfficeId, userLocation };
  }, [activeOfficeId, userLocation]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    let cancelled = false;
    const isCancelled = () => cancelled;

    const map = L.map(container, {
      scrollWheelZoom: false,
      attributionControl: true,
    }).setView([20, 0], 2);

    const isDark = document.documentElement.classList.contains("dark");
    const tiles = isDark ? MAP_TILES.dark : MAP_TILES.light;
    tileLayerRef.current = L.tileLayer(tiles.url, { attribution: tiles.attribution }).addTo(map);

    officeMarkersRef.current = OFFICES.map((office) => {
      const marker = L.marker([office.lat, office.lng], {
        icon: officeMarkerIcon(false),
      }).addTo(map);

      marker.bindPopup(`
        <div style="min-width:200px;font-family:system-ui,sans-serif">
          <p style="margin:0 0 8px;font-size:14px;font-weight:600;color:#002046">${office.label}</p>
          <p style="margin:0 0 8px;font-size:12px;line-height:1.5;color:#5c6169;white-space:pre-line">${office.address}</p>
          <a href="${getOfficeDirectionsUrl(office.id)}" target="_blank" rel="noopener noreferrer" style="font-size:12px;font-weight:600;color:#9a7420">Get directions →</a>
        </div>
      `);

      return marker;
    });

    mapRef.current = map;

    map.whenReady(() => {
      if (cancelled) return;
      mapReadyRef.current = true;
      const { activeOfficeId: officeId, userLocation: location } = viewRef.current;
      scheduleFitMap(map, officeId, location, isCancelled);
    });

    return () => {
      cancelled = true;
      mapReadyRef.current = false;
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      officeMarkersRef.current = [];
      userMarkerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReadyRef.current) return;

    let cancelled = false;
    const isCancelled = () => cancelled;

    officeMarkersRef.current.forEach((marker, index) => {
      const office = OFFICES[index]!;
      marker.setIcon(officeMarkerIcon(office.id === activeOfficeId));
    });

    if (userLocation) {
      if (!userMarkerRef.current) {
        userMarkerRef.current = L.marker([userLocation.lat, userLocation.lng], {
          icon: userMarkerIcon(),
        }).addTo(map);
      } else {
        userMarkerRef.current.setLatLng([userLocation.lat, userLocation.lng]);
      }

      const cityLine = userLocation.city
        ? `<p style="margin:4px 0 0;font-size:12px;color:#5c6169">${userLocation.city}</p>`
        : "";
      userMarkerRef.current.bindPopup(`
        <p style="margin:0;font-size:12px;font-weight:600;color:#002046">You are here (approximate)</p>
        ${cityLine}
      `);
    } else if (userMarkerRef.current) {
      userMarkerRef.current.remove();
      userMarkerRef.current = null;
    }

    scheduleFitMap(map, activeOfficeId, userLocation, isCancelled);

    return () => {
      cancelled = true;
    };
  }, [activeOfficeId, userLocation]);

  useEffect(() => {
    const map = mapRef.current;
    const layer = tileLayerRef.current;
    if (!map || !layer || !mapReadyRef.current) return;

    let cancelled = false;

    const isDark = resolvedTheme === "dark";
    const tiles = isDark ? MAP_TILES.dark : MAP_TILES.light;
    layer.remove();
    tileLayerRef.current = L.tileLayer(tiles.url, { attribution: tiles.attribution }).addTo(map);

    scheduleFitMap(
      map,
      viewRef.current.activeOfficeId,
      viewRef.current.userLocation,
      () => cancelled,
    );

    return () => {
      cancelled = true;
    };
  }, [resolvedTheme]);

  return (
    <div
      ref={containerRef}
      className={cn("h-full w-full z-0", className)}
      role="application"
      aria-label="Map showing Noventis office locations"
    />
  );
}
