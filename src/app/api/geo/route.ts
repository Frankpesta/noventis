import { NextResponse } from "next/server";

import { OFFICES, type OfficeId } from "@/lib/constants";
import { getNearestOfficeId, resolveUserLocation } from "@/lib/geo";

export async function GET(request: Request) {
  const userLocation = await resolveUserLocation(request);
  const nearestOfficeId: OfficeId = userLocation
    ? getNearestOfficeId(userLocation)
    : "us";

  return NextResponse.json({
    userLocation,
    nearestOfficeId,
    offices: OFFICES.map(({ id, label, city, lat, lng, address, mapsQuery }) => ({
      id,
      label,
      city,
      lat,
      lng,
      address,
      mapsQuery,
    })),
  });
}
