// Right-side panel: shows planets, satellites, and stars above the horizon
// with their altitude/azimuth, magnitude, and a short description in the
// currently-selected language.

import { useMemo, useState } from 'react';
import type { SkyData, SkyObject } from '../lib/useSkyData';
import type { LangCode } from '../data/planets';
import { Globe2, Satellite, Sparkles, Star as StarIcon, Sun, Moon } from 'lucide-react';

type Props = {
  data: SkyData;
  lang: LangCode;
};

type Filter = 'all' | 'planet' | 'satellite' | 'star';
type Visibility = 'visible' | 'all';

const STRINGS: Record<LangCode, Record<string, string>> = {
  en: { above: 'Above horizon', all: 'All sky objects', planets: 'Planets', satellites: 'Satellites', stars: 'Stars', visible: 'Visible now', allv: 'Show all', alt: 'Alt', az: 'Az', noResults: 'No objects match your filter.', dist: 'Distance', magnitude: 'Magnitude', constellation: 'Constellation', orbit: 'Orbit' },
  de: { above: 'Über dem Horizont', all: 'Alle Himmelsobjekte', planets: 'Planeten', satellites: 'Satelliten', stars: 'Sterne', visible: 'Jetzt sichtbar', allv: 'Alle zeigen', alt: 'Höhe', az: 'Az', noResults: 'Keine Objekte entsprechen dem Filter.', dist: 'Entfernung', magnitude: 'Größe', constellation: 'Sternbild', orbit: 'Umlaufbahn' },
  fr: { above: 'Au-dessus de l\'horizon', all: 'Tous les objets', planets: 'Planètes', satellites: 'Satellites', stars: 'Étoiles', visible: 'Visible maintenant', allv: 'Tout afficher', alt: 'Alt', az: 'Az', noResults: 'Aucun objet ne correspond au filtre.', dist: 'Distance', magnitude: 'Magnitude', constellation: 'Constellation', orbit: 'Orbite' },
  ja: { above: '地平線上', all: '全天体', planets: '惑星', satellites: '人工衛星', stars: '恒星', visible: '現在見える', allv: 'すべて表示', alt: '高度', az: '方位', noResults: '該当する天体はありません。', dist: '距離', magnitude: '等級', constellation: '星座', orbit: '軌道' },
  zh: { above: '地平线上', all: '全部天体', planets: '行星', satellites: '卫星', stars: '恒星', visible: '现在可见', allv: '显示全部', alt: '高度', az: '方位', noResults: '没有符合筛选条件的天体。', dist: '距离', magnitude: '星等', constellation: '星座', orbit: '轨道' },
  pt: { above: 'Acima do horizonte', all: 'Todos os objetos', planets: 'Planetas', satellites: 'Satélites', stars: 'Estrelas', visible: 'Visível agora', allv: 'Mostrar tudo', alt: 'Alt', az: 'Az', noResults: 'Nenhum objeto corresponde ao filtro.', dist: 'Distância', magnitude: 'Magnitude', constellation: 'Constelação', orbit: 'Órbita' },
  hi: { above: 'क्षितिज के ऊपर', all: 'सभी आकाश वस्तुएं', planets: 'ग्रह', satellites: 'उपग्रह', stars: 'तारे', visible: 'अभी दृश्य', allv: 'सभी दिखाएं', alt: 'ऊँचाई', az: 'दिशा', noResults: 'आपके फ़िल्टर से कोई वस्तु मेल नहीं खाती।', dist: 'दूरी', magnitude: 'परिमाण', constellation: 'नक्षत्र', orbit: 'कक्षा' },
};

function objectIcon(o: SkyObject) {
  if (o.kind === 'planet') {
    return o.key === 'sun' ? <Sun size={16} /> : o.key === 'moon' ? <Moon size={16} /> : <Globe2 size={16} />;
  }
  if (o.kind === 'satellite') return <Satellite size={16} />;
  return <StarIcon size={16} />;
}

// Compass direction for an azimuth in degrees.
function azToCompass(az: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(az / 45) % 8];
}

export default function SkyPanel({ data, lang }: Props) {
  const [filter, setFilter] = useState<Filter>('all');
  const [visibility, setVisibility] = useState<Visibility>('visible');

  const s = STRINGS[lang];
  const filtered = useMemo(() => {
    return data.objects
      .filter((o) => (visibility === 'visible' ? o.visible : true))
      .filter((o) => (filter === 'all' ? true : o.kind === filter))
      .sort((a, b) => b.altitude - a.altitude);
  }, [data, filter, visibility]);

  const counts = useMemo(() => {
    let p = 0, sat = 0, st = 0;
    for (const o of data.objects) {
      if (!o.visible) continue;
      if (o.kind === 'planet') p++;
      else if (o.kind === 'satellite') sat++;
      else st++;
    }
    return { p, sat, st };
  }, [data]);

  const filterBtn = (f: Filter, label: string, count?: number) => (
    <button
      onClick={() => setFilter(f)}
      className={`pill ${
        filter === f ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30' : 'bg-white/5 text-space-300 hover:bg-white/10'
      }`}
    >
      {label}
      {count !== undefined && <span className="opacity-70">{count}</span>}
    </button>
  );

  return (
    <div className="flex h-full flex-col">
      {/* Stats header */}
      <div className="px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-2 text-sm text-space-300">
          <Sparkles size={16} className="text-accent-400" />
          <span>
            {s.above}: <span className="font-semibold text-white">{data.visibleCount}</span>
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {filterBtn('all', s.all)}
          {filterBtn('planet', s.planets, counts.p)}
          {filterBtn('satellite', s.satellites, counts.sat)}
          {filterBtn('star', s.stars, counts.st)}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <button
            onClick={() => setVisibility('visible')}
            className={`pill ${visibility === 'visible' ? 'bg-secondary-700 text-white' : 'bg-white/5 text-space-300 hover:bg-white/10'}`}
          >
            {s.visible}
          </button>
          <button
            onClick={() => setVisibility('all')}
            className={`pill ${visibility === 'all' ? 'bg-secondary-700 text-white' : 'bg-white/5 text-space-300 hover:bg-white/10'}`}
          >
            {s.allv}
          </button>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
        {filtered.length === 0 && (
          <div className="text-center text-space-400 text-sm py-8">{s.noResults}</div>
        )}
        {filtered.map((o, i) => (
          <SkyCard key={`${o.kind}-${o.name}-${i}`} obj={o} strings={s} />
        ))}
      </div>
    </div>
  );
}

function SkyCard({ obj, strings }: { obj: SkyObject; strings: Record<string, string> }) {
  return (
    <div className="group glass-panel p-3 hover:border-white/20 transition-all animate-slide-up">
      <div className="flex items-start gap-3">
        <div
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
          style={{
            backgroundColor: `${obj.color}22`,
            color: obj.color,
            boxShadow: `0 0 12px ${obj.color}33`,
          }}
        >
          {objectIcon(obj)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-semibold text-white truncate">{obj.name}</h4>
            <span className="text-[10px] uppercase tracking-wide text-space-400">
              {obj.kind}
            </span>
          </div>

          {/* Alt/Az */}
          <div className="mt-1 flex items-center gap-3 text-xs text-space-300">
            <span>{strings.alt}: <span className="text-white">{obj.altitude.toFixed(1)}°</span></span>
            <span>{strings.az}: <span className="text-white">{obj.azimuth.toFixed(0)}° {azToCompass(obj.azimuth)}</span></span>
          </div>

          {/* Kind-specific */}
          {obj.kind === 'star' && (
            <div className="mt-1 flex items-center gap-3 text-[11px] text-space-400">
              <span>{strings.constellation}: {obj.constellation}</span>
              <span>{strings.magnitude}: {obj.magnitude.toFixed(2)}</span>
            </div>
          )}
          {obj.kind === 'satellite' && (
            <div className="mt-1 flex items-center gap-3 text-[11px] text-space-400">
              <span>{strings.orbit}: {obj.orbitType}</span>
              <span>{strings.dist}: {obj.distanceKm.toFixed(0)} km</span>
            </div>
          )}
          {obj.kind === 'planet' && (
            <div className="mt-1 text-[11px] text-space-400">
              {strings.magnitude}: {obj.magnitude.toFixed(1)}
            </div>
          )}

          {/* Description */}
          <p className="mt-2 text-xs text-space-300 leading-relaxed line-clamp-3">{obj.description}</p>
        </div>
      </div>
    </div>
  );
}
