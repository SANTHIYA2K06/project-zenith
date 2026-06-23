// Age Calculator — compute your age on different planets based on their orbital periods.
import { useState } from 'react';
import type { LangCode } from '../data/planets';
import { Calendar, Cake, RotateCw } from 'lucide-react';

type Props = { lang: LangCode };

// Orbital period in Earth days
const PLANET_PERIODS = [
  { key: 'mercury', name: 'Mercury', period: 87.97, color: '#b8a888', symbol: '☿' },
  { key: 'venus', name: 'Venus', period: 224.7, color: '#f5d98a', symbol: '♀' },
  { key: 'earth', name: 'Earth', period: 365.25, color: '#4a90d9', symbol: '⊕' },
  { key: 'mars', name: 'Mars', period: 686.97, color: '#e07856', symbol: '♂' },
  { key: 'jupiter', name: 'Jupiter', period: 4332.59, color: '#e8b88a', symbol: '♃' },
  { key: 'saturn', name: 'Saturn', period: 10759.22, color: '#e3c98f', symbol: '♄' },
  { key: 'uranus', name: 'Uranus', period: 30688.5, color: '#7de2d1', symbol: '♅' },
  { key: 'neptune', name: 'Neptune', period: 60182, color: '#3b82f6', symbol: '♆' },
];

const STR: Record<LangCode, Record<string, string>> = {
  en: { title: 'Space Age Calculator', desc: 'Enter your birthday to see how old you are on every planet.', birthday: 'Your birthday', calc: 'Calculate', years: 'years', days: 'days', nextBirthday: 'Next birthday on', earthAge: 'Earth age', pickDate: 'Select a date', funFact: 'Did you know? The closer a planet is to the Sun, the shorter its year — so your age in years grows on inner planets!' },
  de: { title: 'Weltraum-Altersrechner', desc: 'Gib deinen Geburtstag ein, um dein Alter auf jedem Planeten zu sehen.', birthday: 'Dein Geburtstag', calc: 'Berechnen', years: 'Jahre', days: 'Tage', nextBirthday: 'Nächster Geburtstag am', earthAge: 'Earth-Alter', pickDate: 'Datum wählen', funFact: 'Wusstest du? Je näher ein Planet der Sonne ist, desto kürzer ist sein Jahr — dein Alter in Jahren wächst auf inneren Planeten!' },
  fr: { title: 'Calculateur d\'âge spatial', desc: 'Entrez votre anniversaire pour voir votre âge sur chaque planète.', birthday: 'Votre anniversaire', calc: 'Calculer', years: 'ans', days: 'jours', nextBirthday: 'Prochain anniversaire le', earthAge: 'Âge terrestre', pickDate: 'Choisir une date', funFact: 'Le saviez-vous ? Plus une planète est proche du Soleil, plus son année est courte — votre âge augmente sur les planètes intérieures !' },
  ja: { title: '宇宙年齢計算機', desc: '誕生日を入力して、各惑星での年齢を見てみよう。', birthday: '誕生日', calc: '計算', years: '歳', days: '日', nextBirthday: '次の誕生日', earthAge: '地球年齢', pickDate: '日付を選択', funFact: '知ってた？太陽に近いほど年が短い — 内側の惑星では年齢が上がる！' },
  zh: { title: '太空年龄计算器', desc: '输入你的生日，看看你在每颗行星上的年龄。', birthday: '你的生日', calc: '计算', years: '岁', days: '天', nextBirthday: '下一个生日', earthAge: '地球年龄', pickDate: '选择日期', funFact: '你知道吗？行星离太阳越近，年越短——所以在内侧行星上你的岁数更大！' },
  pt: { title: 'Calculadora de idade espacial', desc: 'Digite seu aniversário para ver sua idade em cada planeta.', birthday: 'Seu aniversário', calc: 'Calcular', years: 'anos', days: 'dias', nextBirthday: 'Próximo aniversário em', earthAge: 'Idade terrestre', pickDate: 'Escolher data', funFact: 'Sabia? Quanto mais perto do Sol, mais curto é o ano — sua idade em anos cresce nos planetas internos!' },
  hi: { title: 'अंतरिक्ष आयु कैलकुलेटर', desc: 'अपना जन्मदिन दर्ज करें और हर ग्रह पर अपनी आयु देखें।', birthday: 'आपका जन्मदिन', calc: 'गणना करें', years: 'वर्ष', days: 'दिन', nextBirthday: 'अगला जन्मदिन', earthAge: 'पृथ्वी आयु', pickDate: 'तारीख चुनें', funFact: 'क्या आप जानते हैं? सूर्य के जितने पास, वर्ष उतना छोटा — आयु आंतरिक ग्रहों पर बढ़ती है!' },
};

const MONTH_NAMES: Record<LangCode, string[]> = {
  en: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  de: ['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'],
  fr: ['jan','fév','mar','avr','mai','juin','juil','août','sep','oct','nov','déc'],
  ja: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
  zh: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
  pt: ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],
  hi: ['जन','फ़र','मार्च','अप्र','मई','जून','जुल','अग','सित','अक्ट','नव','दिस'],
};

export default function AgeCalculator({ lang }: Props) {
  const s = STR[lang];
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const daysAlive = (() => {
    if (!date) return 0;
    const birth = new Date(date + 'T00:00:00');
    const now = new Date();
    return Math.max(0, Math.floor((now.getTime() - birth.getTime()) / 86400000));
  })();

  const earthYears = daysAlive / 365.25;

  const formatDate = (d: Date) => {
    const months = MONTH_NAMES[lang];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  };

  return (
    <div className="glass-panel p-6 h-full">
      <div className="flex items-center gap-2 mb-1">
        <Cake size={20} className="text-accent-400" />
        <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
      </div>
      <p className="text-sm text-space-400 mb-4">{s.desc}</p>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="flex-1">
          <label className="text-xs text-space-400 mb-1.5 block flex items-center gap-1.5">
            <Calendar size={12} /> {s.birthday}
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => { setDate(e.target.value); setSubmitted(false); }}
            max={new Date().toISOString().split('T')[0]}
            className="w-full bg-space-950/60 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-primary-500/50 [color-scheme:dark]"
          />
        </div>
        <button
          onClick={() => setSubmitted(true)}
          disabled={!date}
          className="btn-primary self-end disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {s.calc}
        </button>
      </div>

      {!submitted || !date ? (
        <div className="text-center py-6">
          <RotateCw size={32} className="text-space-600 mx-auto mb-3" />
          <p className="text-sm text-space-500">{s.pickDate}</p>
          <p className="text-xs text-space-600 mt-4 max-w-md mx-auto leading-relaxed">{s.funFact}</p>
        </div>
      ) : (
        <div>
          {/* Earth age highlight */}
          <div className="bg-gradient-to-r from-primary-600/20 to-secondary-600/20 border border-primary-400/30 rounded-xl p-4 mb-4 text-center">
            <div className="text-xs text-space-300 uppercase tracking-wide">{s.earthAge}</div>
            <div className="text-3xl font-bold text-white mt-1">{earthYears.toFixed(2)} <span className="text-lg text-space-300">{s.years}</span></div>
            <div className="text-sm text-space-400 mt-0.5">{daysAlive.toLocaleString()} {s.days}</div>
          </div>

          {/* Planet-by-planet ages */}
          <div className="grid grid-cols-2 gap-2">
            {PLANET_PERIODS.map((p) => {
              const ageOnPlanet = daysAlive / p.period;
              const isEarth = p.key === 'earth';
              const ageDisplay = ageOnPlanet >= 1
                ? ageOnPlanet.toFixed(2)
                : (ageOnPlanet * p.period / 1).toFixed(0);

              // Next birthday on this planet
              const orbitsCompleted = Math.floor(ageOnPlanet);
              const lastBirthday = new Date(date + 'T00:00:00');
              lastBirthday.setDate(lastBirthday.getDate() + Math.round((orbitsCompleted + 1) * p.period));

              return (
                <div
                  key={p.key}
                  className={`rounded-xl border p-3 transition-all hover:scale-[1.02] ${
                    isEarth ? 'bg-primary-600/10 border-primary-400/30' : 'bg-space-800/50 border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg" style={{ color: p.color }}>{p.symbol}</span>
                    <span className="text-sm font-medium text-white">{p.name}</span>
                  </div>
                  <div className="text-xl font-bold text-white">
                    {ageOnPlanet >= 1 ? ageDisplay : ageDisplay} <span className="text-xs text-space-400">{s.years}</span>
                  </div>
                  {!isEarth && orbitsCompleted > 0 && (
                    <div className="text-[10px] text-space-500 mt-1 flex items-center gap-1">
                      <RotateCw size={9} />
                      {s.nextBirthday}: {formatDate(lastBirthday)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
