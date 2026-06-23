// Astronaut Hall — browse 15 notable astronauts with images, achievements, and biographies.
import { useState } from 'react';
import type { LangCode } from '../data/planets';
import { ASTRONAUTS, type Astronaut } from '../data/astronauts';
import { Users, Award, Rocket, X, ChevronLeft, ChevronRight, Flag } from 'lucide-react';

type Props = { lang: LangCode };

const STR: Record<LangCode, Record<string, string>> = {
  en: { title: 'Astronaut Hall', subtitle: 'Meet the pioneers who shaped space exploration', agency: 'Agency', country: 'Country', missions: 'Missions', achievements: 'Achievements', biography: 'Biography', close: 'Close', prev: 'Previous', next: 'Next', of: 'of' },
  de: { title: 'Astronauten-Halle', subtitle: 'Lerne die Pioniere der Raumfahrt kennen', agency: 'Agentur', country: 'Land', missions: 'Missionen', achievements: 'Errungenschaften', biography: 'Biografie', close: 'Schließen', prev: 'Zurück', next: 'Weiter', of: 'von' },
  fr: { title: 'Panthéon des Astronautes', subtitle: 'Rencontrez les pionniers de l\'exploration spatiale', agency: 'Agence', country: 'Pays', missions: 'Missions', achievements: 'Réalisations', biography: 'Biographie', close: 'Fermer', prev: 'Précédent', next: 'Suivant', of: 'sur' },
  ja: { title: '宇宙飛行士ホール', subtitle: '宇宙探査を形作った先駆者たち', agency: '機関', country: '国', missions: 'ミッション', achievements: '業績', biography: '伝記', close: '閉じる', prev: '前へ', next: '次へ', of: '/' },
  zh: { title: '宇航员名人堂', subtitle: '认识塑造太空探索的先驱们', agency: '机构', country: '国家', missions: '任务', achievements: '成就', biography: '传记', close: '关闭', prev: '上一个', next: '下一个', of: '/' },
  pt: { title: 'Salão dos Astronautas', subtitle: 'Conheça os pioneiros da exploração espacial', agency: 'Agência', country: 'País', missions: 'Missões', achievements: 'Conquistas', biography: 'Biografia', close: 'Fechar', prev: 'Anterior', next: 'Próximo', of: 'de' },
  hi: { title: 'अंतरिक्ष यात्री हॉल', subtitle: 'अंतरिक्ष अन्वेषण को आकार देने वाले अग्रदूतों से मिलें', agency: 'एजेंसी', country: 'देश', missions: 'मिशन', achievements: 'उपलब्धियां', biography: 'जीवनी', close: 'बंद करें', prev: 'पिछला', next: 'अगला', of: 'में से' },
};

export default function AstronautHall({ lang }: Props) {
  const s = STR[lang];
  const [active, setActive] = useState<Astronaut | null>(null);
  const activeIdx = ASTRONAUTS.findIndex((a) => a.id === active?.id);

  const goTo = (delta: number) => {
    const next = (activeIdx + delta + ASTRONAUTS.length) % ASTRONAUTS.length;
    setActive(ASTRONAUTS[next]);
  };

  return (
    <div className="glass-panel p-6 h-full">
      <div className="flex items-center gap-2 mb-1">
        <Users size={20} className="text-accent-400" />
        <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
      </div>
      <p className="text-sm text-space-400 mb-5">{s.subtitle}</p>

      {/* Grid of astronaut cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {ASTRONAUTS.map((astro) => (
          <button
            key={astro.id}
            onClick={() => setActive(astro)}
            className="group text-left rounded-xl overflow-hidden border border-white/10 bg-space-800/40 hover:border-accent-400/40 hover:bg-space-800/70 transition-all"
          >
            <div className="relative h-28 overflow-hidden">
              <img src={astro.image} alt={astro.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-space-950 to-transparent" />
              <span className="absolute bottom-1.5 left-1.5 pill bg-black/60 backdrop-blur-sm text-white text-[9px]">{astro.country}</span>
            </div>
            <div className="p-2.5">
              <div className="text-xs font-semibold text-white group-hover:text-accent-300 transition-colors line-clamp-1">{astro.name}</div>
              <div className="text-[10px] text-space-500 mt-0.5 line-clamp-1">{astro.agency}</div>
              <div className="text-[10px] text-space-400 mt-1 flex items-center gap-1">
                <Rocket size={9} /> {astro.missions} {s.missions}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Detail modal */}
      {active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setActive(null)}>
          <div className="glass-panel max-w-2xl w-full max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-48 sm:h-56 overflow-hidden rounded-t-2xl">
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
              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-space-800/50 rounded-lg p-3 text-center">
                  <Flag size={14} className="mx-auto text-secondary-400 mb-1" />
                  <div className="text-[10px] text-space-500 uppercase">{s.country}</div>
                  <div className="text-sm font-semibold text-white">{active.country}</div>
                </div>
                <div className="bg-space-800/50 rounded-lg p-3 text-center">
                  <Rocket size={14} className="mx-auto text-primary-300 mb-1" />
                  <div className="text-[10px] text-space-500 uppercase">{s.missions}</div>
                  <div className="text-sm font-semibold text-white">{active.missions}</div>
                </div>
                <div className="bg-space-800/50 rounded-lg p-3 text-center">
                  <Award size={14} className="mx-auto text-accent-400 mb-1" />
                  <div className="text-[10px] text-space-500 uppercase">{s.achievements}</div>
                  <div className="text-sm font-semibold text-white">{active.achievements.length}</div>
                </div>
              </div>

              {/* Achievements list */}
              <div className="mb-4">
                <div className="text-xs text-space-400 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                  <Award size={12} className="text-accent-400" /> {s.achievements}
                </div>
                <ul className="space-y-1.5">
                  {active.achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-space-200">
                      <span className="text-accent-400 mt-0.5 shrink-0">▸</span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Biography */}
              <div>
                <div className="text-xs text-space-400 uppercase tracking-wide mb-2">{s.biography}</div>
                <p className="text-sm text-space-200 leading-relaxed">{active.biography[lang] ?? active.biography.en}</p>
              </div>

              {/* Carousel nav */}
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">
                <button onClick={() => goTo(-1)} className="btn-ghost text-sm flex items-center gap-1.5">
                  <ChevronLeft size={14} /> {s.prev}
                </button>
                <span className="text-xs text-space-500">{activeIdx + 1} {s.of} {ASTRONAUTS.length}</span>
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
