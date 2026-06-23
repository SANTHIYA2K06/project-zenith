// Bottom time-travel control.
// Lets the user scrub forward/backward in time. The sky positions recompute live
// based on the chosen date. Presets: now, +/-1h, +/-1d, +/-1w, +/-1mo, +/-1y.

import { useCallback } from 'react';
import { Clock, Rewind, FastForward, Play, Pause, RotateCcw } from 'lucide-react';
import type { LangCode } from '../data/planets';

type Props = {
  date: Date;
  onChange: (d: Date) => void;
  isLive: boolean;
  onToggleLive: () => void;
  lang: LangCode;
};

const STRINGS: Record<LangCode, Record<string, string>> = {
  en: { timeTravel: 'Time Travel', now: 'Now', live: 'Live', hour: '1h', day: '1d', week: '1w', month: '1mo', year: '1y', playing: 'Playing', paused: 'Paused' },
  de: { timeTravel: 'Zeitreise', now: 'Jetzt', live: 'Live', hour: '1 Std', day: '1 T', week: '1 Wo', month: '1 Mo', year: '1 J', playing: 'Läuft', paused: 'Pausiert' },
  fr: { timeTravel: 'Voyage dans le temps', now: "Maintenant", live: 'Direct', hour: '1 h', day: '1 j', week: '1 sem', month: '1 mois', year: '1 an', playing: 'En lecture', paused: 'Pause' },
  ja: { timeTravel: 'タイムトラベル', now: '現在', live: 'ライブ', hour: '1時間', day: '1日', week: '1週', month: '1ヶ月', year: '1年', playing: '再生中', paused: '一時停止' },
  zh: { timeTravel: '时间旅行', now: '现在', live: '实时', hour: '1小时', day: '1天', week: '1周', month: '1月', year: '1年', playing: '播放中', paused: '已暂停' },
  pt: { timeTravel: 'Viagem no tempo', now: 'Agora', live: 'Ao vivo', hour: '1h', day: '1d', week: '1sem', month: '1mês', year: '1ano', playing: 'Reproduzindo', paused: 'Pausado' },
  hi: { timeTravel: 'समय यात्रा', now: 'अभी', live: 'लाइव', hour: '1घं', day: '1दिन', week: '1सप्ताह', month: '1मा', year: '1वर्ष', playing: 'चल रहा है', paused: 'रुका हुआ' },
};

export default function TimeTravel({ date, onChange, isLive, onToggleLive, lang }: Props) {
  const s = STRINGS[lang];

  const shift = useCallback(
    (ms: number) => {
      const d = new Date(date.getTime() + ms);
      onChange(d);
    },
    [date, onChange]
  );

  const datetimeLocalValue = (() => {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  })();

  return (
    <div className="glass-panel px-4 py-3 mx-3 mb-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        {/* Header */}
        <div className="flex items-center gap-2 text-sm text-space-200 shrink-0">
          <Clock size={16} className="text-accent-400" />
          <span className="font-semibold text-white">{s.timeTravel}</span>
          <span className={`pill ${isLive ? 'bg-secondary-700 text-white' : 'bg-white/5 text-space-300'} ml-1`}>
            {isLive ? s.live : s.paused}
          </span>
        </div>

        {/* Preset shifts */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => onChange(new Date())}
            className="pill bg-primary-600/30 hover:bg-primary-600/50 text-primary-100 border border-primary-500/30"
          >
            <RotateCcw size={12} /> {s.now}
          </button>
          <button onClick={() => shift(-365 * 86400000)} className="btn-ghost text-xs"><Rewind size={14} /> -{s.year}</button>
          <button onClick={() => shift(-30 * 86400000)} className="btn-ghost text-xs">-{s.month}</button>
          <button onClick={() => shift(-7 * 86400000)} className="btn-ghost text-xs">-{s.week}</button>
          <button onClick={() => shift(-86400000)} className="btn-ghost text-xs">-{s.day}</button>
          <button onClick={() => shift(-3600000)} className="btn-ghost text-xs">-{s.hour}</button>

          <button
            onClick={onToggleLive}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-500/20 hover:bg-accent-500/40 text-accent-300 mx-1 transition-all"
            title={isLive ? s.paused : s.playing}
          >
            {isLive ? <Pause size={14} /> : <Play size={14} />}
          </button>

          <button onClick={() => shift(3600000)} className="btn-ghost text-xs">+{s.hour}</button>
          <button onClick={() => shift(86400000)} className="btn-ghost text-xs">+{s.day}</button>
          <button onClick={() => shift(7 * 86400000)} className="btn-ghost text-xs">+{s.week}</button>
          <button onClick={() => shift(30 * 86400000)} className="btn-ghost text-xs">+{s.month}</button>
          <button onClick={() => shift(365 * 86400000)} className="btn-ghost text-xs"><FastForward size={14} /> +{s.year}</button>
        </div>

        {/* DateTime picker */}
        <div className="flex items-center gap-2 lg:ml-auto">
          <input
            type="datetime-local"
            value={datetimeLocalValue}
            onChange={(e) => {
              const v = e.target.value;
              if (v) {
                const d = new Date(v);
                if (!isNaN(d.getTime())) onChange(d);
              }
            }}
            className="bg-space-950/60 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white outline-none focus:border-primary-500/50 [color-scheme:dark]"
          />
          <span className="text-xs text-space-400 hidden md:inline">{date.toUTCString().slice(0, 22)} UTC</span>
        </div>
      </div>
    </div>
  );
}
