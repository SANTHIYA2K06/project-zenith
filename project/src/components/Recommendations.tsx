// Recommendations — suggests what to observe based on current sky data, location, and time.
import { useMemo } from 'react';
import type { LangCode } from '../data/planets';
import type { SkyData } from '../lib/useSkyData';
import { Sparkles, Telescope, Star, Satellite, Eye, AlertCircle } from 'lucide-react';

type Props = {
  sky: SkyData;
  locationLabel: string;
  lang: LangCode;
};

type Rec = {
  kind: 'planet' | 'star' | 'satellite' | 'general';
  title: string;
  detail: string;
  priority: 'high' | 'medium' | 'low';
};

const STR: Record<LangCode, Record<string, string>> = {
  en: { title: 'Tonight’s Recommendations', subtitle: 'Personalized suggestions for your location', visible: 'Visible now', magnitude: 'Mag', altitude: 'Alt', azimuth: 'Az', high: 'Must-see', medium: 'Worth a look', low: 'Faint', noObjects: 'No bright objects are currently above your horizon. Try again after sunset or adjust your time.', satellite: 'Satellite', clearSky: 'Clear sky tip', clearSkyDesc: 'The Sun is below the horizon — ideal conditions for stargazing. Give your eyes 15–20 minutes to adapt to the dark.', dayTip: 'Daytime viewing', dayTipDesc: 'It is currently daytime. Venus or Jupiter may still be visible to the naked eye if they are high enough above the horizon.' },
  de: { title: 'Empfehlungen für heute Nacht', subtitle: 'Personalisierte Vorschläge für deinen Standort', visible: 'Sichtbar', magnitude: 'Mag', altitude: 'Höhe', azimuth: 'Az', high: 'Must-see', medium: 'Einen Blick wert', low: 'Schwach', noObjects: 'Derzeit sind keine hellen Objekte über deinem Horizont. Versuche es nach Sonnenuntergang erneut.', satellite: 'Satellit', clearSky: 'Dunkelheits-Tipp', clearSkyDesc: 'Die Sonne ist unter dem Horizont — ideale Bedingungen zum Sternebeobachten. Lass deinen Augen 15–20 Minuten Zeit, sich an die Dunkelheit zu gewöhnen.', dayTip: 'Tagesbeobachtung', dayTipDesc: 'Es ist aktuell Tag. Venus oder Jupiter könnten dennoch sichtbar sein, wenn sie hoch genug über dem Horizont stehen.' },
  fr: { title: 'Recommandations de ce soir', subtitle: 'Suggestions personnalisées pour votre position', visible: 'Visible', magnitude: 'Mag', altitude: 'Alt', azimuth: 'Az', high: 'À voir absolument', medium: 'Vaut le coup d’œil', low: 'Faible', noObjects: 'Aucun objet brillant au-dessus de votre horizon. Réessayez après le coucher du soleil.', satellite: 'Satellite', clearSky: 'Conseil d’obscurité', clearSkyDesc: 'Le Soleil est sous l’horizon — conditions idéales. Laissez 15–20 min à vos yeux pour s’adapter à l’obscurité.', dayTip: 'Observation de jour', dayTipDesc: 'C’est actuellement le jour. Vénus ou Jupiter peuvent être visibles si leur altitude est suffisante.' },
  ja: { title: '今夜のおすすめ', subtitle: 'あなたの場所に合わせた提案', visible: '可視', magnitude: '等', altitude: '高度', azimuth: '方位', high: '必見', medium: '一見の価値', low: '微か', noObjects: '現在、地平線より上に明るい天体はありません。日没後にもう一度お試しください。', satellite: '人工衛星', clearSky: '暗順応のヒント', clearSkyDesc: '太陽は地平線下 — 観測に最適な条件です。目が暗順応するまで15〜20分お待ちください。', dayTip: '昼間の観測', dayTipDesc: '現在は昼間です。高度が十分にあれば金星や木星が見えることがあります。' },
  zh: { title: '今夜推荐', subtitle: '根据你的位置个性化推荐', visible: '可见', magnitude: '星等', altitude: '高度', azimuth: '方位', high: '必看', medium: '值得一观', low: '暗淡', noObjects: '当前地平线以上没有明亮天体。日落后再试一次。', satellite: '卫星', clearSky: '暗夜提示', clearSkyDesc: '太阳已在地平线下 — 是观星的最佳条件。让眼睛适应黑暗15-20分钟。', dayTip: '白天观测', dayTipDesc: '目前是白天。如果高度足够，金星或木星仍可能肉眼可见。' },
  pt: { title: 'Recomendações de hoje', subtitle: 'Sugestões personalizadas para sua localização', visible: 'Visível', magnitude: 'Mag', altitude: 'Alt', azimuth: 'Az', high: 'Imperdível', medium: 'Vale a pena', low: 'Fraco', noObjects: 'Nenhum objeto brilhante acima do horizonte. Tente novamente após o pôr do sol.', satellite: 'Satélite', clearSky: 'Dica de escuridão', clearSkyDesc: 'O Sol está abaixo do horizonte — condições ideais. Dê 15–20 min para seus olhos se adaptarem.', dayTip: 'Observação diurna', dayTipDesc: 'É dia. Vénus ou Júpiter podem ser visíveis se estiverem altos no céu.' },
  hi: { title: 'आज की सिफारिशें', subtitle: 'आपके स्थान के लिए व्यक्तिगत सुझाव', visible: 'दृश्य', magnitude: 'परिमाण', altitude: 'ऊँचाई', azimuth: 'दिशा', high: 'ज़रूर देखें', medium: 'देखने योग्य', low: 'मद्धम', noObjects: 'अभी क्षितिज से ऊपर कोई चमकीला वस्तु नहीं है। सूर्यास्त के बाद पुनः प्रयास करें।', satellite: 'उपग्रह', clearSky: 'अंधियारे की सलाह', clearSkyDesc: 'सूर्य क्षितिज से नीचे है — तारों को देखने के लिए आदर्श। अपनी आँखों को 15-20 मिनट अंधेरे में अनुकूल होने दें।', dayTip: 'दिन का अवलोकन', dayTipDesc: 'अभी दिन है। शुक्र या बृहस्पति ऊँचाई पर हों तो दिख सकते हैं।' },
};

const PRIORITY_COLOR: Record<Rec['priority'], string> = {
  high: 'from-accent-500/20 to-accent-500/5 border-accent-400/30 text-accent-300',
  medium: 'from-primary-500/15 to-primary-500/5 border-primary-400/25 text-primary-200',
  low: 'from-space-700/40 to-space-700/10 border-white/10 text-space-300',
};

const PRIORITY_DOT: Record<Rec['priority'], string> = {
  high: 'bg-accent-400',
  medium: 'bg-primary-400',
  low: 'bg-space-400',
};

export default function Recommendations({ sky, locationLabel, lang }: Props) {
  const s = STR[lang];

  const recommendations = useMemo<Rec[]>(() => {
    const recs: Rec[] = [];
    const visible = sky.objects.filter((o) => o.visible && o.kind !== 'star' || (o.kind === 'star' && o.visible && o.magnitude < 1.5));

    for (const obj of visible) {
      let priority: Rec['priority'] = 'low';
      let title = '';
      let detail = '';
      let kind: Rec['kind'] = 'general';

      if (obj.kind === 'planet') {
        kind = 'planet';
        title = obj.name;
        const mag = (obj as any).magnitude as number;
        const alt = obj.altitude;
        if (alt > 45 && (obj.key === 'jupiter' || obj.key === 'venus' || obj.key === 'saturn' || obj.key === 'mars')) priority = 'high';
        else if (alt > 20) priority = 'medium';
        if (obj.key === 'venus') detail = `${s.magnitude} ${mag.toFixed(1)} · ${s.altitude} ${alt.toFixed(0)}° · ${s.azimuth} ${obj.azimuth.toFixed(0)}°`;
        else detail = `${s.altitude} ${alt.toFixed(0)}° · ${s.azimuth} ${obj.azimuth.toFixed(0)}°`;
      } else if (obj.kind === 'star') {
        kind = 'star';
        title = obj.name;
        if (obj.magnitude < 0.5 && obj.altitude > 30) priority = 'high';
        else if (obj.magnitude < 1.5 && obj.altitude > 20) priority = 'medium';
        detail = `${s.magnitude} ${obj.magnitude.toFixed(2)} · ${s.altitude} ${obj.altitude.toFixed(0)}° · ${obj.constellation}`;
      } else if (obj.kind === 'satellite') {
        kind = 'satellite';
        title = obj.name;
        const alt = obj.altitude;
        if (alt > 30) priority = 'medium';
        detail = `${s.altitude} ${alt.toFixed(0)}° · ${obj.orbitType} · ${obj.altKm.toFixed(0)} km`;
      }
      if (title) recs.push({ kind, title, detail, priority });
    }
    // Sort: high first, then medium, then low
    const order = { high: 0, medium: 1, low: 2 };
    recs.sort((a, b) => order[a.priority] - order[b.priority]);
    return recs.slice(0, 8);
  }, [sky, s]);

  const isNight = sky.sun ? sky.sun.altitude < -0.5 : true;

  return (
    <div className="glass-panel p-6 h-full">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
            <Sparkles size={18} className="text-accent-400" />
            {s.title}
          </h3>
          <p className="text-xs text-space-400 mt-1">{s.subtitle} · {locationLabel}</p>
        </div>
        <span className="pill bg-white/5 text-space-300">{recommendations.length} {s.visible}</span>
      </div>

      {/* Sky condition tip */}
      <div className={`mb-4 rounded-xl p-3 border ${isNight ? 'bg-primary-500/10 border-primary-400/25' : 'bg-accent-500/10 border-accent-400/25'}`}>
        <div className="flex items-start gap-2">
          {isNight ? <Eye size={16} className="text-primary-300 mt-0.5" /> : <AlertCircle size={16} className="text-accent-300 mt-0.5" />}
          <div>
            <div className="text-sm font-medium text-white">{isNight ? s.clearSky : s.dayTip}</div>
            <div className="text-xs text-space-400 mt-0.5">{isNight ? s.clearSkyDesc : s.dayTipDesc}</div>
          </div>
        </div>
      </div>

      {recommendations.length === 0 ? (
        <div className="text-space-400 text-sm py-8 text-center">{s.noObjects}</div>
      ) : (
        <ul className="space-y-2">
          {recommendations.map((rec, i) => (
            <li
              key={i}
              className={`rounded-xl bg-gradient-to-r ${PRIORITY_COLOR[rec.priority]} border p-3 flex items-center gap-3 hover:translate-x-1 transition-transform`}
            >
              <span className={`h-2 w-2 rounded-full shrink-0 ${PRIORITY_DOT[rec.priority]}`} />
              <div className="shrink-0">
                {rec.kind === 'planet' && <Telescope size={16} />}
                {rec.kind === 'star' && <Star size={16} />}
                {rec.kind === 'satellite' && <Satellite size={16} />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white truncate">{rec.title}</div>
                <div className="text-xs text-space-400 truncate">{rec.detail}</div>
              </div>
              <span className="pill bg-white/5 text-[10px] uppercase tracking-wide">
                {rec.priority === 'high' ? s.high : rec.priority === 'medium' ? s.medium : s.low}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
