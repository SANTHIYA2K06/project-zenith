// Solar System — animated visualization of planets revolving around the Sun with descriptions.
import { useState, useEffect, useRef } from 'react';
import type { LangCode } from '../data/planets';
import { Sun, Orbit, Ruler, Thermometer } from 'lucide-react';

type Props = { lang: LangCode };

type Planet = {
  key: string;
  name: string;
  color: string;
  size: number;
  orbitRadius: number;
  period: number;
  desc: Record<LangCode, string>;
  diameter: string;
  distance: string;
  temp: string;
  moons: number;
};

const PLANETS: Planet[] = [
  { key: 'mercury', name: 'Mercury', color: '#b8a888', size: 8, orbitRadius: 50, period: 4, diameter: '4,879 km', distance: '57.9M km', temp: '-173 to 427°C', moons: 0,
    desc: {
      en: 'The smallest planet and closest to the Sun. Mercury has extreme temperature swings — scorching in daylight, freezing at night — and no atmosphere to retain heat.',
      de: 'Der kleinste Planet und der Sonne am nächsten. Mercury hat extreme Temperaturschwankungen — glühend am Tag, frostig in der Nacht — und keine Atmosphäre.',
      fr: "La plus petite planète, la plus proche du Soleil. Mercure a des températures extrêmes — brûlante le jour, gelée la nuit — sans atmosphère.",
      ja: '最小の惑星で太陽に最も近い。水星は昼夜の寒暖差が激しく、熱を保つ大気がありません。',
      zh: '最小的行星，离太阳最近。水星昼夜温差极大——白天酷热，夜晚冰冻——没有大气层保留热量。',
      pt: 'O menor planeta e o mais próximo do Sol. Mercúrio tem temperaturas extremas — escaldante de dia, congelante à noite — sem atmosfera.',
      hi: 'सबसे छोटा ग्रह और सूर्य के सबसे नज़दीक। बुध में तापमान का चरम उतार-चढ़ाव है — दिन में तप्त, रात में जमा देने वाला — और वायुमंडल नहीं है।',
    },
  },
  { key: 'venus', name: 'Venus', color: '#f5d98a', size: 12, orbitRadius: 80, period: 7, diameter: '12,104 km', distance: '108.2M km', temp: '462°C avg', moons: 0,
    desc: {
      en: "The hottest planet, with a thick CO₂ atmosphere creating a runaway greenhouse effect. Venus rotates backwards and a day there is longer than its year.",
      de: 'Der heißeste Planet mit dichter CO₂-Atmosphäre, die einen Treibhauseffekt verursacht. Venus dreht sich rückwärts; ihr Tag ist länger als ihr Jahr.',
      fr: "La planète la plus chaude, avec une épaisse atmosphère de CO₂. Vénus tourne à l'envers ; son jour est plus long que son année.",
      ja: '最も熱い惑星で、厚いCO₂大気が暴走温室効果を引き起こします。金星は逆方向に自転し、一日が一年より長いです。',
      zh: '最热的行星，浓厚的二氧化碳大气造成失控的温室效应。金星逆向自转，一天比一年还长。',
      pt: 'O planeta mais quente, com espessa atmosfera de CO₂. Vênus gira ao contrário; seu dia é mais longo que seu ano.',
      hi: 'सबसे गर्म ग्रह, जिसमें मोटा CO₂ वायुमंडल अनियंत्रित ग्रीनहाउस प्रभाव बनाता है। शुक्र उल्टा घूमता है; इसका दिन वर्ष से लंबा है।',
    },
  },
  { key: 'earth', name: 'Earth', color: '#4a90d9', size: 13, orbitRadius: 115, period: 10, diameter: '12,742 km', distance: '149.6M km', temp: '15°C avg', moons: 1,
    desc: {
      en: "The only known planet with life. Earth's surface is 71% water, its atmosphere is 78% nitrogen and 21% oxygen, and it has a protective magnetic field.",
      de: 'Der einzige bekannte Planet mit Leben. Die Erdoberfläche besteht zu 71% aus Wasser, die Atmosphäre zu 78% aus Stickstoff und 21% Sauerstoff.',
      fr: "La seule planète connue avec vie. 71% d'eau en surface, atmosphère de 78% d'azote et 21% d'oxygène, champ magnétique.",
      ja: '生命が知られている唯一の惑星。地表の71%は水、大気は78%窒素と21%酸素で、保護磁場があります。',
      zh: '已知唯一有生命的行星。地球表面71%是水，大气含78%氮气和21%氧气，拥有保护性磁场。',
      pt: 'O único planeta conhecido com vida. 71% de água na superfície, atmosfera de 78% nitrogênio e 21% oxigênio, campo magnético protetor.',
      hi: 'जीवन के साथ ज्ञात एकमात्र ग्रह। पृथ्वी की सतह 71% पानी है, वायुमंडल 78% नाइट्रोजन और 21% ऑक्सीजन, सुरक्षात्मक चुंबकीय क्षेत्र है।',
    },
  },
  { key: 'mars', name: 'Mars', color: '#e07856', size: 10, orbitRadius: 150, period: 14, diameter: '6,779 km', distance: '227.9M km', temp: '-63°C avg', moons: 2,
    desc: {
      en: "The Red Planet, colored by iron oxide dust. Mars hosts Olympus Mons, the tallest volcano in the solar system, and Valles Marineris, a canyon 10x the Grand Canyon.",
      de: 'Der Rote Planet, gefärbt durch Eisenoxidstaub. Mars beherbergt Olympus Mons, den höchsten Vulkan des Sonnensystems, und Valles Marineris.',
      fr: "La planète rouge, colorée par l'oxyde de fer. Mars abrite Olympus Mons, le plus haut volcan du système solaire, et Valles Marineris.",
      ja: '酸化鉄の塵で赤く見える赤色惑星。火星には太陽系で最も高い火山オリンポス山とマリネリス渓谷があります。',
      zh: '红色星球，因氧化铁尘埃呈红色。火星上有太阳系最高的火山奥林匹斯山和水手谷峡谷。',
      pt: 'O Planeta Vermelho, colorido por óxido de ferro. Marte tem Olympus Mons, o maior vulcão do sistema solar, e Valles Marineris.',
      hi: 'लाल ग्रह, आयरन ऑक्साइड धूल से रंगा। मंगल पर सौरमंडल का सबसे ऊंचा ज्वालामुखी ओलंपस मोंस और वैलेस मैरिनेरिस है।',
    },
  },
  { key: 'jupiter', name: 'Jupiter', color: '#e8b88a', size: 24, orbitRadius: 200, period: 20, diameter: '139,820 km', distance: '778.5M km', temp: '-145°C', moons: 95,
    desc: {
      en: "The largest planet — a gas giant with a Great Red Spot storm that has raged for centuries. Jupiter has 95 known moons, including the four Galilean moons.",
      de: 'Der größte Planet — ein Gasriese mit dem Großen Roten Fleck, einem seit Jahrhunderten wütenden Sturm. Jupiter hat 95 bekannte Monde.',
      fr: "La plus grande planète — géante gazeuse avec la Grande Tache Rouge, une tempête séculaire. Jupiter a 95 lunes connues.",
      ja: '最大の惑星—数世紀にわたり荒れ狂う大赤斑を持つガス巨人。木星にはガリレオ衛星を含む95個の知られた衛星があります。',
      zh: '最大的行星——气态巨行星，大红斑风暴已肆虐数百年。木星有95颗已知卫星，包括四颗伽利略卫星。',
      pt: 'O maior planeta — gigante gasoso com a Grande Mancha Vermelha. Júpiter tem 95 luas conhecidas, incluindo as quatro luas galileanas.',
      hi: 'सबसे बड़ा ग्रह — एक गैस दानव, शताब्दियों से चला आ रहा बड़ा लाल धब्बा तूफान। बृहस्पति के 95 ज्ञात चंद्रमा हैं।',
    },
  },
  { key: 'saturn', name: 'Saturn', color: '#e3c98f', size: 20, orbitRadius: 255, period: 28, diameter: '116,460 km', distance: '1.43B km', temp: '-178°C', moons: 146,
    desc: {
      en: "Famous for its spectacular ring system made of ice and rock. Saturn is so light it would float in water. Its largest moon Titan has lakes of liquid methane.",
      de: 'Berühmt für sein spektakuläres Ringsystem aus Eis und Gestein. Saturn ist so leicht, dass er im Wasser schwimmen würde. Sein Mond Titan hat Methanseen.',
      fr: "Célèbre pour son spectaculaire système d'anneaux. Saturne flotterait sur l'eau. Sa lune Titan a des lacs de méthane liquide.",
      ja: '氷と岩でできた壮大な環で有名。土星は水に浮くほど軽いです。最大の衛星タイタンには液体メタンの湖があります。',
      zh: '以壮观的冰岩环系闻名。土星密度低到可以浮在水上。其最大卫星泰坦有液态甲烷湖泊。',
      pt: 'Famoso por seus anéis espetaculares de gelo e rocha. Saturno flutuaria na água. Sua lua Titã tem lagos de metano líquido.',
      hi: 'बर्फ़ और चट्टान से बने भव्य छल्लों के लिए प्रसिद्ध। शनि पानी में तैर सकता है। इसका सबसे बड़ा चंद्रमा टाइटन पर तरल मीथेन की झीलें हैं।',
    },
  },
  { key: 'uranus', name: 'Uranus', color: '#7de2d1', size: 16, orbitRadius: 300, period: 36, diameter: '50,724 km', distance: '2.87B km', temp: '-224°C', moons: 28,
    desc: {
      en: "An ice giant tilted 98° on its side — it rolls around the Sun like a barrel. Methane in the atmosphere gives Uranus its blue-green color.",
      de: 'Ein Eisriese, 98° auf die Seite gekippt — er rollt wie ein Fass um die Sonne. Methan in der Atmosphäre gibt Uranus seine blaugrüne Farbe.',
      fr: "Une géante de glace inclinée à 98° — elle roule autour du Soleil comme un tonneau. Le méthane lui donne sa couleur bleu-vert.",
      ja: '98°傾いた氷巨人—樽のように転がりながら太陽を周回します。大気中のメタンが天王星に青緑色を与えています。',
      zh: '冰巨星，自转轴倾斜98度——像桶一样绕太阳滚动。大气中的甲烷使天王星呈蓝绿色。',
      pt: 'Uma gigante de gelo inclinada 98° — rola ao redor do Sol como um barril. O metano dá a Urano sua cor azul-esverdeada.',
      hi: '98° झुका हुआ बर्फ दानव—पीपे की तरह सूर्य के चारों ओर लुढ़कता है। वायुमंडल में मीथेन अरुण को नीला-हरा रंग देता है।',
    },
  },
  { key: 'neptune', name: 'Neptune', color: '#3b82f6', size: 15, orbitRadius: 345, period: 44, diameter: '49,244 km', distance: '4.50B km', temp: '-214°C', moons: 16,
    desc: {
      en: "The most distant planet — a deep blue ice giant with the strongest winds in the solar system (up to 2,100 km/h). Neptune was the first planet found by mathematical prediction.",
      de: 'Der am weitesten entfernte Planet — ein tiefblauer Eisriese mit den stärksten Winden (bis 2.100 km/h). Neptune wurde mathematisch vorhergesagt.',
      fr: "La planète la plus éloignée — géante de glace bleu profond avec les vents les plus forts (2 100 km/h). Neptune fut prédite mathématiquement.",
      ja: '最も遠い惑星—太陽系で最も強い風（最大2,100km/h）を持つ深い青の氷巨人。海王星は数学的予測で発見された初の惑星です。',
      zh: '最远的行星——深蓝色冰巨星，拥有太阳系最强风（达2100公里/小时）。海王星是第一颗通过数学预测发现的行星。',
      pt: 'O planeta mais distante — gigante de gelo azul-escuro com os ventos mais fortes (2.100 km/h). Netuno foi previsto matematicamente.',
      hi: 'सबसे दूर का ग्रह—सौरमंडल के सबसे मज़बूत हवाओं (2,100 किमी/घंटा तक) के साथ गहरा नीला बर्फ दानव। वरुण गणितीय भविष्यवाणी से खोजा गया।',
    },
  },
];

const STR: Record<LangCode, Record<string, string>> = {
  en: { title: 'Solar System', subtitle: 'Watch the planets revolve around the Sun — click any planet for details', sunDesc: 'The Sun is a G-type main-sequence star (G2V) containing 99.86% of the solar system\'s mass. Its core fuses 600 million tons of hydrogen per second.', diameter: 'Diameter', distance: 'Distance from Sun', temp: 'Temperature', moons: 'Known moons', clickPlanet: 'Click a planet to see its details', pause: 'Pause', play: 'Play', speed: 'Speed' },
  de: { title: 'Sonnensystem', subtitle: 'Beobachte die Planeten, die um die Sonne kreisen — klicke für Details', sunDesc: 'Die Sonne ist ein G-Hauptreihenstern (G2V) mit 99,86% der Masse des Sonnensystems. Ihr Kern verschmilzt 600 Mio. Tonnen Wasserstoff pro Sekunde.', diameter: 'Durchmesser', distance: 'Entfernung von Sonne', temp: 'Temperatur', moons: 'Bekannte Monde', clickPlanet: 'Klicke einen Planeten für Details', pause: 'Pause', play: 'Abspielen', speed: 'Geschwindigkeit' },
  fr: { title: 'Système solaire', subtitle: 'Regardez les planètes orbiter — cliquez pour les détails', sunDesc: "Le Soleil est une étoile naine jaune (G2V) avec 99,86% de la masse du système solaire. Son cœur fusionne 600 millions de tonnes d'hydrogène/s.", diameter: 'Diamètre', distance: 'Distance du Soleil', temp: 'Température', moons: 'Lunes connues', clickPlanet: 'Cliquez sur une planète', pause: 'Pause', play: 'Lire', speed: 'Vitesse' },
  ja: { title: '太陽系', subtitle: '太陽の周りを公転する惑星を見よう — 詳細は惑星をクリック', sunDesc: '太陽はG型主系列星（G2V）で、太陽系の質量の99.86%を占めます。核では毎秒6億トンの水素が核融合しています。', diameter: '直径', distance: '太陽からの距離', temp: '温度', moons: '既知の衛星', clickPlanet: '詳細を見るには惑星をクリック', pause: '一時停止', play: '再生', speed: '速度' },
  zh: { title: '太阳系', subtitle: '观看行星绕太阳运行 — 点击行星查看详情', sunDesc: '太阳是G型主序星（G2V），包含太阳系99.86%的质量。核心每秒聚变6亿吨氢。', diameter: '直径', distance: '距太阳距离', temp: '温度', moons: '已知卫星', clickPlanet: '点击行星查看详情', pause: '暂停', play: '播放', speed: '速度' },
  pt: { title: 'Sistema Solar', subtitle: 'Veja os planetas orbitarem o Sol — clique para detalhes', sunDesc: 'O Sol é uma estrela anã amarela (G2V) com 99,86% da massa do sistema solar. Seu núcleo funde 600 mi de toneladas de hidrogênio/s.', diameter: 'Diâmetro', distance: 'Distância do Sol', temp: 'Temperatura', moons: 'Luas conhecidas', clickPlanet: 'Clique num planeta para detalhes', pause: 'Pausar', play: 'Reproduzir', speed: 'Velocidade' },
  hi: { title: 'सौरमंडल', subtitle: 'सूर्य के चारों ओर घूमते ग्रहों को देखें — विवरण के लिए ग्रह पर क्लिक करें', sunDesc: 'सूर्य एक G-प्रकार का मुख्य-अनुक्रम तारा (G2V) है जिसमें सौरमंडल के 99.86% द्रव्यमान हैं। इसके क्रोड में प्रति सेकंड 60 करोड़ टन हाइड्रोजन संलयित होता है।', diameter: 'व्यास', distance: 'सूर्य से दूरी', temp: 'तापमान', moons: 'ज्ञात चंद्रमा', clickPlanet: 'विवरण के लिए ग्रह पर क्लिक करें', pause: 'रोकें', play: 'चलाएं', speed: 'गति' },
};

export default function SolarSystem({ lang }: Props) {
  const s = STR[lang];
  const [selected, setSelected] = useState<string | null>(null);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [angles, setAngles] = useState<number[]>(PLANETS.map((_, i) => (i * 360) / PLANETS.length));
  const rafRef = useRef<number | undefined>(undefined);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    if (!playing) return;
    const animate = (time: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = time;
      const dt = (time - lastTimeRef.current) / 1000;
      lastTimeRef.current = time;
      setAngles((prev) => prev.map((a, i) => (a + (360 / PLANETS[i].period) * speed * dt) % 360));
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); lastTimeRef.current = 0; };
  }, [playing, speed]);

  const selectedPlanet = PLANETS.find((p) => p.key === selected);

  return (
    <div className="glass-panel p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
            <Sun size={20} className="text-accent-400" />
            {s.title}
          </h3>
          <p className="text-xs text-space-400 mt-1">{s.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setPlaying(!playing)} className="btn-ghost text-sm">
            {playing ? s.pause : s.play}
          </button>
          <div className="flex items-center gap-1.5 text-xs text-space-400">
            {s.speed}:
            <input type="range" min={0.25} max={4} step={0.25} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="w-20 accent-primary-500" />
            <span className="text-space-300 w-8">{speed}x</span>
          </div>
        </div>
      </div>

      <div className="relative w-full overflow-x-auto pb-2">
        <div className="relative mx-auto" style={{ width: 760, height: 400 }}>
          {PLANETS.map((p, i) => (
            <div key={`orbit-${p.key}`} className="absolute rounded-full border border-white/5" style={{ width: p.orbitRadius * 2, height: p.orbitRadius * 2, left: 380 - p.orbitRadius, top: 200 - p.orbitRadius }}>
              <button
                onClick={() => setSelected(p.key)}
                className={`absolute rounded-full transition-transform hover:scale-125 ${selected === p.key ? 'ring-2 ring-white ring-offset-2 ring-offset-transparent scale-125' : ''}`}
                style={{ width: p.size, height: p.size, backgroundColor: p.color, left: `calc(50% - ${p.size / 2}px)`, top: `calc(50% - ${p.size / 2}px)`, transform: `rotate(${angles[i]}deg) translateX(${p.orbitRadius}px)`, boxShadow: `0 0 ${p.size}px ${p.color}40` }}
                title={p.name}
              />
            </div>
          ))}
          <div className="absolute rounded-full" style={{ width: 40, height: 40, left: 'calc(50% - 20px)', top: 'calc(50% - 20px)', background: 'radial-gradient(circle, #ffd700, #ff8c00)', boxShadow: '0 0 40px #ff8c0080, 0 0 80px #ff8c0040' }}>
            <div className="absolute inset-0 rounded-full animate-pulse" style={{ background: 'radial-gradient(circle, transparent 40%, rgba(255,215,0,0.3))' }} />
          </div>
        </div>
      </div>

      <div className="mt-4">
        {selectedPlanet ? (
          <div className="animate-fade-in bg-space-800/50 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-8 w-8 rounded-full" style={{ backgroundColor: selectedPlanet.color, boxShadow: `0 0 12px ${selectedPlanet.color}60` }} />
              <h4 className="font-display text-lg font-bold text-white">{selectedPlanet.name}</h4>
            </div>
            <p className="text-sm text-space-200 leading-relaxed mb-3">{selectedPlanet.desc[lang] || selectedPlanet.desc.en}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="bg-space-900/50 rounded-lg p-2"><div className="text-[10px] text-space-500 flex items-center gap-1"><Ruler size={10} /> {s.diameter}</div><div className="text-sm font-semibold text-white">{selectedPlanet.diameter}</div></div>
              <div className="bg-space-900/50 rounded-lg p-2"><div className="text-[10px] text-space-500 flex items-center gap-1"><Orbit size={10} /> {s.distance}</div><div className="text-sm font-semibold text-white">{selectedPlanet.distance}</div></div>
              <div className="bg-space-900/50 rounded-lg p-2"><div className="text-[10px] text-space-500 flex items-center gap-1"><Thermometer size={10} /> {s.temp}</div><div className="text-sm font-semibold text-white">{selectedPlanet.temp}</div></div>
              <div className="bg-space-900/50 rounded-lg p-2"><div className="text-[10px] text-space-500">{s.moons}</div><div className="text-sm font-semibold text-white">{selectedPlanet.moons}</div></div>
            </div>
          </div>
        ) : (
          <div className="bg-space-800/30 rounded-xl p-4 text-center"><p className="text-sm text-space-400">{s.clickPlanet}</p></div>
        )}
      </div>
    </div>
  );
}
