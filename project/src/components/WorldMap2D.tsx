// A streamlined 2D world map rendered in SVG.
// Uses simplified continent silhouettes from public low-poly GeoJSON-derived paths.
// Click anywhere to set the observer location; supports an overlay marker.

import { useMemo, useCallback } from 'react';
import type { Observer } from '../lib/useSkyData';
import type { LatLng } from '../lib/satellite';

type Props = {
  observer: Observer;
  onSelect: (loc: LatLng) => void;
  satellites?: Array<{ groundLat: number; groundLng: number; color: string; name: string; orbitType?: string }>;
  daylightBounds?: { lonStart: number; lonEnd: number } | null;
};

// Equirectangular projection: lon [-180,180] -> x [0, width]; lat [90,-90] -> y [0, height].
const WIDTH = 1000;
const HEIGHT = 500;
const project = (lng: number, lat: number): [number, number] => [
  ((lng + 180) / 360) * WIDTH,
  ((90 - lat) / 180) * HEIGHT,
];
const inverse = (x: number, y: number): LatLng => ({
  lat: 90 - (y / HEIGHT) * 180,
  lng: (x / WIDTH) * 360 - 180,
});

// Simplified continent outlines (low-poly). Drawn as filled polygons with a
// green land color on a deep ocean background to match the requested theme.
const CONTINENTS: number[][][] = [
  // North America (simplified)
  [[-168,66],[-156,71],[-128,70],[-95,80],[-65,82],[-55,60],[-65,47],[-80,32],[-97,26],[-105,22],[-110,23],[-118,32],[-125,40],[-130,55],[-135,60],[-168,66]],
  // Central America strip
  [[-105,22],[-90,18],[-83,15],[-77,12],[-83,8],[-90,14],[-100,16],[-105,22]],
  // South America
  [[-78,12],[-62,10],[-50,5],[-35,-5],[-38,-15],[-45,-23],[-58,-34],[-65,-42],[-72,-52],[-75,-50],[-72,-35],[-78,-20],[-82,-5],[-80,5],[-78,12]],
  // Europe
  [[-9,36],[15,38],[28,40],[40,42],[45,50],[40,60],[30,70],[10,72],[-5,60],[-8,50],[-9,36]],
  // Africa
  [[-17,32],[10,35],[20,32],[30,32],[40,18],[50,12],[42,0],[45,-12],[42,-25],[30,-35],[18,-35],[15,-25],[10,-10],[-5,4],[-15,12],[-17,32]],
  // Asia
  [[28,40],[60,45],[80,45],[100,45],[130,50],[145,60],[170,68],[175,70],[140,72],[110,78],[70,75],[45,70],[35,60],[30,55],[28,40]],
  // India
  [[68,32],[88,28],[90,22],[80,12],[75,10],[72,20],[68,32]],
  // SE Asia
  [[95,22],[108,22],[110,10],[105,2],[100,5],[98,15],[95,22]],
  // Australia
  [[113,-22],[140,-15],[150,-20],[153,-30],[148,-38],[138,-36],[120,-34],[115,-30],[113,-22]],
  // Greenland
  [[-50,82],[-22,83],[-18,76],[-32,70],[-48,68],[-52,76],[-50,82]],
];

export default function WorldMap2D({ observer, onSelect, satellites, daylightBounds }: Props) {
  const pin = useMemo(() => project(observer.lng, observer.lat), [observer.lng, observer.lat]);

  const handleClick = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      const svg = e.currentTarget;
      const rect = svg.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * WIDTH;
      const y = ((e.clientY - rect.top) / rect.height) * HEIGHT;
      const loc = inverse(x, y);
      onSelect(loc);
    },
    [onSelect]
  );

  const satMarkers = useMemo(
    () =>
      (satellites ?? []).map((s, i) => {
        const [sx, sy] = project(s.groundLng, s.groundLat);
        return { sx, sy, color: s.color, name: s.name, key: i };
      }),
    [satellites]
  );

  return (
    <div className="relative w-full h-full">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full h-full cursor-crosshair"
        onClick={handleClick}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id="oceanGrad" cx="50%" cy="45%" r="75%">
            <stop offset="0%" stopColor="#0e3050" />
            <stop offset="60%" stopColor="#0a2238" />
            <stop offset="100%" stopColor="#061520" />
          </radialGradient>
          <linearGradient id="landGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1ea56a" />
            <stop offset="100%" stopColor="#0c6b4a" />
          </linearGradient>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(120,180,255,0.07)" strokeWidth="0.5" />
          </pattern>
          <filter id="pinGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ocean */}
        <rect x="0" y="0" width={WIDTH} height={HEIGHT} fill="url(#oceanGrad)" />
        <rect x="0" y="0" width={WIDTH} height={HEIGHT} fill="url(#grid)" />

        {/* Daylight terminator overlay */}
        {daylightBounds && (
          <rect
            x={(daylightBounds.lonStart / 360) * WIDTH}
            y={0}
            width={((daylightBounds.lonEnd - daylightBounds.lonStart) / 360) * WIDTH}
            height={HEIGHT}
            fill="rgba(255, 200, 100, 0.06)"
          />
        )}

        {/* Graticule equator + meridians */}
        <line x1="0" y1={HEIGHT / 2} x2={WIDTH} y2={HEIGHT / 2} stroke="rgba(120,180,255,0.15)" strokeWidth="0.6" />
        <line x1={WIDTH / 2} y1="0" x2={WIDTH / 2} y2={HEIGHT} stroke="rgba(120,180,255,0.15)" strokeWidth="0.6" />

        {/* Continents */}
        {CONTINENTS.map((poly, i) => {
          const pts = poly.map(([lng, lat]) => project(lng, lat)).map(([x, y]) => `${x},${y}`).join(' ');
          return <polygon key={i} points={pts} fill="url(#landGrad)" stroke="rgba(120,220,180,0.35)" strokeWidth="0.6" strokeLinejoin="round" />;
        })}

        {/* Satellites */}
        {satMarkers.map((m) => (
          <g key={m.key}>
            <circle cx={m.sx} cy={m.sy} r="5" fill="none" stroke={m.color} strokeWidth="1" opacity="0.5" />
            <circle cx={m.sx} cy={m.sy} r="2" fill={m.color} filter="url(#pinGlow)" />
            <title>{m.name}</title>
          </g>
        ))}

        {/* Pin */}
        <g filter="url(#pinGlow)">
          <circle cx={pin[0]} cy={pin[1]} r="7" fill="rgba(249,149,7,0.25)" />
          <circle cx={pin[0]} cy={pin[1]} r="4" fill="#f99507" stroke="#fff" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}
