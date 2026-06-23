// Satellite arranging puzzle — order satellites from lowest to highest orbit altitude.
import { useState, useMemo, useEffect } from 'react';
import type { LangCode } from '../../data/planets';
import { SATELLITES } from '../../data/satellites';
import { ArrowUp, ArrowDown, CheckCircle2, RotateCcw, Trophy } from 'lucide-react';

type Props = { lang: LangCode };

const STR: Record<LangCode, Record<string, string>> = {
  en: { title: 'Satellite Puzzle', desc: 'Arrange these satellites from lowest to highest orbit altitude.', lowest: 'Lowest orbit', highest: 'Highest orbit', check: 'Check Answer', reset: 'Shuffle', correct: 'Perfect! You ordered them correctly.', wrong: 'Not quite — try again.', alt: 'Altitude', solved: 'Solved!', moves: 'moves' },
  de: { title: 'Satelliten-Puzzle', desc: 'Ordne diese Satelliten vom niedrigsten zum höchsten Orbit.', lowest: 'Niedrigster Orbit', highest: 'Höchster Orbit', check: 'Prüfen', reset: 'Mischen', correct: 'Perfekt! Richtig sortiert.', wrong: 'Noch nicht ganz — versuche es erneut.', alt: 'Höhe', solved: 'Gelöst!', moves: 'Züge' },
  fr: { title: 'Puzzle satellites', desc: 'Classez ces satellites du plus bas au plus haut en orbite.', lowest: 'Orbite basse', highest: 'Orbite haute', check: 'Vérifier', reset: 'Mélanger', correct: 'Parfait ! Bon ordre.', wrong: 'Pas tout à fait — réessayez.', alt: 'Altitude', solved: 'Résolu !', moves: 'coups' },
  ja: { title: '衛星パズル', desc: 'これらの衛星を軌道高度が低い順に並べてください。', lowest: '低軌道', highest: '高軌道', check: '確認', reset: 'シャッフル', correct: '正解！正しく並びました。', wrong: '違います — もう一度。', alt: '高度', solved: '解決！', moves: '手' },
  zh: { title: '卫星排序谜题', desc: '将这些卫星按轨道高度从低到高排列。', lowest: '最低轨道', highest: '最高轨道', check: '检查答案', reset: '打乱', correct: '完美！顺序正确。', wrong: '不对——再试一次。', alt: '高度', solved: '已解决！', moves: '步' },
  pt: { title: 'Quebra-cabeça de satélites', desc: 'Organize os satélites da menor para a maior altitude.', lowest: 'Órbita baixa', highest: 'Órbita alta', check: 'Verificar', reset: 'Embaralhar', correct: 'Perfeito! Ordenado corretamente.', wrong: 'Quase — tente de novo.', alt: 'Altitude', solved: 'Resolvido!', moves: 'movimentos' },
  hi: { title: 'उपग्रह पहेली', desc: 'इन उपग्रहों को सबसे कम से सबसे अधिक कक्षा ऊँचाई के क्रम में लगाएँ।', lowest: 'न्यूनतम कक्षा', highest: 'अधिकतम कक्षा', check: 'जाँच करें', reset: 'फेरबदल', correct: 'उत्तम! सही क्रम।', wrong: 'लगभग — पुनः प्रयास।', alt: 'ऊँचाई', solved: 'हल हुआ!', moves: 'चाल' },
};

function avgAltitude(sat: typeof SATELLITES[number]): number {
  // approximate from mean motion (rev/day) using Kepler's third law
  const T = (1440 / sat.meanMotion) * 60; // period in seconds
  const GM = 3.986e14;
  const a = Math.cbrt((GM * T * T) / (4 * Math.PI * Math.PI)); // semi-major axis in meters
  return (a - 6371000) / 1000; // altitude in km
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const ORBIT_ALTS = SATELLITES.map((s) => ({ name: s.name, color: s.color, orbitType: s.orbitType, alt: avgAltitude(s) }));
const SORTED = [...ORBIT_ALTS].sort((a, b) => a.alt - b.alt);

export default function SatellitePuzzle({ lang }: Props) {
  const s = STR[lang];
  const [order, setOrder] = useState(() => shuffle(ORBIT_ALTS.map((_, i) => i)));
  const [checked, setChecked] = useState(false);
  const [moves, setMoves] = useState(0);

  // reshuffle on mount if already sorted
  useEffect(() => {
    const sortedIdx = [...ORBIT_ALTS.keys()].sort((a, b) => ORBIT_ALTS[a].alt - ORBIT_ALTS[b].alt);
    if (order.every((v, i) => v === sortedIdx[i])) setOrder(shuffle(ORBIT_ALTS.map((_, i) => i)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    const next = [...order];
    [next[i], next[j]] = [next[j], next[i]];
    setOrder(next);
    setMoves((m) => m + 1);
    setChecked(false);
  };

  const isCorrect = useMemo(() => {
    return order.every((origIdx, pos) => ORBIT_ALTS[origIdx] === SORTED[pos]);
  }, [order]);

  const reshuffle = () => {
    setOrder(shuffle(ORBIT_ALTS.map((_, i) => i)));
    setChecked(false);
    setMoves(0);
  };

  return (
    <div>
      <p className="text-sm text-space-400 mb-4">{s.desc}</p>
      <div className="flex items-center justify-between text-xs text-space-400 mb-2">
        <span className="flex items-center gap-1"><ArrowDown size={12} /> {s.lowest}</span>
        <span className="flex items-center gap-1">{s.highest} <ArrowUp size={12} /></span>
      </div>

      <ul className="space-y-2">
        {order.map((origIdx, pos) => {
          const sat = ORBIT_ALTS[origIdx];
          const correctPos = SORTED.indexOf(sat);
          const inRightPlace = checked && pos === correctPos;
          return (
            <li
              key={origIdx}
              className={`flex items-center gap-3 rounded-xl border p-3 transition-all ${
                inRightPlace ? 'bg-success-600/15 border-success-400/40' : 'bg-space-800/60 border-white/10'
              }`}
            >
              <span className="text-xs text-space-500 w-6 text-center font-mono">#{pos + 1}</span>
              <span className="h-3 w-3 rounded-full shrink-0" style={{ background: sat.color }} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-white truncate">{sat.name}</div>
                <div className="text-xs text-space-500">{sat.orbitType}</div>
              </div>
              {checked && (
                <span className="text-xs text-space-400 font-mono">{s.alt}: {sat.alt.toFixed(0)} km</span>
              )}
              {inRightPlace && <CheckCircle2 size={18} className="text-success-400" />}
              <div className="flex gap-1">
                <button onClick={() => move(pos, -1)} disabled={pos === 0} className="btn-ghost !p-1.5 disabled:opacity-30" title="Move up">
                  <ArrowUp size={14} />
                </button>
                <button onClick={() => move(pos, 1)} disabled={pos === order.length - 1} className="btn-ghost !p-1.5 disabled:opacity-30" title="Move down">
                  <ArrowDown size={14} />
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {checked && (
        <div className={`mt-4 rounded-xl p-3 text-sm ${isCorrect ? 'bg-success-600/15 text-success-300' : 'bg-error-600/15 text-error-300'}`}>
          {isCorrect ? `${s.correct} (${moves} ${s.moves})` : s.wrong}
        </div>
      )}

      <div className="flex gap-2 mt-4">
        {!isCorrect || !checked ? (
          <button onClick={() => setChecked(true)} className="btn-primary flex-1">
            {s.check}
          </button>
        ) : (
          <button onClick={reshuffle} className="btn-primary flex-1 flex items-center justify-center gap-2">
            <RotateCcw size={15} /> {s.reset}
          </button>
        )}
        {checked && !isCorrect && (
          <button onClick={reshuffle} className="btn-ghost flex items-center gap-2">
            <RotateCcw size={15} /> {s.reset}
          </button>
        )}
      </div>

      {checked && isCorrect && (
        <div className="mt-3 flex items-center justify-center gap-2 text-accent-300">
          <Trophy size={20} />
          <span className="font-semibold">{s.solved}</span>
        </div>
      )}
    </div>
  );
}
