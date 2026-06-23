// Zenith — explore the sky above your location in 2D or 3D, then scroll
// for weather, a satellite heatmap, the quote of the day, an AI space chatbot,
// and a set of interactive feature cards you can open one at a time.
import { useEffect, useMemo, useState, useRef, lazy, Suspense } from 'react';
import {
  Telescope, Map as Map2Icon, Globe2, Crosshair, Layers, ChevronDown,
  CloudSun, Activity, MessageCircle, Sparkles as SparklesIcon,
  Lightbulb, Gamepad2, Calculator, Satellite as SatelliteIcon, Moon,
  Sun, Star, X, Clock, Users,
} from 'lucide-react';
import WorldMap2D from './components/WorldMap2D';
import SkyPanel from './components/SkyPanel';
import TimeTravel from './components/TimeTravel';
import LanguageSelector from './components/LanguageSelector';
import LocationSearch from './components/LocationSearch';
import WeatherPanel from './components/WeatherPanel';
import SpaceHeatmap from './components/SpaceHeatmap';
import QuoteOfDay from './components/QuoteOfDay';
import ChatBot from './components/ChatBot';
import Recommendations from './components/Recommendations';
import Games from './components/Games';
import AgeCalculator from './components/AgeCalculator';
import SatelliteMuseum from './components/SatelliteMuseum';
import MoonPhase from './components/MoonPhase';
import SolarSystem from './components/SolarSystem';
import StarMuseum from './components/StarMuseum';
import Timeline from './components/Timeline';
import AstronautHall from './components/AstronautHall';
import { useSkyData, type Observer } from './lib/useSkyData';
import type { LangCode } from './data/planets';
import type { LatLng } from './lib/satellite';

const Globe3D = lazy(() => import('./components/Globe3D'));

type ViewMode = '2d' | '3d';
type FeatureKey =
  | 'recommendations'
  | 'games'
  | 'age'
  | 'museum'
  | 'moon'
  | 'solar'
  | 'stars'
  | 'timeline'
  | 'astronauts';

type FeatureDef = {
  key: FeatureKey;
  icon: typeof Lightbulb;
  color: string;
};

const FEATURES: FeatureDef[] = [
  { key: 'recommendations', icon: Lightbulb, color: 'text-accent-400' },
  { key: 'games', icon: Gamepad2, color: 'text-secondary-400' },
  { key: 'age', icon: Calculator, color: 'text-primary-300' },
  { key: 'museum', icon: SatelliteIcon, color: 'text-secondary-300' },
  { key: 'moon', icon: Moon, color: 'text-space-200' },
  { key: 'solar', icon: Sun, color: 'text-accent-400' },
  { key: 'stars', icon: Star, color: 'text-primary-300' },
  { key: 'timeline', icon: Clock, color: 'text-primary-300' },
  { key: 'astronauts', icon: Users, color: 'text-accent-400' },
];

const SECTION_LABELS: Record<LangCode, {
  weather: string; heatmap: string; quote: string; chat: string;
  scroll: string; explore: string; featuresTitle: string; featuresSubtitle: string;
  close: string;
  recommendations: string; games: string; age: string; museum: string; moon: string; solar: string; stars: string; timeline: string; astronauts: string;
}> = {
  en: { weather: 'Weather', heatmap: 'Satellite Heatmap', quote: 'Quote of the Day', chat: 'Ask Zenith AI', scroll: 'Scroll to explore more', explore: 'Explore more', featuresTitle: 'Explore', featuresSubtitle: 'Tap a card to open — tap again or close to go back', close: 'Close', recommendations: 'Recommendations', games: 'Games', age: 'Age Calculator', museum: 'Satellite Museum', moon: 'Moon Phase', solar: 'Solar System', stars: 'Star Museum', timeline: 'Timeline', astronauts: 'Astronaut Hall' },
  de: { weather: 'Wetter', heatmap: 'Satelliten-Heatmap', quote: 'Zitat des Tages', chat: 'Zenith AI fragen', scroll: 'Nach unten scrollen', explore: 'Mehr entdecken', featuresTitle: 'Entdecken', featuresSubtitle: 'Tippe auf eine Karte zum Öffnen — tippe erneut oder schließe', close: 'Schließen', recommendations: 'Empfehlungen', games: 'Spiele', age: 'Altersrechner', museum: 'Satellitenmuseum', moon: 'Mondphase', solar: 'Sonnensystem', stars: 'Sternenmuseum', timeline: 'Zeitleiste', astronauts: 'Astronauten-Halle' },
  fr: { weather: 'Météo', heatmap: 'Carte satellites', quote: 'Citation du jour', chat: 'Demander à Zenith AI', scroll: 'Faites défiler', explore: 'Explorer plus', featuresTitle: 'Explorer', featuresSubtitle: 'Touchez une carte pour l\'ouvrir', close: 'Fermer', recommendations: 'Recommandations', games: 'Jeux', age: 'Calculateur d\'âge', museum: 'Musée des satellites', moon: 'Phase de la Lune', solar: 'Système solaire', stars: 'Musée des étoiles', timeline: 'Chronologie', astronauts: 'Panthéon des Astronautes' },
  ja: { weather: '天気', heatmap: '衛星ヒートマップ', quote: '今日の一言', chat: 'Zenith AIに質問', scroll: 'スクロール', explore: 'さらに探検', featuresTitle: '探検', featuresSubtitle: 'カードをタップして開く', close: '閉じる', recommendations: 'おすすめ', games: 'ゲーム', age: '年齢計算機', museum: '衛星博物館', moon: '月相', solar: '太陽系', stars: '恒星博物館', timeline: 'タイムライン', astronauts: '宇宙飛行士ホール' },
  zh: { weather: '天气', heatmap: '卫星热力图', quote: '每日名言', chat: '向 Zenith AI 提问', scroll: '向下滚动探索', explore: '探索更多', featuresTitle: '探索', featuresSubtitle: '点击卡片打开，再次点击关闭', close: '关闭', recommendations: '推荐', games: '游戏', age: '年龄计算器', museum: '卫星博物馆', moon: '月相', solar: '太阳系', stars: '恒星博物馆', timeline: '时间线', astronauts: '宇航员名人堂' },
  pt: { weather: 'Clima', heatmap: 'Heatmap de satélites', quote: 'Citação do dia', chat: 'Pergunte à Zenith AI', scroll: 'Role para explorar', explore: 'Explorar mais', featuresTitle: 'Explorar', featuresSubtitle: 'Toque num cartão para abrir', close: 'Fechar', recommendations: 'Recomendações', games: 'Jogos', age: 'Calculadora de idade', museum: 'Museu de satélites', moon: 'Fase da Lua', solar: 'Sistema Solar', stars: 'Museu das Estrelas', timeline: 'Linha do Tempo', astronauts: 'Salão dos Astronautas' },
  hi: { weather: 'मौसम', heatmap: 'उपग्रह हीटमैप', quote: 'आज का सुविचार', chat: 'Zenith AI से पूछें', scroll: 'स्क्रॉल करें', explore: 'और खोजें', featuresTitle: 'खोजें', featuresSubtitle: 'खोलने के लिए कार्ड टैप करें', close: 'बंद करें', recommendations: 'सिफारिशें', games: 'खेल', age: 'आयु कैलकुलेटर', museum: 'उपग्रह संग्रहालय', moon: 'चंद्र कला', solar: 'सौरमंडल', stars: 'तारा संग्रहालय', timeline: 'समयरेखा', astronauts: 'अंतरिक्ष यात्री हॉल' },
};

function App() {
  const [observer, setObserver] = useState<Observer>({ lat: 40.7128, lng: -74.006 });
  const [locationLabel, setLocationLabel] = useState('New York, USA');
  const [view, setView] = useState<ViewMode>('3d');
  const [lang, setLang] = useState<LangCode>('en');
  const [date, setDate] = useState(() => new Date());
  const [isLive, setIsLive] = useState(true);
  const [activeFeature, setActiveFeature] = useState<FeatureKey | null>(null);

  const liveRef = useRef(isLive);
  liveRef.current = isLive;
  useEffect(() => {
    const id = setInterval(() => {
      if (liveRef.current) setDate(new Date());
    }, 60000);
    return () => clearInterval(id);
  }, []);

  const sky = useSkyData(observer, date, lang);

  const satellites = useMemo(
    () =>
      sky.objects
        .filter((o) => o.kind === 'satellite')
        .map((o) => (o.kind === 'satellite' ? o : null))
        .filter((x): x is NonNullable<typeof x> => x !== null)
        .map((s) => ({
          groundLat: s.groundLat,
          groundLng: s.groundLng,
          color: s.color,
          name: s.name,
          orbitType: s.orbitType,
        })),
    [sky]
  );

  const handleSelect = (loc: LatLng, label?: string) => {
    setObserver({ lat: loc.lat, lng: loc.lng });
    if (label) setLocationLabel(label);
    else {
      const latStr = `${Math.abs(loc.lat).toFixed(2)}° ${loc.lat >= 0 ? 'N' : 'S'}`;
      const lngStr = `${Math.abs(loc.lng).toFixed(2)}° ${loc.lng >= 0 ? 'E' : 'W'}`;
      setLocationLabel(`${latStr}, ${lngStr}`);
    }
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      handleSelect({ lat: pos.coords.latitude, lng: pos.coords.longitude }, 'My Location');
    });
  };

  const latStr = `${Math.abs(observer.lat).toFixed(3)}° ${observer.lat >= 0 ? 'N' : 'S'}`;
  const lngStr = `${Math.abs(observer.lng).toFixed(3)}° ${observer.lng >= 0 ? 'E' : 'W'}`;
  const labels = SECTION_LABELS[lang];

  return (
    <div className="min-h-screen bg-space-950 text-space-100">
      {/* ===== Section 1: Sky tool (viewport height) ===== */}
      <section className="h-screen flex flex-col overflow-hidden">
        <header className="glass border-b border-white/10 px-4 py-3 z-30">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <div className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center shadow-lg shadow-primary-600/30">
                <Telescope size={20} className="text-white" />
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-accent-400 animate-glow" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold tracking-tight text-white">Zenith</span>
                <span className="text-[10px] text-space-400 tracking-wide">Explore what's above you</span>
              </div>
            </div>

            <div className="flex-1 min-w-[200px] max-w-md">
              <LocationSearch onSelect={(loc, label) => handleSelect(loc, label)} />
            </div>

            <button
              onClick={handleUseMyLocation}
              className="btn-ghost flex items-center gap-1.5 text-sm"
              title="Use my location"
            >
              <Crosshair size={16} className="text-secondary-400" />
              <span className="hidden md:inline">My location</span>
            </button>

            <div className="flex items-center rounded-xl bg-white/5 border border-white/10 p-1">
              <button
                onClick={() => setView('2d')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  view === '2d' ? 'bg-primary-600 text-white shadow-md shadow-primary-600/30' : 'text-space-300 hover:text-white'
                }`}
              >
                <Map2Icon size={15} /> <span className="hidden sm:inline">2D</span>
              </button>
              <button
                onClick={() => setView('3d')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  view === '3d' ? 'bg-primary-600 text-white shadow-md shadow-primary-600/30' : 'text-space-300 hover:text-white'
                }`}
              >
                <Globe2 size={15} /> <span className="hidden sm:inline">3D</span>
              </button>
            </div>
          </div>
        </header>

        <div className="flex flex-1 min-h-0 flex-col lg:flex-row">
          <main className="relative flex-1 min-h-[300px] overflow-hidden">
            {view === '2d' ? (
              <WorldMap2D observer={observer} onSelect={(l) => handleSelect(l)} satellites={satellites} />
            ) : (
              <Suspense fallback={<div className="flex h-full items-center justify-center text-space-400 text-sm">Loading 3D globe…</div>}>
                <Globe3D observer={observer} onSelect={(l) => handleSelect(l)} satellites={satellites} />
              </Suspense>
            )}

            <div className="absolute left-4 top-4 glass-panel px-3 py-2 z-10 animate-fade-in">
              <div className="flex items-center gap-2 text-xs">
                <Layers size={14} className="text-secondary-400" />
                <span className="text-space-300">{view === '2d' ? 'World Map' : '3D Globe'}</span>
              </div>
              <div className="mt-1 text-sm font-semibold text-white">{locationLabel}</div>
              <div className="mt-0.5 text-[11px] text-space-400 font-mono">
                {latStr} · {lngStr}
              </div>
            </div>

            {sky.sun && (
              <div className="absolute right-4 top-4 glass-panel px-3 py-2 z-10 animate-fade-in hidden sm:block">
                <div className="flex items-center gap-2 text-xs text-space-300">
                  <span className="h-2 w-2 rounded-full bg-accent-400 animate-glow" />
                  Sun: <span className="text-white font-mono">{sky.sun.altitude.toFixed(1)}°</span>
                  {sky.sun.altitude > 0 ? ' · Day' : ' · Night'}
                </div>
              </div>
            )}
          </main>

          <aside className="w-full lg:w-[380px] glass border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col max-h-[45vh] lg:max-h-none">
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
              <h2 className="font-display font-semibold text-white">Live Sky</h2>
              <LanguageSelector value={lang} onChange={setLang} />
            </div>
            <div className="flex-1 min-h-0">
              <SkyPanel data={sky} lang={lang} />
            </div>
          </aside>
        </div>

        <footer className="shrink-0">
          <TimeTravel
            date={date}
            onChange={(d) => { setDate(d); setIsLive(false); }}
            isLive={isLive}
            onToggleLive={() => {
              const next = !isLive;
              setIsLive(next);
              if (next) setDate(new Date());
            }}
            lang={lang}
          />
        </footer>
      </section>

      {/* Scroll cue */}
      <div className="relative -mt-8 flex flex-col items-center text-space-400 pb-6 z-20 pointer-events-none">
        <span className="text-xs mb-1">{labels.scroll}</span>
        <ChevronDown size={20} className="animate-bounce text-primary-400" />
      </div>

      {/* ===== Section 2: Weather + Heatmap (two-column) ===== */}
      <section className="px-4 md:px-8 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="animate-slide-up">
            <div className="flex items-center gap-2 mb-3">
              <CloudSun size={20} className="text-primary-300" />
              <h2 className="font-display text-2xl font-bold text-white">{labels.weather}</h2>
            </div>
            <WeatherPanel observer={observer} locationLabel={locationLabel} lang={lang} />
          </div>
          <div className="animate-slide-up">
            <div className="flex items-center gap-2 mb-3">
              <Activity size={20} className="text-accent-400" />
              <h2 className="font-display text-2xl font-bold text-white">{labels.heatmap}</h2>
            </div>
            <SpaceHeatmap lang={lang} />
          </div>
        </div>
      </section>

      {/* ===== Section 3: Quote of the Day ===== */}
      <section className="px-4 md:px-8 pb-10">
        <div className="flex items-center gap-2 mb-3">
          <SparklesIcon size={20} className="text-accent-400" />
          <h2 className="font-display text-2xl font-bold text-white">{labels.quote}</h2>
        </div>
        <QuoteOfDay lang={lang} />
      </section>

      {/* ===== Section 4: AI Chatbot ===== */}
      <section className="px-4 md:px-8 pb-12">
        <div className="flex items-center gap-2 mb-3">
          <MessageCircle size={20} className="text-secondary-400" />
          <h2 className="font-display text-2xl font-bold text-white">{labels.chat}</h2>
        </div>
        <div className="max-w-3xl mx-auto">
          <ChatBot lang={lang} />
        </div>
      </section>

      {/* ===== Section 5: Feature cards — pick one to open ===== */}
      <section className="px-4 md:px-8 pb-16">
        <div className="flex items-center gap-2 mb-1">
          <Telescope size={20} className="text-primary-300" />
          <h2 className="font-display text-2xl font-bold text-white">{labels.featuresTitle}</h2>
        </div>
        <p className="text-sm text-space-400 mb-5">{labels.featuresSubtitle}</p>

        {/* Feature button grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            const isActive = activeFeature === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setActiveFeature(isActive ? null : f.key)}
                className={`group flex flex-col items-center justify-center gap-3 rounded-xl border p-5 transition-all hover:scale-[1.03] ${
                  isActive
                    ? 'border-primary-400 bg-primary-600/15 shadow-lg shadow-primary-600/20'
                    : 'border-white/10 bg-space-800/40 hover:border-primary-400/40 hover:bg-space-800/70'
                }`}
              >
                <div className={`h-12 w-12 rounded-xl bg-space-900/60 flex items-center justify-center transition-transform group-hover:scale-110 ${f.color}`}>
                  <Icon size={24} />
                </div>
                <span className={`text-sm font-medium ${isActive ? 'text-primary-300' : 'text-space-200'}`}>
                  {labels[f.key]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active feature panel */}
        {activeFeature && (
          <div className="animate-fade-in relative">
            <button
              onClick={() => setActiveFeature(null)}
              className="absolute -top-2 right-0 z-10 btn-ghost !p-2 text-space-400 hover:text-white"
              title={labels.close}
            >
              <X size={18} />
            </button>
            {activeFeature === 'recommendations' && <Recommendations sky={sky} locationLabel={locationLabel} lang={lang} />}
            {activeFeature === 'games' && <Games lang={lang} />}
            {activeFeature === 'age' && <AgeCalculator lang={lang} />}
            {activeFeature === 'museum' && <SatelliteMuseum lang={lang} />}
            {activeFeature === 'moon' && <MoonPhase observer={observer} date={date} locationLabel={locationLabel} lang={lang} />}
            {activeFeature === 'solar' && <SolarSystem lang={lang} />}
            {activeFeature === 'stars' && <StarMuseum lang={lang} />}
            {activeFeature === 'timeline' && <Timeline lang={lang} />}
            {activeFeature === 'astronauts' && <AstronautHall lang={lang} />}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-6 text-center text-xs text-space-500">
        <span className="font-display text-sm text-space-300">Zenith</span> · {labels.explore} · {date.getUTCFullYear()}
      </footer>
    </div>
  );
}

export default App;
