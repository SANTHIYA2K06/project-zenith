// Moon Phase — shows the current lunar phase, illumination, and path for the selected location.
import { useMemo } from 'react';
import type { LangCode } from '../data/planets';
import type { Observer } from '../lib/useSkyData';
import { julianDate, moonPhase } from '../lib/astronomy';
import { Moon, ArrowUp, Navigation } from 'lucide-react';

type Props = {
  observer: Observer;
  date: Date;
  locationLabel: string;
  lang: LangCode;
};

const STR: Record<LangCode, Record<string, string>> = {
  en: { title: 'Moon Phase', subtitle: 'Current lunar phase at your location', illumination: 'Illumination', age: 'Moon age', distance: 'Distance', altitude: 'Altitude', azimuth: 'Azimuth', aboveHorizon: 'Above horizon', belowHorizon: 'Below horizon', newMoon: 'New Moon', waxingCrescent: 'Waxing Crescent', firstQuarter: 'First Quarter', waxingGibbous: 'Waxing Gibbous', fullMoon: 'Full Moon', waningGibbous: 'Waning Gibbous', lastQuarter: 'Last Quarter', waningCrescent: 'Waning Crescent', phase: 'Phase', nextFullMoon: 'Next Full Moon', days: 'days', moonPath: 'Moon Path' },
  de: { title: 'Mondphase', subtitle: 'Aktuelle Mondphase an deinem Ort', illumination: 'Beleuchtung', age: 'Mondalter', distance: 'Entfernung', altitude: 'Höhe', azimuth: 'Azimut', aboveHorizon: 'Über Horizont', belowHorizon: 'Unter Horizont', newMoon: 'Neumond', waxingCrescent: 'Zunehmende Sichel', firstQuarter: 'Erstes Viertel', waxingGibbous: 'Zunehmender Mond', fullMoon: 'Vollmond', waningGibbous: 'Abnehmender Mond', lastQuarter: 'Letztes Viertel', waningCrescent: 'Abnehmende Sichel', phase: 'Phase', nextFullMoon: 'Nächster Vollmond', days: 'Tage', moonPath: 'Mondbahn' },
  fr: { title: 'Phase de la Lune', subtitle: 'Phase lunaire actuelle à votre position', illumination: 'Illumination', age: 'Âge', distance: 'Distance', altitude: 'Altitude', azimuth: 'Azimut', aboveHorizon: 'Au-dessus', belowHorizon: 'Sous l\'horizon', newMoon: 'Nouvelle Lune', waxingCrescent: 'Premier croissant', firstQuarter: 'Premier quartier', waxingGibbous: 'Gibbeuse croissante', fullMoon: 'Pleine Lune', waningGibbous: 'Gibbeuse décroissante', lastQuarter: 'Dernier quartier', waningCrescent: 'Dernier croissant', phase: 'Phase', nextFullMoon: 'Prochaine pleine lune', days: 'jours', moonPath: 'Trajectoire' },
  ja: { title: '月相', subtitle: '現在地の現在の月相', illumination: '輝面比', age: '月齢', distance: '距離', altitude: '高度', azimuth: '方位', aboveHorizon: '地平線上', belowHorizon: '地平線下', newMoon: '新月', waxingCrescent: '三日月', firstQuarter: '上弦', waxingGibbous: '十三夜月', fullMoon: '満月', waningGibbous: '十六夜月', lastQuarter: '下弦', waningCrescent: '有明月', phase: '月相', nextFullMoon: '次の満月', days: '日', moonPath: '月の軌道' },
  zh: { title: '月相', subtitle: '你所在位置的当前月相', illumination: '照明度', age: '月龄', distance: '距离', altitude: '高度', azimuth: '方位', aboveHorizon: '地平线以上', belowHorizon: '地平线以下', newMoon: '新月', waxingCrescent: '蛾眉月', firstQuarter: '上弦月', waxingGibbous: '盈凸月', fullMoon: '满月', waningGibbous: '亏凸月', lastQuarter: '下弦月', waningCrescent: '残月', phase: '月相', nextFullMoon: '下次满月', days: '天', moonPath: '月亮路径' },
  pt: { title: 'Fase da Lua', subtitle: 'Fase lunar atual em sua localização', illumination: 'Iluminação', age: 'Idade', distance: 'Distância', altitude: 'Altitude', azimuth: 'Azimute', aboveHorizon: 'Acima do horizonte', belowHorizon: 'Abaixo do horizonte', newMoon: 'Lua Nova', waxingCrescent: 'Crescente côncava', firstQuarter: 'Quarto crescente', waxingGibbous: 'Gibosa crescente', fullMoon: 'Lua Cheia', waningGibbous: 'Gibosa minguante', lastQuarter: 'Quarto minguante', waningCrescent: 'Minguante côncava', phase: 'Fase', nextFullMoon: 'Próxima Lua Cheia', days: 'dias', moonPath: 'Trajetória da Lua' },
  hi: { title: 'चंद्र कला', subtitle: 'आपके स्थान पर वर्तमान चंद्र कला', illumination: 'प्रकाशित', age: 'चंद्र आयु', distance: 'दूरी', altitude: 'ऊँचाई', azimuth: 'दिशा', aboveHorizon: 'क्षितिज से ऊपर', belowHorizon: 'क्षितिज से नीचे', newMoon: 'अमावस्या', waxingCrescent: 'शुक्ल पक्ष', firstQuarter: 'प्रथम चतुर्थी', waxingGibbous: 'शुक्ल पक्ष', fullMoon: 'पूर्णिमा', waningGibbous: 'कृष्ण पक्ष', lastQuarter: 'अंतिम चतुर्थी', waningCrescent: 'कृष्ण पक्ष', phase: 'कला', nextFullMoon: 'अगली पूर्णिमा', days: 'दिन', moonPath: 'चंद्र पथ' },
};

function phaseName(phaseAngle: number, s: Record<string, string>): string {
  // phaseAngle 0-360, 0 = new moon, 180 = full
  if (phaseAngle < 22.5 || phaseAngle >= 337.5) return s.newMoon;
  if (phaseAngle < 67.5) return s.waxingCrescent;
  if (phaseAngle < 112.5) return s.firstQuarter;
  if (phaseAngle < 157.5) return s.waxingGibbous;
  if (phaseAngle < 202.5) return s.fullMoon;
  if (phaseAngle < 247.5) return s.waningGibbous;
  if (phaseAngle < 292.5) return s.lastQuarter;
  return s.waningCrescent;
}

// Draws the moon as an SVG with the shadow portion darkened based on phase.
function MoonSVG({ phaseAngle, illumination, size }: { phaseAngle: number; illumination: number; size: number }) {
  const r = size / 2;
  const cx = r;
  const cy = r;
  // The terminator is an ellipse inscribed in the moon's circle.
  // Its x-radius varies with the phase. We use a path that combines
  // two half circles and an ellipse to produce the illuminated portion.
  const termWidth = Math.abs(Math.cos((phaseAngle * Math.PI) / 180)) * r;

  // For waxing (0-180), light is on the right; for waning (180-360), on the left
  const lightRight = phaseAngle < 180;

  // Build the illuminated shape path
  // Arc for the lit half + ellipse for terminator
  const litPath = `
    M ${cx} ${cy - r}
    A ${r} ${r} 0 0 ${lightRight ? 1 : 0} ${cx} ${cy + r}
    A ${termWidth} ${r} 0 0 ${lightRight ? 0 : 1} ${cx} ${cy - r}
    Z
  `;

  // Special cases: new moon (no light) and full moon (all light)
  const isNew = illumination < 0.02;
  const isFull = illumination > 0.98;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        <radialGradient id="moonSurface" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fdfcf6" />
          <stop offset="60%" stopColor="#e8e4d8" />
          <stop offset="100%" stopColor="#b8b2a5" />
        </radialGradient>
        <radialGradient id="moonShadow" cx="60%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#1a1f2e" />
          <stop offset="100%" stopColor="#0a0e1a" />
        </radialGradient>
        <filter id="moonGlow">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* Glow */}
      {!isNew && (
        <circle cx={cx} cy={cy} r={r + 4} fill="rgba(226, 232, 240, 0.08)" filter="url(#moonGlow)" />
      )}

      {/* Dark side (full circle dark) */}
      <circle cx={cx} cy={cy} r={r} fill="url(#moonShadow)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />

      {/* Lit side */}
      {!isNew && !isFull && (
        <path d={litPath} fill="url(#moonSurface)" />
      )}
      {isFull && (
        <>
          <circle cx={cx} cy={cy} r={r} fill="url(#moonSurface)" />
          {/* crater details for full moon */}
          <circle cx={cx - r * 0.3} cy={cy - r * 0.2} r={r * 0.08} fill="rgba(0,0,0,0.08)" />
          <circle cx={cx + r * 0.2} cy={cy + r * 0.15} r={r * 0.12} fill="rgba(0,0,0,0.08)" />
          <circle cx={cx - r * 0.1} cy={cy + r * 0.35} r={r * 0.06} fill="rgba(0,0,0,0.08)" />
          <circle cx={cx + r * 0.35} cy={cy - r * 0.3} r={r * 0.05} fill="rgba(0,0,0,0.08)" />
        </>
      )}
    </svg>
  );
}

export default function MoonPhase({ observer, date, locationLabel, lang }: Props) {
  const s = STR[lang];

  const data = useMemo(() => {
    const jd = julianDate(date);
    return moonPhase(jd, observer, date);
  }, [observer.lat, observer.lng, date]);

  const phaseLabel = phaseName(data.phaseAngle, s);

  // Estimate next full moon: cycle to 180 degrees of phase angle
  const nextFullMoonDays = useMemo(() => {
    const cycleLen = 29.530588853;
    const target = 180; // full moon phase angle
    let diff = target - data.phaseAngle;
    if (diff <= 0) diff += 360;
    return (diff / 360) * cycleLen;
  }, [data.phaseAngle]);

  const aboveHorizon = data.altitude > 0;

  // Moon path: approximate trajectory across sky over the night
  const pathPoints = useMemo(() => {
    const points: Array<{ h: number; alt: number; az: number }> = [];
    for (let i = 0; i < 24; i++) {
      const testDate = new Date(date.getTime() + i * 3600000);
      const jd = julianDate(testDate);
      const p = moonPhase(jd, observer, testDate);
      points.push({ h: i, alt: p.altitude, az: p.azimuth });
    }
    return points;
  }, [observer.lat, observer.lng, date]);

  // Simplified path rendering: alt/az horizon chart
  const W = 280;
  const H = 120;
  const pathStr = useMemo(() => {
    if (pathPoints.length === 0) return '';
    const points = pathPoints.map((p) => {
      const x = (p.az / 360) * W;
      const y = H - ((p.alt + 90) / 180) * H;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return `M ${points.join(' L ')}`;
  }, [pathPoints]);

  return (
    <div className="glass-panel p-6 h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
            <Moon size={18} className="text-space-200" />
            {s.title}
          </h3>
          <p className="text-xs text-space-400 mt-1">{s.subtitle} · {locationLabel}</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center">
        {/* Moon visualization */}
        <div className="flex flex-col items-center gap-3 shrink-0">
          <MoonSVG phaseAngle={data.phaseAngle} illumination={data.illumination} size={120} />
          <div className="text-center">
            <div className="text-sm font-semibold text-white">{phaseLabel}</div>
            <div className="text-xs text-space-400">{(data.illumination * 100).toFixed(0)}% {s.illumination}</div>
          </div>
        </div>

        {/* Data grid */}
        <div className="flex-1 grid grid-cols-2 gap-2 w-full">
          <div className="bg-space-800/50 rounded-xl p-3">
            <div className="text-[10px] text-space-500 uppercase tracking-wide">{s.age}</div>
            <div className="text-lg font-bold text-white">{data.age.toFixed(1)} <span className="text-xs text-space-400">{s.days}</span></div>
          </div>
          <div className="bg-space-800/50 rounded-xl p-3">
            <div className="text-[10px] text-space-500 uppercase tracking-wide">{s.distance}</div>
            <div className="text-lg font-bold text-white">{Math.round(data.distance).toLocaleString()} <span className="text-xs text-space-400">km</span></div>
          </div>
          <div className="bg-space-800/50 rounded-xl p-3 flex items-center gap-2">
            <ArrowUp size={14} className="text-primary-300" style={{ transform: `rotate(${data.azimuth}deg)` }} />
            <div>
              <div className="text-[10px] text-space-500 uppercase tracking-wide">{s.altitude}</div>
              <div className="text-lg font-bold text-white">{data.altitude.toFixed(1)}°</div>
            </div>
          </div>
          <div className="bg-space-800/50 rounded-xl p-3">
            <div className="text-[10px] text-space-500 uppercase tracking-wide">{s.azimuth}</div>
            <div className="text-lg font-bold text-white">{data.azimuth.toFixed(0)}°</div>
          </div>
          <div className={`col-span-2 rounded-xl p-3 flex items-center gap-2 ${aboveHorizon ? 'bg-success-600/15 border border-success-400/30' : 'bg-space-800/50 border border-white/10'}`}>
            <div className={`h-2.5 w-2.5 rounded-full ${aboveHorizon ? 'bg-success-400' : 'bg-space-500'}`} />
            <span className={`text-sm font-medium ${aboveHorizon ? 'text-success-300' : 'text-space-300'}`}>
              {aboveHorizon ? s.aboveHorizon : s.belowHorizon}
            </span>
          </div>
        </div>
      </div>

      {/* Moon path chart */}
      <div className="mt-5">
        <div className="flex items-center gap-1.5 mb-2">
          <Navigation size={12} className="text-space-400" />
          <span className="text-xs text-space-400 uppercase tracking-wide">{s.moonPath}</span>
        </div>
        <div className="bg-space-950/60 rounded-xl p-2 border border-white/5">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
            {/* Horizon line */}
            <line x1="0" y1={H * 0.5} x2={W} y2={H * 0.5} stroke="rgba(120,180,255,0.15)" strokeWidth="1" strokeDasharray="2 4" />
            <text x="4" y={H * 0.5 - 4} fontSize="9" fill="rgba(159,173,199,0.6)">Horizon</text>
            {/* Path */}
            <path d={pathStr} fill="none" stroke="rgba(226,232,240,0.4)" strokeWidth="1.5" strokeLinecap="round" />
            {/* Current position marker */}
            {pathPoints.length > 0 && (
              <circle
                cx={(data.azimuth / 360) * W}
                cy={H - ((data.altitude + 90) / 180) * H}
                r="4"
                fill="#e2e8f0"
                className="animate-glow"
              />
            )}
            {/* N/E/S/W labels */}
            <text x="2" y={H - 4} fontSize="8" fill="rgba(159,173,199,0.6)">N</text>
            <text x={W / 2 - 3} y={H - 4} fontSize="8" fill="rgba(159,173,199,0.6)">E</text>
            <text x={W - 8} y={H - 4} fontSize="8" fill="rgba(159,173,199,0.6)">S</text>
            <text x={W - 8} y={10} fontSize="8" fill="rgba(159,173,199,0.6)">W</text>
          </svg>
        </div>
      </div>

      {/* Next full moon */}
      <div className="mt-4 flex items-center justify-between bg-gradient-to-r from-accent-500/10 to-transparent border border-accent-400/20 rounded-xl p-3">
        <span className="text-xs text-space-300 flex items-center gap-1.5">
          <Moon size={12} className="text-accent-300" />
          {s.nextFullMoon}
        </span>
        <span className="text-sm font-bold text-accent-300">~{nextFullMoonDays.toFixed(0)} {s.days}</span>
      </div>
    </div>
  );
}
