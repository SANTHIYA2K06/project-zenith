// Satellite Museum — browse famous satellites with images and descriptions.
import { useState } from 'react';
import type { LangCode } from '../data/planets';
import { MUSEUM_ITEMS, type MuseumItem } from '../data/satelliteMuseum';
import { Satellite, Calendar, Radio, Orbit, X, ChevronLeft, ChevronRight } from 'lucide-react';

type Props = { lang: LangCode };

const STR: Record<LangCode, Record<string, string>> = {
  en: { title: 'Satellite Museum', subtitle: 'Explore humanity\'s most remarkable spacecraft', agency: 'Agency', launched: 'Launched', orbit: 'Orbit', close: 'Close', prev: 'Previous', next: 'Next', of: 'of' },
  de: { title: 'Satellitenmuseum', subtitle: 'Entdecke die bemerkenswertesten Raumfahrzeuge der Menschheit', agency: 'Agentur', launched: 'Start', orbit: 'Orbit', close: 'Schließen', prev: 'Zurück', next: 'Weiter', of: 'von' },
  fr: { title: 'Musée des satellites', subtitle: 'Explorez les engins spatiaux les plus remarquables', agency: 'Agence', launched: 'Lancé', orbit: 'Orbite', close: 'Fermer', prev: 'Précédent', next: 'Suivant', of: 'sur' },
  ja: { title: '衛星博物馆', subtitle: '人類の最も注目すべき宇宙船を探検', agency: '機関', launched: '打ち上げ', orbit: '軌道', close: '閉じる', prev: '前へ', next: '次へ', of: '/' },
  zh: { title: '卫星博物馆', subtitle: '探索人类最杰出的航天器', agency: '机构', launched: '发射', orbit: '轨道', close: '关闭', prev: '上一个', next: '下一个', of: '/' },
  pt: { title: 'Museu de Satélites', subtitle: 'Explore as espaçonaves mais notáveis da humanidade', agency: 'Agência', launched: 'Lançado', orbit: 'Órbita', close: 'Fechar', prev: 'Anterior', next: 'Próximo', of: 'de' },
  hi: { title: 'उपग्रह संग्रहालय', subtitle: 'मानवता के सबसे उल्लेखनीय अंतरिक्ष यान का अन्वेषण करें', agency: 'एजेंसी', launched: 'लॉन्च', orbit: 'कक्षा', close: 'बंद करें', prev: 'पिछला', next: 'अगला', of: 'में से' },
};

export default function SatelliteMuseum({ lang }: Props) {
  const s = STR[lang];
  const [active, setActive] = useState<MuseumItem | null>(null);
  const activeIdx = MUSEUM_ITEMS.findIndex((i) => i.id === active?.id);

  const goTo = (delta: number) => {
    const next = (activeIdx + delta + MUSEUM_ITEMS.length) % MUSEUM_ITEMS.length;
    setActive(MUSEUM_ITEMS[next]);
  };

  return (
    <div className="glass-panel p-6 h-full">
      <div className="flex items-center gap-2 mb-1">
        <Satellite size={20} className="text-secondary-400" />
        <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
      </div>
      <p className="text-sm text-space-400 mb-5">{s.subtitle}</p>

      {/* Grid of satellite cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {MUSEUM_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item)}
            className="group text-left rounded-xl overflow-hidden border border-white/10 bg-space-800/40 hover:border-primary-400/40 hover:bg-space-800/70 transition-all"
          >
            <div className="relative h-32 overflow-hidden">
              <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-space-950 to-transparent" />
              <span className="absolute bottom-2 left-2 pill bg-black/60 backdrop-blur-sm text-white text-[10px]">{item.orbit}</span>
            </div>
            <div className="p-3">
              <div className="text-sm font-semibold text-white group-hover:text-primary-300 transition-colors">{item.name}</div>
              <div className="text-[11px] text-space-500 mt-0.5">{item.agency}</div>
              <div className="text-[11px] text-space-400 mt-1 flex items-center gap-1">
                <Calendar size={10} /> {item.year} · <Orbit size={10} /> {item.orbit.split(' ')[0]}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Modal detail view */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setActive(null)}
        >
          <div
            className="glass-panel max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 sm:h-64 overflow-hidden rounded-t-2xl">
              <img src={active.image} alt={active.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-space-950/30 to-transparent" />
              <button onClick={() => setActive(null)} className="btn-ghost absolute top-3 right-3 !p-2 bg-black/40" title={s.close}>
                <X size={16} />
              </button>
              <div className="absolute bottom-3 left-4">
                <h3 className="font-display text-2xl font-bold text-white">{active.name}</h3>
                <div className="text-sm text-space-300">{active.agency}</div>
              </div>
            </div>

            <div className="p-5">
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-space-800/50 rounded-lg p-3 text-center">
                  <Calendar size={14} className="mx-auto text-primary-400 mb-1" />
                  <div className="text-[10px] text-space-500 uppercase">{s.launched}</div>
                  <div className="text-sm font-semibold text-white">{active.year}</div>
                </div>
                <div className="bg-space-800/50 rounded-lg p-3 text-center">
                  <Radio size={14} className="mx-auto text-secondary-400 mb-1" />
                  <div className="text-[10px] text-space-500 uppercase">{s.agency}</div>
                  <div className="text-sm font-semibold text-white truncate" title={active.agency}>{active.agency.split('/')[0].trim()}</div>
                </div>
                <div className="bg-space-800/50 rounded-lg p-3 text-center">
                  <Orbit size={14} className="mx-auto text-accent-400 mb-1" />
                  <div className="text-[10px] text-space-500 uppercase">{s.orbit}</div>
                  <div className="text-sm font-semibold text-white">{active.orbit}</div>
                </div>
              </div>

              <p className="text-sm text-space-200 leading-relaxed">
                {active.description[lang] ?? active.description.en}
              </p>

              {/* Carousel nav */}
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">
                <button onClick={() => goTo(-1)} className="btn-ghost text-sm flex items-center gap-1.5">
                  <ChevronLeft size={14} /> {s.prev}
                </button>
                <span className="text-xs text-space-500">{activeIdx + 1} {s.of} {MUSEUM_ITEMS.length}</span>
                <button onClick={() => goTo(1)} className="btn-ghost text-sm flex items-center gap-1.5">
                  {s.next} <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
