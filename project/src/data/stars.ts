// Bright star data for the live sky view (used by useSkyData).
// Each entry has J2000 RA/Dec so the sky engine can compute altitude/azimuth.

export type Star = {
  name: string;
  bayer: string;
  constellation: string;
  magnitude: number;
  color: string;
  ra: number; // J2000 RA in degrees
  dec: number; // J2000 Dec in degrees
};

export function starRadec(s: Star): { ra: number; dec: number } {
  return { ra: s.ra, dec: s.dec };
}

// A selection of the brightest stars visible from Earth.
export const BRIGHT_STARS: Star[] = [
  { name: 'Sirius', bayer: 'α CMa', constellation: 'Canis Major', magnitude: -1.46, color: '#a5c8ff', ra: 101.287, dec: -16.716 },
  { name: 'Canopus', bayer: 'α Car', constellation: 'Carina', magnitude: -0.74, color: '#fff4e8', ra: 95.988, dec: -52.696 },
  { name: 'Arcturus', bayer: 'α Boo', constellation: 'Boötes', magnitude: -0.05, color: '#ffd4a0', ra: 213.915, dec: 19.182 },
  { name: 'Rigel Kentaurus', bayer: 'α Cen', constellation: 'Centaurus', magnitude: -0.27, color: '#f0e8d0', ra: 219.902, dec: -60.834 },
  { name: 'Vega', bayer: 'α Lyr', constellation: 'Lyra', magnitude: 0.03, color: '#cad7ff', ra: 279.234, dec: 38.784 },
  { name: 'Capella', bayer: 'α Aur', constellation: 'Auriga', magnitude: 0.08, color: '#ffe9c0', ra: 79.172, dec: 45.998 },
  { name: 'Rigel', bayer: 'β Ori', constellation: 'Orion', magnitude: 0.13, color: '#b5c5ff', ra: 78.634, dec: -8.202 },
  { name: 'Procyon', bayer: 'α CMi', constellation: 'Canis Minor', magnitude: 0.34, color: '#fff5e0', ra: 114.825, dec: 5.225 },
  { name: 'Betelgeuse', bayer: 'α Ori', constellation: 'Orion', magnitude: 0.42, color: '#ff9560', ra: 88.793, dec: 7.407 },
  { name: 'Altair', bayer: 'α Aql', constellation: 'Aquila', magnitude: 0.77, color: '#d0deff', ra: 297.696, dec: 8.868 },
  { name: 'Aldebaran', bayer: 'α Tau', constellation: 'Taurus', magnitude: 0.85, color: '#ffb070', ra: 68.980, dec: 16.509 },
  { name: 'Antares', bayer: 'α Sco', constellation: 'Scorpius', magnitude: 1.09, color: '#ff7040', ra: 247.352, dec: -26.432 },
  { name: 'Spica', bayer: 'α Vir', constellation: 'Virgo', magnitude: 1.04, color: '#a5b8ff', ra: 201.298, dec: -11.161 },
  { name: 'Pollux', bayer: 'β Gem', constellation: 'Gemini', magnitude: 1.14, color: '#ffc080', ra: 116.329, dec: 28.026 },
  { name: 'Fomalhaut', bayer: 'α PsA', constellation: 'Piscis Austrinus', magnitude: 1.16, color: '#e0d8ff', ra: 344.413, dec: -29.622 },
  { name: 'Deneb', bayer: 'α Cyg', constellation: 'Cygnus', magnitude: 1.25, color: '#e0e8ff', ra: 310.358, dec: 45.280 },
  { name: 'Regulus', bayer: 'α Leo', constellation: 'Leo', magnitude: 1.35, color: '#b0c0ff', ra: 152.093, dec: 11.967 },
  { name: 'Castor', bayer: 'α Gem', constellation: 'Gemini', magnitude: 1.57, color: '#e8e8ff', ra: 113.650, dec: 31.888 },
  { name: 'Polaris', bayer: 'α UMi', constellation: 'Ursa Minor', magnitude: 1.98, color: '#f0f0ff', ra: 37.954, dec: 89.264 },
];
