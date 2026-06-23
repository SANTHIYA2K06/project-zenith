// Planetary metadata + multilingual descriptions.
// RA/Dec are computed at runtime by astronomy.ts; this holds display data.

export type PlanetKey = 'mercury' | 'venus' | 'mars' | 'jupiter' | 'saturn' | 'sun' | 'moon';

export type PlanetInfo = {
  key: PlanetKey;
  color: string;
  symbol: string;
  defaultName: string;
  baseDescriptions: Record<string, string>;
};

export const LANGUAGES = [
  { code: 'en', label: 'English', flag: 'EN' },
  { code: 'de', label: 'Deutsch', flag: 'DE' },
  { code: 'fr', label: 'Français', flag: 'FR' },
  { code: 'ja', label: '日本語', flag: 'JA' },
  { code: 'zh', label: '中文', flag: 'ZH' },
  { code: 'pt', label: 'Português', flag: 'PT' },
  { code: 'hi', label: 'हिन्दी', flag: 'HI' },
] as const;

export type LangCode = (typeof LANGUAGES)[number]['code'];

export const PLANETS: PlanetInfo[] = [
  {
    key: 'sun',
    color: '#ffb71f',
    symbol: '☉',
    defaultName: 'Sun',
    baseDescriptions: {
      en: 'The star at the center of our Solar System. It provides the energy that sustains life on Earth.',
      de: 'Der Stern im Zentrum unseres Sonnensystems. Er liefert die Energie, die Leben auf der Erde ermöglicht.',
      fr: "L'étoile au centre de notre Système solaire. Elle fournit l'énergie qui maintient la vie sur Terre.",
      ja: '太陽系の中心にある恒星。地球上の生命を維持するエネルギーを供給します。',
      zh: '位于太阳系中心的恒星，为地球上的生命提供能量。',
      pt: 'A estrela no centro do nosso Sistema Solar. Fornece a energia que sustenta a vida na Terra.',
      hi: 'हमारे सौर मंडल के केंद्र में स्थित तारा। यह पृथ्वी पर जीवन को बनाए रखने वाली ऊर्जा प्रदान करता है।',
    },
  },
  {
    key: 'moon',
    color: '#e2e8f0',
    symbol: '☾',
    defaultName: 'Moon',
    baseDescriptions: {
      en: "Earth's only natural satellite. It drives the tides and lights up the night sky.",
      de: 'Der einzige natürliche Satellit der Erde. Er steuert die Gezeiten und erleuchtet den Nachthimmel.',
      fr: "Le seul satellite naturel de la Terre. Il influence les marées et illumine le ciel nocturne.",
      ja: '地球唯一の自然衛星。潮の満ち引きを引き起こし、夜空を照らします。',
      zh: '地球唯一的天然卫星，驱动潮汐并照亮夜空。',
      pt: 'O único satélite natural da Terra. Controla as marés e ilumina o céu noturno.',
      hi: 'पृथ्वी का एकमात्र प्राकृतिक उपग्रह। यह ज्वार-भाटा को नियंत्रित करता है और रात के आकाश को रोशन करता है।',
    },
  },
  {
    key: 'mercury',
    color: '#b8a888',
    symbol: '☿',
    defaultName: 'Mercury',
    baseDescriptions: {
      en: 'The smallest and innermost planet. Its surface is scarred with craters like our Moon.',
      de: 'Der kleinste und sonnennächste Planet. Seine Oberfläche ist wie die unseres Mondes von Kratern gezeichnet.',
      fr: "La plus petite et la plus proche planète du Soleil. Sa surface est criblée de cratères comme notre Lune.",
      ja: '最小で最も太陽に近い惑星。その表面は月のようにクレーターで覆われています。',
      zh: '最小且最靠近太阳的行星。其表面像月球一样布满陨石坑。',
      pt: 'O menor e mais interior planeta. Sua superfície é marcada por crateras como a nossa Lua.',
      hi: 'सबसे छोटा और सूर्य के सबसे निकट का ग्रह। इसकी सतह हमारे चंद्रमा की तरह क्रेटरों से भरी है।',
    },
  },
  {
    key: 'venus',
    color: '#f5d98a',
    symbol: '♀',
    defaultName: 'Venus',
    baseDescriptions: {
      en: 'The brightest planet in our sky. A thick toxic atmosphere makes it the hottest world we know.',
      de: 'Der hellste Planet an unserem Himmel. Eine dicke giftige Atmosphäre macht ihn zur heißesten Welt, die wir kennen.',
      fr: "La planète la plus brillante de notre ciel. Son atmosphère épaisse et toxique en fait le monde le plus chaud connu.",
      ja: '空で最も明るい惑星。分厚い有毒な大気により、知られている中で最も暑い世界です。',
      zh: '我们天空中最亮的行星。厚厚的有毒大气使其成为已知最热的世界。',
      pt: 'O planeta mais brilhante do nosso céu. Uma atmosfera espessa e tóxica faz dele o mundo mais quente conhecido.',
      hi: 'हमारे आकाश में सबसे चमकीला ग्रह। मोटी जहरीली वायुमंडल इसे ज्ञात सबसे गर्म दुनिया बनाती है।',
    },
  },
  {
    key: 'mars',
    color: '#e07856',
    symbol: '♂',
    defaultName: 'Mars',
    baseDescriptions: {
      en: 'The Red Planet. A cold desert world that humans dream of one day calling a second home.',
      de: 'Der rote Planet. Eine kalte Wüstenwelt, von der Menschen träumen, sie eines Tages zweite Heimat zu nennen.',
      fr: "La planète rouge. Un monde désertique et froid que les humains rêvent un jour de nommer seconde maison.",
      ja: '赤色惑星。人類がいつか第二の故郷と呼ぶことを夢見る、寒冷な砂漠の世界です。',
      zh: '红色行星。一个寒冷的沙漠世界，人类梦想有朝一日将其称为第二家园。',
      pt: 'O Planeta Vermelho. Um mundo desértico e frio que os humanos sonham em chamar de segundo lar.',
      hi: 'लाल ग्रह। एक ठंडा रेगिस्तानी संसार जिसे मनुष्य एक दिन अपना दूसरा घर बनाने का सपना देखते हैं।',
    },
  },
  {
    key: 'jupiter',
    color: '#e8b88a',
    symbol: '♃',
    defaultName: 'Jupiter',
    baseDescriptions: {
      en: 'The largest planet — a gas giant with a swirling Great Red Spot storm bigger than Earth.',
      de: 'Der größte Planet — ein Gasriese mit einem wirbelnden Großen Roten Fleck, einem Sturm größer als die Erde.',
      fr: "La plus grande planète — une géante gazeuse avec la Grande Tache Rouge, une tempête plus vaste que la Terre.",
      ja: '最大の惑星 — 地球より大きな大赤斑という嵐を伴うガス巨人です。',
      zh: '最大的行星——一颗气态巨行星，其大红斑风暴比地球还大。',
      pt: 'O maior planeta — um gigante gasoso com a Grande Mancha Vermelha, uma tempestade maior que a Terra.',
      hi: 'सबसे बड़ा ग्रह — एक गैस दिग्गज जिसका बड़ा लाल धब्बा पृथ्वी से बड़ा तूफान है।',
    },
  },
  {
    key: 'saturn',
    color: '#e3c98f',
    symbol: '♄',
    defaultName: 'Saturn',
    baseDescriptions: {
      en: 'Famous for its stunning rings of ice and rock. Second-largest planet in our Solar System.',
      de: 'Berühmt für seine atemberaubenden Ringe aus Eis und Gestein. Der zweitgrößte Planet in unserem Sonnensystem.',
      fr: "Célèbre pour ses anneaux d'eau et de roche. Deuxième plus grande planète de notre Système solaire.",
      ja: '氷と岩からなる美しい環で有名です。太陽系で2番目に大きい惑星です。',
      zh: '以由冰和岩石构成的壮丽光环闻名，是太阳系第二大行星。',
      pt: 'Famoso por seus anéis deslumbrantes de gelo e rocha. Segundo maior planeta do Sistema Solar.',
      hi: 'बर्फ और चट्टान के शानदार छल्लों के लिए प्रसिद्ध। हमारे सौर मंडल का दूसरा सबसे बड़ा ग्रह।',
    },
  },
];

export const planetInfo = (key: PlanetKey): PlanetInfo => {
  return PLANETS.find((p) => p.key === key) ?? PLANETS[0];
};
