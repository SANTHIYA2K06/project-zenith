// Location search via OpenStreetMap Nominatim (free, public, no API key).
import type { LatLng } from './satellite';

export type GeoResult = {
  displayName: string;
  short: string;
  lat: number;
  lng: number;
  type?: string;
};

export async function searchLocations(query: string): Promise<GeoResult[]> {
  if (!query.trim()) return [];
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=6&q=${encodeURIComponent(
    query
  )}&addressdetails=0`;
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as Array<{
      display_name: string;
      lat: string;
      lon: string;
      type?: string;
    }>;
    return data.map((d) => ({
      displayName: d.display_name,
      short: d.display_name.split(',').slice(0, 2).join(','),
      lat: parseFloat(d.lat),
      lng: parseFloat(d.lon),
      type: d.type,
    }));
  } catch {
    return [];
  }
}

export const isGeoEqual = (a: LatLng, b: LatLng): boolean =>
  Math.abs(a.lat - b.lat) < 0.001 && Math.abs(a.lng - b.lng) < 0.001;
