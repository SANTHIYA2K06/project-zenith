// Games section — tabbed interface for quiz, satellite puzzle, and photo editor.
import { useState } from 'react';
import type { LangCode } from '../data/planets';
import { Brain, Puzzle, Camera, Gamepad2 } from 'lucide-react';
import SpaceQuiz from './games/SpaceQuiz';
import SatellitePuzzle from './games/SatellitePuzzle';
import PhotoEditor from './games/PhotoEditor';

type Props = { lang: LangCode };
type Tab = 'quiz' | 'puzzle' | 'photo';

const STR: Record<LangCode, { title: string; tabs: Record<Tab, string> }> = {
  en: { title: 'Space Games', tabs: { quiz: 'Quiz', puzzle: 'Puzzle', photo: 'Photo Studio' } },
  de: { title: 'Weltraumspiele', tabs: { quiz: 'Quiz', puzzle: 'Puzzle', photo: 'Fotostudio' } },
  fr: { title: 'Jeux spatiaux', tabs: { quiz: 'Quiz', puzzle: 'Puzzle', photo: 'Studio photo' } },
  ja: { title: '宇宙ゲーム', tabs: { quiz: 'クイズ', puzzle: 'パズル', photo: '写真スタジオ' } },
  zh: { title: '太空游戏', tabs: { quiz: '测验', puzzle: '谜题', photo: '照相馆' } },
  pt: { title: 'Jogos espaciais', tabs: { quiz: 'Quiz', puzzle: 'Quebra-cabeça', photo: 'Estúdio' } },
  hi: { title: 'अंतरिक्ष खेल', tabs: { quiz: 'क्विज़', puzzle: 'पहेली', photo: 'फोटो स्टूडियो' } },
};

const TAB_ICONS: Record<Tab, typeof Brain> = {
  quiz: Brain,
  puzzle: Puzzle,
  photo: Camera,
};

export default function Games({ lang }: Props) {
  const s = STR[lang];
  const [tab, setTab] = useState<Tab>('quiz');

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center gap-2 mb-4">
        <Gamepad2 size={20} className="text-accent-400" />
        <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
      </div>

      <div className="flex items-center gap-1 rounded-xl bg-white/5 border border-white/10 p-1 mb-5 max-w-md">
        {(Object.keys(s.tabs) as Tab[]).map((t) => {
          const Icon = TAB_ICONS[t];
          return (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === t ? 'bg-primary-600 text-white shadow-md shadow-primary-600/30' : 'text-space-300 hover:text-white'
              }`}
            >
              <Icon size={15} /> <span className="hidden sm:inline">{s.tabs[t]}</span>
            </button>
          );
        })}
      </div>

      {tab === 'quiz' && <SpaceQuiz lang={lang} />}
      {tab === 'puzzle' && <SatellitePuzzle lang={lang} />}
      {tab === 'photo' && <PhotoEditor lang={lang} />}
    </div>
  );
}
