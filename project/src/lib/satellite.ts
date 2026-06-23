// Simple Keplerian / SGP4-lite satellite propagation.
// Given orbital elements at the epoch (J2000 reference, mean anomaly at epoch),
// and a target JS Date in UTC, returns the satellite's latitude / longitude subpoint
// in degrees. We propagate the mean anomaly using mean motion and then convert
// from the orbital plane to ECEF (Earth-fixed) coordinates.

import type { SatelliteDef } from '../data/satellites';

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
const GM_EARTH = 398600.4418; // km^3/s^2
const EARTH_RADIUS_KM = 6371.0;
const SECONDS_PER_DAY = 86400;

export type LatLng = { lat: number; lng: number };
export type SatSubPoint = LatLng & { altitudeKm: number };

// Julian centuries from J2000 for a JS Date.
function centuriesFromJ2000(date: Date): number {
  const jd = date.getTime() / 86400000 + 2440587.5;
  return (jd - 2451545.0) / 36525.0;
}

// GMST in seconds (Earth's rotation angle since J2000). Includes precession.
function gmstSeconds(date: Date): number {
  const t = centuriesFromJ2000(date);
  const jd = date.getTime() / 86400000 + 2440587.5;
  // Meeus Eq. 12.4 returns GMST in degrees.
  const gmstDeg = 280.46061837 + 360.98564736629 * (jd - 2451545.0)
    + 0.000387933 * t * t - (t * t * t) / 38710000.0;
  return (((gmstDeg % 360) + 360) % 360) / 15; // seconds of time (deg -> time)
}

// Orbital period in seconds from mean motion.
function periodSeconds(meanMotion: number): number {
  return SECONDS_PER_DAY / meanMotion;
}

// Semi-major axis from mean motion (km).
function semiMajorAxisKm(meanMotion: number): number {
  const n = meanMotion * 2 * Math.PI / SECONDS_PER_DAY; // rad/s
  return Math.cbrt(GM_EARTH / (n * n));
}

// Propagate satellite to get its latitude / longitude subpoint at a given Date.
export function propagateSatellite(sat: SatelliteDef, date: Date): SatSubPoint {
  const a = semiMajorAxisKm(sat.meanMotion);
  const e = sat.eccentricity;
  const period = periodSeconds(sat.meanMotion);
  const elapsedSec = date.getTime() / 1000 + 378691200; // seconds since J2000 epoch (1970-01-01 -> J2000 difference)
  const steps = elapsedSec / period;
  const phase = (steps - Math.floor(steps)) * 2 * Math.PI; // current mean anomaly offset

  // Mean anomaly at time
  const M0 = sat.meanAnomaly * RAD;
  const M = M0 + phase;

  // Solve Kepler's equation M = E - e*sin(E) for eccentric anomaly E.
  let E = M;
  for (let i = 0; i < 8; i++) {
    E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  }

  // True anomaly
  const nu = 2 * Math.atan2(
    Math.sqrt(1 + e) * Math.sin(E / 2),
    Math.sqrt(1 - e) * Math.cos(E / 2),
  );

  // Distance from Earth's center (km)
  const r = a * (1 - e * Math.cos(E));

  // Position in orbital plane (perifocal frame)
  const xOrb = r * Math.cos(nu);
  const yOrb = r * Math.sin(nu);

  // Rotate to ECI (Earth-Centered Inertial): apply argument of perigee (ω), inclination (i), RAAN (Ω)
  const omega = sat.argPerigee * RAD;
  const incl = sat.inclination * RAD;
  const raan = sat.raan * RAD;

  const cosO = Math.cos(raan), sinO = Math.sin(raan);
  const cosI = Math.cos(incl), sinI = Math.sin(incl);
  const cosW = Math.cos(omega), sinW = Math.sin(omega);

  // ECI coordinates
  const x = (cosO * cosW - sinO * sinW * cosI) * xOrb + (-cosO * sinW - sinO * cosW * cosI) * yOrb;
  const y = (sinO * cosW + cosO * sinW * cosI) * xOrb + (-sinO * sinW + cosO * cosW * cosI) * yOrb;
  const z = (sinW * sinI) * xOrb + (cosW * sinI) * yOrb;

  // Rotate ECI -> ECEF (subtract GMST)
  const gmstRad = (gmstSeconds(date) * 15) * RAD;
  const xEcef = x * Math.cos(gmstRad) + y * Math.sin(gmstRad);
  const yEcef = -x * Math.sin(gmstRad) + y * Math.cos(gmstRad);
  const zEcef = z;

  const lat = Math.atan2(zEcef, Math.hypot(xEcef, yEcef)) * DEG;
  const lng = Math.atan2(yEcef, xEcef) * DEG;
  const altitudeKm = r - EARTH_RADIUS_KM;

  return { lat, lng, altitudeKm };
}

// Convert a satellite subpoint (lat/lng) to altitude/azimuth on the local horizon
// from the observer (simple great-circle approximation, ignoring ellipticity).
export function satelliteAltAz(
  satSub: SatSubPoint,
  observer: LatLng
): { altitude: number; azimuth: number; distanceKm: number } {
  const lat1 = satSub.lat * RAD;
  const lon1 = satSub.lng * RAD;
  const lat2 = observer.lat * RAD;
  const lon2 = observer.lng * RAD;

  const sinLat1 = Math.sin(lat1);
  const cosLat1 = Math.cos(lat1);
  const sinLat2 = Math.sin(lat2);
  const cosLat2 = Math.cos(lat2);

  const sinDeltaLon = Math.sin(lon1 - lon2);
  const cosDeltaLon = Math.cos(lon1 - lon2);

  const rangeKm = Math.sqrt(
    Math.pow(EARTH_RADIUS_KM + satSub.altitudeKm, 2) +
      EARTH_RADIUS_KM * EARTH_RADIUS_KM -
      2 * (EARTH_RADIUS_KM + satSub.altitudeKm) * EARTH_RADIUS_KM *
        (sinLat1 * sinLat2 + cosLat1 * cosLat2 * cosDeltaLon)
  );

  let topS = sinLat1 * cosLat2 - cosLat1 * sinLat2 * cosDeltaLon;
  let topE = -cosLat1 * sinDeltaLon;
  let topZ = cosLat1 * cosLat2 + sinLat1 * sinLat2 * cosDeltaLon;

  topS = topS * EARTH_RADIUS_KM;
  topE = topE * EARTH_RADIUS_KM;
  topZ = topZ * (EARTH_RADIUS_KM + satSub.altitudeKm);

  const elevation = Math.asin(topZ / rangeKm) * DEG;
  let azimuth = Math.atan2(-topE, topS) * DEG;
  if (azimuth < 0) azimuth += 360;

  return { altitude: elevation, azimuth, distanceKm: rangeKm };
}
