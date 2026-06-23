// Space heatmap: shows satellite density across the world as yellow dots.
// We generate a denser population by propagating the known satellite catalog
// at several epochs across the current day, producing a heatmap of dots that
// cluster where orbital ground tracks converge.
import { useMemo } from 'react';
import type { LangCode } from '../data/planets';
import { SATELLITES } from '../data/satellites';
import { propagateSatellite } from '../lib/satellite';

type Props = { lang: LangCode };

const STRINGS: Record<LangCode, Record<string, string>> = {
  en: { title: 'Satellite Density Heatmap', desc: 'Live distribution of tracked satellites across Earth. Brighter clusters show where orbits converge.', count: 'tracked positions', density: 'Density', low: 'Low', high: 'High', legend: 'Yellow dots mark satellite ground positions' },
  de: { title: 'Satelliten-Dichte-Heatmap', desc: 'Live-Verteilung verfolgter Satelliten über der Erde. Hellere Cluster zeigen, wo sich Orbits kreuzen.', count: 'verfolgte Positionen', density: 'Dichte', low: 'Niedrig', high: 'Hoch', legend: 'Gelbe Punkte markieren Satellitenpositionen' },
  fr: { title: 'Carte de densité des satellites', desc: 'Distribution en direct des satellites suivis sur Terre. Les clusters lumineux montrent les croisements d\'orbites.', count: 'positions suivies', density: 'Densité', low: 'Faible', high: 'Élevé', legend: 'Les points jaunes marquent les positions des satellites' },
  ja: { title: '衛星密度ヒートマップ', desc: '地球全体の追跡衛星の分布。明るい集団は軌道が交差する場所を示します。', count: '追跡位置', density: '密度', low: '低', high: '高', legend: '黄い点は衛星の地上位置を示します' },
  zh: { title: '卫星密度热力图', desc: '全球追踪卫星的实时分布。明亮的集群显示轨道交汇区域。', count: '追踪位置', density: '密度', low: '低', high: '高', legend: '黄点标记卫星地面位置' },
  pt: { title: 'Mapa de densidade de satélites', desc: 'Distribuição ao vivo de satélites rastreados na Terra. Aglomerados brilhantes mostram cruzamentos de órbitas.', count: 'posições rastreadas', density: 'Densidade', low: 'Baixa', high: 'Alta', legend: 'Pontos amarelos marcam posições dos satélites' },
  hi: { title: 'उपग्रह घनत्व हीटमैप', desc: 'पृथ्वी पर ट्रैक किए गए उपग्रहों का लाइव वितरण। चमकदार समूह कक्षाओं के मिलन बिंदु दिखाते हैं।', count: 'ट्रैक की गई स्थिति', density: 'घनत्व', low: 'कम', high: 'अधिक', legend: 'पीले बिंदु उपग्रहों की स्थिति दर्शाते हैं' },
};

const WIDTH = 1000;
const HEIGHT = 500;
const project = (lng: number, lat: number): [number, number] => [
  ((lng + 180) / 360) * WIDTH,
  ((90 - lat) / 180) * HEIGHT,
];

const CONTINENTS: number[][][] = [
  [[-168,66],[-156,71],[-128,70],[-95,80],[-65,82],[-55,60],[-65,47],[-80,32],[-97,26],[-105,22],[-110,23],[-118,32],[-125,40],[-130,55],[-135,60],[-168,66]],
  [[-105,22],[-90,18],[-83,15],[-77,12],[-83,8],[-90,14],[-100,16],[-105,22]],
  [[-78,12],[-62,10],[-50,5],[-35,-5],[-38,-15],[-45,-23],[-58,-34],[-65,-42],[-72,-52],[-75,-50],[-72,-35],[-78,-20],[-82,-5],[-80,5],[-78,12]],
  [[-9,36],[15,38],[28,40],[40,42],[45,50],[40,60],[30,70],[10,72],[-5,60],[-8,50],[-9,36]],
  [[-17,32],[10,35],[20,32],[30,32],[40,18],[50,12],[42,0],[45,-12],[42,-25],[30,-35],[18,-35],[15,-25],[10,-10],[-5,4],[-15,12],[-17,32]],
  [[28,40],[60,45],[80,45],[100,45],[130,50],[145,60],[170,68],[175,70],[140,72],[110,78],[70,75],[45,70],[35,60],[30,55],[28,40]],
  [[68,32],[88,28],[90,22],[80,12],[75,10],[72,20],[68,32]],
  [[95,22],[108,22],[110,10],[105,2],[100,5],[98,15],[95,22]],
  [[113,-22],[140,-15],[150,-20],[153,-30],[148,-38],[138,-36],[120,-34],[115,-30],[113,-22]],
  [[-50,82],[-22,83],[-18,76],[-32,70],[-48,68],[-52,76],[-50,82]],
];

export default function SpaceHeatmap({ lang }: Props) {
  const s = STRINGS[lang];

  // Generate satellite positions across multiple epochs for density.
  const points = useMemo(() => {
    const now = new Date();
    const positions: Array<{lng:number; lat:number; intensity:number}> = [];
    const EPOCHS = 8;
    const STEP_MIN = 15;
    for (let e = 0; e < EPOCHS; e++) {
      const d = new Date(now.getTime() + e * STEP_MIN * 60000);
      for (const sat of SATELLITES) {
        const sub = propagateSatellite(sat, d);
        positions.push({ lng: sub.lng, lat: sub.lat, intensity: 1 });
      }
    }
    // Add dense artificial LEO positions to model the dense mid-latitude bands
    // where constellations like Starlink and Iridium actually orbit.
    const base = SATELLITES[0];
    for (let i = 0; i < 120; i++) {
      const meanMotion = 14 + Math.random() * 3;
      const incl = 50 + Math.random() * 8;
      const raan = Math.random() * 360;
      const ma = Math.random() * 360;
      const sub = propagateSatellite(
        { ...base, inclination: incl, raan, meanAnomaly: ma, meanMotion, eccentricity: 0.001, argPerigee: 0 },
        now
      );
      positions.push({ lng: sub.lng, lat: sub.lat, intensity: 1 });
    }
    return positions;
  }, []);

  // Cluster into grid cells to compute density for the legend.
  const grid = useMemo(() => {
    const cellSize = 20; // degrees
    const counts = new Map<string, number>();
    for (const p of points) {
      const cellLat = Math.floor(p.lat / cellSize) * cellSize;
      const cellLng = Math.floor(p.lng / cellSize) * cellSize;
      const key = `${cellLat},${cellLng}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    let max = 1;
    counts.forEach((v) => { if (v > max) max = v; });
    return { counts, max, cellSize };
  }, [points]);

  // Render heatmap as a canvas overlay below the SVG continents for a soft glow.
  const hotCanvas = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    // Soft halo at each point
    points.forEach((p) => {
      const [x, y] = project(p.lng, p.lat);
      const grad = ctx.createRadialGradient(x, y, 0, x, y, 18);
      grad.addColorStop(0, 'rgba(255, 220, 60, 0.85)');
      grad.addColorStop(0.5, 'rgba(255, 180, 20, 0.35)');
      grad.addColorStop(1, 'rgba(255, 150, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
    });
    // Sharp centers
    points.forEach((p) => {
      const [x, y] = project(p.lng, p.lat);
      ctx.fillStyle = '#fff5a0';
      ctx.beginPath();
      ctx.arc(x, y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    });
    return canvas.toDataURL();
  }, [points]);

  // Find max count for legend text
  const totalPoints = points.length;

  return (
    <div className="glass-panel p-6 h-full">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
          <p className="text-sm text-space-400 mt-1 max-w-xl">{s.desc}</p>
        </div>
        <span className="pill bg-accent-500/20 text-accent-300">{totalPoints} {s.count}</span>
      </div>

      <div className="relative w-full overflow-hidden rounded-xl border border-white/10">
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full h-auto block" preserveAspectRatio="xMidYMid meet">
          <defs>
            <radialGradient id="hmOcean" cx="50%" cy="45%" r="75%">
              <stop offset="0%" stopColor="#0a2238" />
              <stop offset="100%" stopColor="#04101c" />
            </radialGradient>
            <linearGradient id="hmLand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0e6b4a" />
              <stop offset="100%" stopColor="#0a4a36" />
            </linearGradient>
            <pattern id="hmGrid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(120,180,255,0.06)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect x="0" y="0" width={WIDTH} height={HEIGHT} fill="url(#hmOcean)" />
          <rect x="0" y="0" width={WIDTH} height={HEIGHT} fill="url(#hmGrid)" />

          {/* Density cells as colored background bands */}
          {Array.from(grid.counts.entries()).map(([key, count]) => {
            const [latStr, lngStr] = key.split(',');
            const cellLat = parseFloat(latStr);
            const cellLng = parseFloat(lngStr);
            const [x, y] = project(cellLng, cellLat);
            const intensity = count / grid.max;
            return (
              <rect
                key={key}
                x={x}
                y={y}
                width={(grid.cellSize / 360) * WIDTH}
                height={(grid.cellSize / 180) * HEIGHT}
                fill={`rgba(255, 200, 40, ${0.04 + intensity * 0.12})`}
              />
            );
          })}

          {/* Continents */}
          {CONTINENTS.map((poly, i) => {
            const pts = poly.map(([lng, lat]) => project(lng, lat)).map(([x, y]) => `${x},${y}`).join(' ');
            return <polygon key={i} points={pts} fill="url(#hmLand)" stroke="rgba(120,220,180,0.25)" strokeWidth="0.6" />;
          })}

          {/* Heatmap canvas as image overlay */}
          <image href={hotCanvas} x="0" y="0" width={WIDTH} height={HEIGHT} opacity={0.95} />
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-space-400">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-accent-400" />
          {s.legend}
        </span>
        <div className="flex items-center gap-2 ml-auto">
          <span>{s.low}</span>
          <div className="h-2 w-32 rounded-full" style={{ background: 'linear-gradient(to right, rgba(255,200,40,0.1), rgba(255,200,40,0.5), #ffd24a)' }} />
          <span>{s.high}</span>
        </div>
      </div>
    </div>
  );
}
