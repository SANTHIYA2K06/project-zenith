// Star Museum — browse famous stars with images and descriptions.
import { useState } from 'react';
import type { LangCode } from '../data/planets';
import { STAR_ITEMS, type StarItem } from '../data/starMuseum';
import { Star, Calendar, Radio, X, ChevronLeft, ChevronRight } from 'lucide-react';

type Props = { lang: LangCode };

const STR: Record<LangCode, Record<string, string>> = {
  en: { title: 'Star Museum', subtitle: 'Explore the most fascinating stars in our galaxy', type: 'Star type', constellation: 'Constellation', distance: 'Distance', close: 'Close', prev: 'Previous', next: 'Next', of: 'of', lightYears: 'light-years' },
  de: { title: 'Sternenmuseum', subtitle: 'Entdecke die faszinierendsten Sterne unserer Galaxis', type: 'Sternentyp', constellation: 'Sternbild', distance: 'Entfernung', close: 'Schließen', prev: 'Zurück', next: 'Weiter', of: 'von', lightYears: 'Lichtjahre' },
  fr: { title: 'Musée des étoiles', subtitle: 'Explorez les étoiles les plus fascinantes de notre galaxie', type: 'Type', constellation: 'Constellation', distance: 'Distance', close: 'Fermer', prev: 'Précédent', next: 'Suivant', of: 'sur', lightYears: 'années-lumière' },
  ja: { title: '恒星博物館', subtitle: '銀河で最も魅力的な恒星を探検', type: '恒星型', constellation: '星座', distance: '距離', close: '閉じる', prev: '前へ', next: '次へ', of: '/', lightYears: '光年' },
  zh: { title: '恒星博物馆', subtitle: '探索银河中最迷人的恒星', type: '恒星类型', constellation: '星座', distance: '距离', close: '关闭', prev: '上一个', next: '下一个', of: '/', lightYears: '光年' },
  pt: { title: 'Museu das Estrelas', subtitle: 'Explore as estrelas mais fascinantes da galáxia', type: 'Tipo', constellation: 'Constelação', distance: 'Distância', close: 'Fechar', prev: 'Anterior', next: 'Próximo', of: 'de', lightYears: 'anos-luz' },
  hi: { title: 'तारा संग्रहालय', subtitle: 'हमारी आकाशगंगा के सबसे आकर्षक तारों का अन्वेषण करें', type: 'तारा प्रकार', constellation: 'नक्षत्र', distance: 'दूरी', close: 'बंद करें', prev: 'पिछला', next: 'अगला', of: 'में से', lightYears: 'प्रकाश-वर्ष' },
};

export default function StarMuseum({ lang }: Props) {
  const s = STR[lang];
  const [active, setActive] = useState<StarItem | null>(null);
  const activeIdx = STAR_ITEMS.findIndex((i) => i.id === active?.id);

  const goTo = (delta: number) => {
    const next = (activeIdx + delta + STAR_ITEMS.length) % STAR_ITEMS.length;
    setActive(STAR_ITEMS[next]);
  };

  return (
    <div className="glass-panel p-6 h-full">
      <div className="flex items-center gap-2 mb-1">
        <Star size={20} className="text-accent-400" />
        <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
      </div>
      <p className="text-sm text-space-400 mb-5">{s.subtitle}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {STAR_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item)}
            className="group text-left rounded-xl overflow-hidden border border-white/10 bg-space-800/40 hover:border-accent-400/40 hover:bg-space-800/70 transition-all"
          >
            <div className="relative h-32 overflow-hidden">
              <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-space-950 to-transparent" />
              <span className="absolute bottom-2 left-2 pill bg-black/60 backdrop-blur-sm text-white text-[10px]">{item.type.split(' ')[0]}</span>
            </div>
            <div className="p-3">
              <div className="text-sm font-semibold text-white group-hover:text-accent-300 transition-colors">{item.name}</div>
              <div className="text-[11px] text-space-500 mt-0.5">{item.constellation}</div>
              <div className="text-[11px] text-space-400 mt-1 flex items-center gap-1">
                <Star size={10} /> {item.distanceLy} {s.lightYears}
              </div>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setActive(null)}>
          <div className="glass-panel max-w-2xl w-full max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-48 sm:h-64 overflow-hidden rounded-t-2xl">
              <img src={active.image} alt={active.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-space-950/30 to-transparent" />
              <button onClick={() => setActive(null)} className="btn-ghost absolute top-3 right-3 !p-2 bg-black/40" title={s.close}>
                <X size={16} />
              </button>
              <div className="absolute bottom-3 left-4">
                <h3 className="font-display text-2xl font-bold text-white">{active.name}</h3>
                <div className="text-sm text-space-300">{active.constellation}</div>
              </div>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-space-800/50 rounded-lg p-3 text-center">
                  <Radio size={14} className="mx-auto text-accent-400 mb-1" />
                  <div className="text-[10px] text-space-500 uppercase">{s.type}</div>
                  <div className="text-sm font-semibold text-white">{active.type.split(' ')[0]}</div>
                </div>
                <div className="bg-space-800/50 rounded-lg p-3 text-center">
                  <Star size={14} className="mx-auto text-secondary-400 mb-1" />
                  <div className="text-[10px] text-space-500 uppercase">{s.constellation}</div>
                  <div className="text-sm font-semibold text-white">{active.constellation}</div>
                </div>
                <div className="bg-space-800/50 rounded-lg p-3 text-center">
                  <Calendar size={14} className="mx-auto text-primary-300 mb-1" />
                  <div className="text-[10px] text-space-500 uppercase">{s.distance}</div>
                  <div className="text-sm font-semibold text-white">{active.distanceLy} {s.lightYears}</div>
                </div>
              </div>
              <p className="text-sm text-space-200 leading-relaxed">{active.description[lang] ?? active.description.en}</p>
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">
                <button onClick={() => goTo(-1)} className="btn-ghost text-sm flex items-center gap-1.5"><ChevronLeft size={14} /> {s.prev}</button>
                <span className="text-xs text-space-500">{activeIdx + 1} {s.of} {STAR_ITEMS.length}</span>
                <button onClick={() => goTo(1)} className="btn-ghost text-sm flex items-center gap-1.5">{s.next} <ChevronRight size={14} /></button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
