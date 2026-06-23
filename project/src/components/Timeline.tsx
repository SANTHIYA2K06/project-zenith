// Space Timeline — 10 key events from 1900 to present with images and English voice narration.
import { useState, useEffect } from 'react';
import type { LangCode } from '../data/planets';
import { TIMELINE_EVENTS, type TimelineEvent } from '../data/timeline';
import { Clock, Volume2, Square, ChevronLeft, ChevronRight, X } from 'lucide-react';

type Props = { lang: LangCode };

const STR: Record<LangCode, Record<string, string>> = {
  en: { title: 'Space Timeline', subtitle: 'Key events in space exploration from 1900 to today', listen: 'Listen', stop: 'Stop', close: 'Close', prev: 'Previous', next: 'Next', of: 'of', voiceUnsupported: 'Voice narration not supported in this browser' },
  de: { title: 'Weltraum-Zeitleiste', subtitle: 'Schlüsselereignisse der Raumfahrt von 1900 bis heute', listen: 'Anhören', stop: 'Stopp', close: 'Schließen', prev: 'Zurück', next: 'Weiter', of: 'von', voiceUnsupported: 'Sprachausgabe nicht unterstützt' },
  fr: { title: 'Chronologie spatiale', subtitle: "Événements clés de l'exploration spatiale de 1900 à aujourd'hui", listen: 'Écouter', stop: 'Arrêter', close: 'Fermer', prev: 'Précédent', next: 'Suivant', of: 'sur', voiceUnsupported: 'Narration vocale non supportée' },
  ja: { title: '宇宙タイムライン', subtitle: '1900年から今日までの宇宙探査の重要イベント', listen: '聞く', stop: '停止', close: '閉じる', prev: '前へ', next: '次へ', of: '/', voiceUnsupported: 'このブラウザは音声ナレーションに対応していません' },
  zh: { title: '太空时间线', subtitle: '1900年至今太空探索的关键事件', listen: '收听', stop: '停止', close: '关闭', prev: '上一个', next: '下一个', of: '/', voiceUnsupported: '此浏览器不支持语音旁白' },
  pt: { title: 'Linha do Tempo Espacial', subtitle: 'Eventos-chave da exploração espacial de 1900 até hoje', listen: 'Ouvir', stop: 'Parar', close: 'Fechar', prev: 'Anterior', next: 'Próximo', of: 'de', voiceUnsupported: 'Narração por voz não suportada' },
  hi: { title: 'अंतरिक्ष समयरेखा', subtitle: '1900 से आज तक अंतरिक्ष अन्वेषण की प्रमुख घटनाएं', listen: 'सुनें', stop: 'रोकें', close: 'बंद करें', prev: 'पिछला', next: 'अगला', of: 'में से', voiceUnsupported: 'इस ब्राउज़र में आवाज़ नेविगेशन समर्थित नहीं है' },
};

export default function Timeline({ lang }: Props) {
  const s = STR[lang];
  const [active, setActive] = useState<TimelineEvent | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [voiceSupported] = useState(() => typeof window !== 'undefined' && 'speechSynthesis' in window);
  const activeIdx = TIMELINE_EVENTS.findIndex((e) => e.id === active?.id);

  const stopSpeech = () => {
    if (voiceSupported) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  };

  const speak = (text: string) => {
    if (!voiceSupported) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  const goTo = (delta: number) => {
    stopSpeech();
    const next = (activeIdx + delta + TIMELINE_EVENTS.length) % TIMELINE_EVENTS.length;
    setActive(TIMELINE_EVENTS[next]);
  };

  useEffect(() => {
    return () => { if (voiceSupported) window.speechSynthesis.cancel(); };
  }, [voiceSupported]);

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center gap-2 mb-1">
        <Clock size={20} className="text-primary-300" />
        <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
      </div>
      <p className="text-sm text-space-400 mb-5">{s.subtitle}</p>

      {/* Vertical timeline */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500/40 via-accent-500/30 to-secondary-500/40" />

        <div className="space-y-4">
          {TIMELINE_EVENTS.map((event) => (
            <button
              key={event.id}
              onClick={() => { stopSpeech(); setActive(event); }}
              className="group relative flex items-start gap-4 w-full text-left pl-0 sm:pl-2"
            >
              {/* Dot on timeline */}
              <div className="relative z-10 shrink-0 mt-1">
                <div className="h-8 w-8 sm:h-12 sm:w-12 rounded-full bg-space-800 border-2 border-primary-500/40 flex items-center justify-center text-[10px] sm:text-xs font-bold text-primary-300 group-hover:border-primary-400 group-hover:bg-primary-600/20 transition-all">
                  {event.year}
                </div>
              </div>

              {/* Content card */}
              <div className="flex-1 rounded-xl border border-white/10 bg-space-800/40 group-hover:border-primary-400/40 group-hover:bg-space-800/70 transition-all overflow-hidden">
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-28 h-24 sm:h-full shrink-0 overflow-hidden">
                    <img src={event.image} alt={event.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-3 flex-1">
                    <div className="text-sm font-semibold text-white group-hover:text-primary-300 transition-colors">{event.title}</div>
                    <div className="text-xs text-space-400 mt-1 line-clamp-2">{event.description[lang] ?? event.description.en}</div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Detail modal */}
      {active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => { stopSpeech(); setActive(null); }}>
          <div className="glass-panel max-w-2xl w-full max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-48 sm:h-64 overflow-hidden rounded-t-2xl">
              <img src={active.image} alt={active.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-space-950 via-space-950/30 to-transparent" />
              <button onClick={() => { stopSpeech(); setActive(null); }} className="btn-ghost absolute top-3 right-3 !p-2 bg-black/40" title={s.close}>
                <X size={16} />
              </button>
              <div className="absolute bottom-3 left-4">
                <div className="pill bg-primary-600/80 text-white text-xs mb-2">{active.year}</div>
                <h3 className="font-display text-2xl font-bold text-white">{active.title}</h3>
              </div>
            </div>

            <div className="p-5">
              <p className="text-sm text-space-200 leading-relaxed mb-4">{active.description[lang] ?? active.description.en}</p>

              {/* Voice narration button */}
              {voiceSupported ? (
                <button
                  onClick={() => speaking ? stopSpeech() : speak(active.narration)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    speaking
                      ? 'bg-error-600/20 border border-error-400/40 text-error-300'
                      : 'bg-primary-600/20 border border-primary-400/40 text-primary-300 hover:bg-primary-600/30'
                  }`}
                >
                  {speaking ? <><Square size={16} /> {s.stop}</> : <><Volume2 size={16} /> {s.listen}</>}
                </button>
              ) : (
                <p className="text-xs text-space-500">{s.voiceUnsupported}</p>
              )}

              {/* Carousel nav */}
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">
                <button onClick={() => goTo(-1)} className="btn-ghost text-sm flex items-center gap-1.5">
                  <ChevronLeft size={14} /> {s.prev}
                </button>
                <span className="text-xs text-space-500">{activeIdx + 1} {s.of} {TIMELINE_EVENTS.length}</span>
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
