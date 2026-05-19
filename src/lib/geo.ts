import { OFFICES, type OfficeId } from "@/lib/constants";

export type GeoPoint = {
  lat: number;
  lng: number;
};

export type UserLocation = GeoPoint & {
  source: "vercel" | "ip" | "browser";
  countryCode?: string;
  city?: string;
};

export function getClientIp(request: Request): string | null {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const ip = forwarded.split(",")[0]?.trim();
    if (ip) return ip;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  return cfIp ?? null;
}

function isPrivateIp(ip: string) {
  if (ip === "::1" || ip === "127.0.0.1") return true;
  if (ip.startsWith("10.") || ip.startsWith("192.168.") || ip.startsWith("172.")) return true;
  return false;
}

export function haversineKm(a: GeoPoint, b: GeoPoint): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export function getNearestOfficeId(point: GeoPoint): OfficeId {
  let nearest: OfficeId = "us";
  let minDistance = Infinity;

  for (const office of OFFICES) {
    const distance = haversineKm(point, { lat: office.lat, lng: office.lng });
    if (distance < minDistance) {
      minDistance = distance;
      nearest = office.id;
    }
  }

  return nearest;
}

export function getMapBoundsPadding() {
  return { padding: [48, 48] as [number, number] };
}

export function getOfficesBounds() {
  const lats = OFFICES.map((o) => o.lat);
  const lngs = OFFICES.map((o) => o.lng);
  return [
    [Math.min(...lats), Math.min(...lngs)],
    [Math.max(...lats), Math.max(...lngs)],
  ] as [[number, number], [number, number]];
}

export function readVercelGeo(headers: Headers): UserLocation | null {
  const country = headers.get("x-vercel-ip-country");
  const latRaw = headers.get("x-vercel-ip-latitude");
  const lngRaw = headers.get("x-vercel-ip-longitude");
  const city = headers.get("x-vercel-ip-city");

  const lat = latRaw ? Number.parseFloat(latRaw) : NaN;
  const lng = lngRaw ? Number.parseFloat(lngRaw) : NaN;

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

  return {
    lat,
    lng,
    source: "vercel",
    countryCode: country ?? undefined,
    city: city ?? undefined,
  };
}

type IpWhoResponse = {
  success?: boolean;
  latitude?: number;
  longitude?: number;
  country_code?: string;
  city?: string;
};

export async function fetchIpGeo(ip: string): Promise<UserLocation | null> {
  if (isPrivateIp(ip)) return null;

  try {
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(ip)}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;

    const data = (await res.json()) as IpWhoResponse;
    if (!data.success || data.latitude == null || data.longitude == null) return null;

    return {
      lat: data.latitude,
      lng: data.longitude,
      source: "ip",
      countryCode: data.country_code,
      city: data.city,
    };
  } catch {
    return null;
  }
}

export async function resolveUserLocation(request: Request): Promise<UserLocation | null> {
  const vercel = readVercelGeo(request.headers);
  if (vercel) return vercel;

  const ip = getClientIp(request);
  if (!ip) return null;

  return fetchIpGeo(ip);
}

export function formatGeoSourceLabel(source: UserLocation["source"]) {
  switch (source) {
    case "browser":
      return "your device location";
    case "vercel":
      return "your approximate region";
    case "ip":
      return "your approximate location (IP)";
    default:
      return "your location";
  }
}
