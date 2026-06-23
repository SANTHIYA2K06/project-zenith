// Astronomical calculations for sky objects (planets, sun, moon).
// Pure functions — given a date (UTC) and observer lat/lon, returns
// altitude/azimuth in degrees on the local horizon.
// Algorithm: simplified Keplerian elements (VSOP87 / Meeus "Astronomical Algorithms"),
// accurate to within a degree for planet positions — plenty for a visual sky map.

export type HorizontalCoords = {
  altitude: number; // degrees, -90..90 (0 = horizon)
  azimuth: number; // degrees, 0..360 (0 = north, 90 = east)
};

export type Radec = { ra: number; dec: number }; // degrees

const DEG = (180 / Math.PI);
const RAD = (Math.PI / 180);

// Julian Date from a JS Date (UTC).
export function julianDate(date: Date): number {
  return date.getTime() / 86400000 + 2440587.5;
}

// Greenwich Mean Sidereal Time in degrees (0..360).
export function gmstDeg(date: Date): number {
  const jd = julianDate(date);
  const t = (jd - 2451545.0) / 36525.0;
  let theta = 280.46061837 + 360.98564736629 * (jd - 2451545.0)
    + 0.000387933 * t * t - (t * t * t) / 38710000.0;
  theta = ((theta % 360) + 360) % 360;
  return theta;
}

// Local sidereal time in degrees.
function lstDeg(date: Date, lonDeg: number): number {
  return gmstDeg(date) + lonDeg;
}

// Equatorial -> Horizontal coords.
export function equatorialToHorizontal(raDec: Radec, date: Date, latDeg: number, lonDeg: number): HorizontalCoords {
  const lat = latDeg * RAD;
  const lst = lstDeg(date, lonDeg) * RAD;
  const ha = (lst * DEG - raDec.ra) * RAD; // hour angle in rad
  const dec = raDec.dec * RAD;
  const sinAlt = Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(ha);
  const alt = Math.asin(Math.max(-1, Math.min(1, sinAlt))) * DEG;
  const cosAlt = Math.cos(Math.asin(Math.max(-1, Math.min(1, sinAlt))));
  let az = 0;
  if (cosAlt > 1e-9) {
    const sinAz = -Math.cos(dec) * Math.sin(ha) / cosAlt;
    const cosAz = (Math.sin(dec) - Math.sin(alt * RAD) * Math.sin(lat)) / (cosAlt * Math.cos(lat));
    az = Math.atan2(sinAz, cosAz) * DEG;
    az = (az + 360) % 360;
  }
  return { altitude: alt, azimuth: az };
}

// --- Sun (low-precision, Meeus) ---
function sunPosition(jd: number): Radec {
  const t = (jd - 2451545.0) / 36525.0;
  const L0 = (280.46646 + 36000.76983 * t) * RAD;
  const M = ((357.52911 + 35999.05029 * t - 0.0001537 * t * t) * RAD);
  const C = ((1.914602 - 0.004817 * t - 0.000014 * t * t) * Math.sin(M)
    + (0.019993 - 0.000101 * t) * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M)) * RAD;
  const trueLong = L0 + C;
  const omega = (125.04 - 1934.136 * t) * RAD;
  const lambda = trueLong - 0.00569 * RAD - 0.00478 * RAD * Math.sin(omega);
  const epsilon = (23.439291 - 0.0130042 * t) * RAD;
  const ra = Math.atan2(Math.cos(epsilon) * Math.sin(lambda), Math.cos(lambda)) * DEG;
  const dec = Math.asin(Math.sin(epsilon) * Math.sin(lambda)) * DEG;
  return { ra: (ra + 360) % 360, dec };
}

// --- Moon (low-precision, Meeus) ---
function moonPosition(jd: number): Radec {
  const t = (jd - 2451545.0) / 36525.0;
  const L = (218.316 + 481267.8813 * t) * RAD;
  const M = (134.963 + 477198.8676 * t) * RAD;
  const F = (93.272 + 483202.0175 * t) * RAD;
  const lon = L
    + 6.289 * RAD * Math.sin(M)
    - 1.274 * RAD * Math.sin(2 * F - M)
    + 0.658 * RAD * Math.sin(2 * F)
    - 0.186 * RAD * Math.sin(((357.529 + 35999.050 * t) * RAD));
  const lat = 5.128 * RAD * Math.sin(F);
  const dist = 385001 - 20905 * Math.cos(M);
  const epsilon = (23.439291 - 0.0130042 * t) * RAD;
  const ra = Math.atan2(
    Math.sin(lon) * Math.cos(epsilon) - Math.tan(lat) * Math.sin(epsilon),
    Math.cos(lon)
  ) * DEG;
  const dec = Math.asin(
    Math.sin(lat) * Math.cos(epsilon) + Math.cos(lat) * Math.sin(epsilon) * Math.sin(lon)
  ) * DEG;
  void dist;
  return { ra: (ra + 360) % 360, dec };
}

// --- Planet elements (mean orbital elements, J2000-ish) ---
type PlanetElements = {
  // semi-mean longitude L, perihelion, node, inclination, eccentricity, semi-major axis AU, rate of L (per century)
  L0: number; Lrate: number; w0: number; wrate: number;
  node0: number; noderate: number; incl0: number; e0: number; a: number;
};

const PLANET_ELEMENTS: Record<string, PlanetElements> = {
  mercury: { L0: 252.250906, Lrate: 149472.6746334, w0: 77.456119, wrate: 0.160618, node0: 48.330893, noderate: -0.125340, incl0: 7.004986, e0: 0.20563175, a: 0.387098 },
  venus:   { L0: 181.979801, Lrate: 58517.8156760, w0: 131.563703, wrate: 0.006935, node0: 76.679920, noderate: -0.277756, incl0: 3.394662, e0: 0.00677192, a: 0.723330 },
  mars:    { L0: 355.433000, Lrate: 19140.2993039, w0: 336.060234, wrate: 0.443880, node0: 49.558093, noderate: -0.294922, incl0: 1.849726, e0: 0.09339410, a: 1.523688 },
  jupiter: { L0: 34.351519, Lrate: 3034.9056606, w0: 14.331207, wrate: 0.215946, node0: 100.464442, noderate: 0.176744, incl0: 1.303267, e0: 0.04838624, a: 5.202561 },
  saturn:  { L0: 50.077444, Lrate: 1222.1138488, w0: 93.057237, wrate: 0.473543, node0: 113.665502, noderate: -0.256706, incl0: 2.484562, e0: 0.05551817, a: 9.554747 },
};

function planetPosition(name: string, jd: number): Radec {
  const el = PLANET_ELEMENTS[name];
  if (!el) return { ra: 0, dec: 0 };
  const t = (jd - 2451545.0) / 36525.0;
  const L = (el.L0 + el.Lrate * t) * RAD;
  const w = (el.w0 + el.wrate * t) * RAD;
  const node = (el.node0 + el.noderate * t) * RAD;
  const incl = el.incl0 * RAD;
  const e = el.e0;
  const a = el.a;

  // Earth's position (heliocentric)
  const earthL = sunPosition(jd); // geometric sun longitude as seen from earth; approximate earth longitude as +180
  void earthL;

  // Solve Kepler's equation for the planet.
  const M = L - w;
  let E = M;
  for (let i = 0; i < 6; i++) E = M + e * Math.sin(E);
  // Position in orbital plane
  const xOrb = a * (Math.cos(E) - e);
  const yOrb = a * Math.sqrt(1 - e * e) * Math.sin(E);
  // Rotate to ecliptic
  const cosw = Math.cos(w), sinw = Math.sin(w);
  const cosNode = Math.cos(node), sinNode = Math.sin(node);
  const cosI = Math.cos(incl), sinI = Math.sin(incl);
  // Ecliptic heliocentric coords
  const xe = (cosNode * cosw - sinNode * sinw * cosI) * xOrb + (-cosNode * sinw - sinNode * cosw * cosI) * yOrb;
  const ye = (sinNode * cosw + cosNode * sinw * cosI) * xOrb + (-sinNode * sinw + cosNode * cosw * cosI) * yOrb;
  const ze = (sinw * sinI) * xOrb + (cosw * sinI) * yOrb;

  // Earth's heliocentric position from a simplified circular orbit (good enough here).
  const earthT = t;
  const earthL0 = (100.466457 + 35999.372856 * earthT) * RAD; // Earth mean longitude
  const earthE = 0.016708634;
  const earthM = earthL0 - (102.93768193 * RAD); // Earth perihelion ~102.9
  let earthEcc = earthM;
  for (let i = 0; i < 6; i++) earthEcc = earthM + earthE * Math.sin(earthEcc);
  const earthA = 1.000001018;
  const ex = earthA * (Math.cos(earthEcc) - earthE);
  const ey = earthA * Math.sqrt(1 - earthE * earthE) * Math.sin(earthEcc);

  // Geocentric vector
  const x = xe - ex;
  const y = ye - ey;
  const z = ze;

  // Ecliptic longitude/latitude
  const lon = Math.atan2(y, x);
  const lat = Math.atan2(z, Math.hypot(x, y));

  // Obliquity
  const epsilon = (23.439291 - 0.0130042 * t) * RAD;
  const ra = Math.atan2(
    Math.sin(lon) * Math.cos(epsilon) - Math.tan(lat) * Math.sin(epsilon),
    Math.cos(lon)
  ) * DEG;
  const dec = Math.asin(
    Math.sin(lat) * Math.cos(epsilon) + Math.cos(lat) * Math.sin(epsilon) * Math.sin(lon)
  ) * DEG;
  return { ra: (ra + 360) % 360, dec };
}

// Moon phase computation.
// Returns the moon's age in days (0-29.53), illuminated fraction (0-1), phase angle
// (0-360 degrees), and a set of data used to render the moon's visual appearance.
export type MoonPhaseData = {
  age: number;
  illumination: number;
  phaseAngle: number;
  // azimuth/altitude of moon at the observer's location
  altitude: number;
  azimuth: number;
  // distance in km
  distance: number;
};

export function moonPhase(jd: number, observer?: { lat: number; lng: number }, date?: Date): MoonPhaseData {
  const RAD = Math.PI / 180;
  const t = (jd - 2451545.0) / 36525.0;

  // Mean phase age in degrees
  const phaseAngleDeg = ((jd - 2451550.1) % 29.530588853) * 360 / 29.530588853;
  const phaseAngle = (phaseAngleDeg + 360) % 360;
  const age = phaseAngle / (360 / 29.530588853);

  // Elongation (Sun-Moon angle) stored for potential future use
  const illumination = (1 - Math.cos(phaseAngle * RAD)) / 2;

  // Moon distance from the simplified theory
  const M = (134.963 + 477198.8676 * t) * RAD;
  const distance = 385001 - 20905 * Math.cos(M);

  // Alt/Az from observer
  let altitude = 0;
  let azimuth = 0;
  const radec = moonPosition(jd);
  if (observer && date) {
    const ha = equatorialToHorizontal(radec, date, observer.lat, observer.lng);
    altitude = ha.altitude;
    azimuth = ha.azimuth;
  }

  return {
    age,
    illumination,
    phaseAngle,
    altitude,
    azimuth,
    distance,
  };
}

export {
  sunPosition,
  moonPosition,
  planetPosition,
};
