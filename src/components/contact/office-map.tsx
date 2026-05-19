"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

import { getOfficeDirectionsUrl, OFFICES, type OfficeId } from "@/lib/constants";
import { formatGeoSourceLabel, getNearestOfficeId, type UserLocation } from "@/lib/geo";
import { cn } from "@/lib/utils";
import { MaterialIcon } from "@/components/shared/material-icon";

const OfficeMapCanvas = dynamic(
  () => import("@/components/contact/office-map-canvas").then((m) => m.OfficeMapCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-surface-container-low">
        <p className="text-sm text-on-surface-variant">Loading map…</p>
      </div>
    ),
  },
);

type GeoApiResponse = {
  userLocation: UserLocation | null;
  nearestOfficeId: OfficeId;
};

export function OfficeMap() {
  const [activeOfficeId, setActiveOfficeId] = useState<OfficeId>("us");
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [geoHint, setGeoHint] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);
  const [geoLoaded, setGeoLoaded] = useState(false);
  const [mapMounted, setMapMounted] = useState(false);

  useEffect(() => {
    setMapMounted(true);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadGeo() {
      try {
        const res = await fetch("/api/geo");
        if (!res.ok) return;
        const data = (await res.json()) as GeoApiResponse;
        if (cancelled) return;

        if (data.userLocation) {
          setUserLocation(data.userLocation);
          setGeoHint(formatGeoSourceLabel(data.userLocation.source));
        }
        setActiveOfficeId(data.nearestOfficeId);
      } catch {
        /* keep defaults */
      } finally {
        if (!cancelled) setGeoLoaded(true);
      }
    }

    loadGeo();
    return () => {
      cancelled = true;
    };
  }, []);

  const requestPreciseLocation = useCallback(() => {
    if (!navigator.geolocation) return;

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const next: UserLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          source: "browser",
        };
        setUserLocation(next);
        setGeoHint(formatGeoSourceLabel("browser"));
        setActiveOfficeId(getNearestOfficeId(next));
        setLocating(false);
      },
      () => {
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 300_000 },
    );
  }, []);

  const activeOffice = OFFICES.find((o) => o.id === activeOfficeId)!;

  return (
    <div className="overflow-hidden rounded-2xl border border-outline-variant/50 bg-surface shadow-sm">
      <div className="flex flex-col gap-4 border-b border-outline-variant/50 bg-surface-container-lowest px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
            Our locations
          </p>
          <p className="mt-1 text-sm text-on-surface-variant">
            {geoLoaded && geoHint ? (
              <>
                Suggested office based on {geoHint}:{" "}
                <span className="font-semibold text-foreground">{activeOffice.label}</span>
              </>
            ) : (
              <>
                Offices in the <span className="font-semibold text-foreground">United States</span> and{" "}
                <span className="font-semibold text-foreground">Nigeria</span>
              </>
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {OFFICES.map((office) => (
            <button
              key={office.id}
              type="button"
              onClick={() => setActiveOfficeId(office.id)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                activeOfficeId === office.id
                  ? "bg-brand text-on-primary"
                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container",
              )}
            >
              {office.city}
            </button>
          ))}
          <button
            type="button"
            onClick={requestPreciseLocation}
            disabled={locating}
            className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/80 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-secondary/50 hover:text-secondary disabled:opacity-60"
          >
            <MaterialIcon name="my_location" className="text-base" />
            {locating ? "Locating…" : "Use my location"}
          </button>
        </div>
      </div>

      <div className="relative h-[380px] md:h-[420px]">
        {mapMounted ? (
          <OfficeMapCanvas activeOfficeId={activeOfficeId} userLocation={userLocation} />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface-container-low">
            <p className="text-sm text-on-surface-variant">Loading map…</p>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 border-t border-outline-variant/50 bg-surface-container-lowest px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-on-surface-variant">
          <span className="font-semibold text-foreground">{activeOffice.label}</span>
          {" · "}
          {activeOffice.city}
        </p>
        <a
          href={getOfficeDirectionsUrl(activeOfficeId)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-foreground"
        >
          Directions to {activeOffice.city}
          <MaterialIcon name="open_in_new" className="text-base" />
        </a>
      </div>
    </div>
  );
}
