// Satellite data + multilingual descriptions.
// We render a set of well-known satellites whose ground-track subpoints are
// computed from simplified two-line element (TLE) style orbital propagation
// using an SGP4-lite approach (the standard public TLE propagation algorithm).

import type { LangCode } from './planets';

export type SatelliteDef = {
  noradId: number;
  name: string;
  /** inclination (deg), RAAN (deg), eccentricity, argPerigee (deg), meanAnomaly (deg), meanMotion (rev/day) */
  inclination: number;
  raan: number;
  eccentricity: number;
  argPerigee: number;
  meanAnomaly: number;
  meanMotion: number;
  color: string;
  orbitType: 'LEO' | 'MEO' | 'GEO' | 'HEO';
  description: Record<LangCode, string>;
};

export const SATELLITES: SatelliteDef[] = [
  {
    noradId: 25544,
    name: 'ISS (Zarya)',
    inclination: 51.6416,
    raan: 247.4627,
    eccentricity: 0.0006703,
    argPerigee: 130.5360,
    meanAnomaly: 325.0288,
    meanMotion: 15.72125391,
    color: '#ffffff',
    orbitType: 'LEO',
    description: {
      en: 'The International Space Station. Orbiting at ~420 km, it has been continuously crewed since 2000.',
      de: 'Die Internationale Raumstation. Sie umkreist die Erde in ~420 km Höhe und ist seit 2000 durchgehend besetzt.',
      fr: "La Station Spatiale Internationale. En orbite à ~420 km, elle est habitée en continu depuis 2000.",
      ja: '国際宇宙ステーション。約420kmの高度を周回し、2000年以来継続的に有人運用されています。',
      zh: '国际空间站。在约420公里高度轨道运行，自2000年以来持续有人驻留。',
      pt: 'A Estação Espacial Internacional. Orbitando a ~420 km, é tripulada continuamente desde 2000.',
      hi: 'अंतर्राष्ट्रीय अंतरिक्ष स्टेशन। यह ~420 किमी की ऊंचाई पर परिक्रमा करता है और 2000 से लगातार मानवीकृत है।',
    },
  },
  {
    noradId: 20580,
    name: 'Hubble Space Telescope',
    inclination: 28.4699,
    raan: 91.5534,
    eccentricity: 0.0002861,
    argPerigee: 270.6178,
    meanAnomaly: 27.4552,
    meanMotion: 15.13749487,
    color: '#7dd3fc',
    orbitType: 'LEO',
    description: {
      en: 'Launched in 1990, Hubble has produced some of the most detailed images of the universe ever seen.',
      de: '1990 gestartet, hat Hubble einige der detailliertesten Bilder des Universums überhaupt aufgenommen.',
      fr: "Lancé en 1990, Hubble a produit certaines des images les plus détaillées de l'univers.",
      ja: '1990年に打ち上げられ、ハッブルはこれまでで最も詳細な宇宙の画像を撮影してきました。',
      zh: '于1990年发射，哈勃拍摄了人类有史以来最详细的宇宙图像。',
      pt: 'Lançado em 1990, o Hubble produziu algumas das imagens mais detalhadas do universo já vistas.',
      hi: '1990 में लॉन्च, हबल ने अब तक की सबसे विस्तृत ब्रह्मांडीय छवियां तैयार की हैं।',
    },
  },
  {
    noradId: 44713,
    name: 'Starlink-1000',
    inclination: 53.0533,
    raan: 220.3341,
    eccentricity: 0.0001432,
    argPerigee: 95.0508,
    meanAnomaly: 265.0642,
    meanMotion: 15.06398675,
    color: '#a5f3fc',
    orbitType: 'LEO',
    description: {
      en: "Part of SpaceX's Starlink mega-constellation providing global broadband internet from LEO.",
      de: 'Teil von SpaceXs Starlink-Megakonstellation, die weltweites Breitband-Internet aus dem LEO bereitstellt.',
      fr: "Fait partie de la méga-constellation Starlink de SpaceX, fournissant Internet haut débit mondial depuis le LEO.",
      ja: 'SpaceXのStarlinkメガコンステレーションの一部で、LEOから世界中にブロードバンドインターネットを提供します。',
      zh: 'SpaceX Starlink巨型星座的一部分，从低地球轨道提供全球宽带互联网。',
      pt: "Parte da mega-constelação Starlink da SpaceX, fornecendo internet banda larga global a partir do LEO.",
      hi: 'SpaceX के Starlink मेगा-कांस्टेलेशन का हिस्सा, जो LEO से वैश्विक ब्रॉडबैंड इंटरनेट प्रदान करता है।',
    },
  },
  {
    noradId: 41866,
    name: 'GOES-R (Weather)',
    inclination: 0.03,
    raan: 75.0,
    eccentricity: 0.0001,
    argPerigee: 270.0,
    meanAnomaly: 180.0,
    meanMotion: 1.0027,
    color: '#86efac',
    orbitType: 'GEO',
    description: {
      en: 'A geostationary weather satellite monitoring severe storms, wildfires, and climate across the Americas.',
      de: 'Ein geostationärer Wettersatellit, der schwere Stürme, Waldbrände und das Klima in Nord- und Südamerika überwacht.',
      fr: "Un satellite météo géostationnaire surveillant les tempêtes, incendies et le climat sur l'ensemble des Amériques.",
      ja: 'アメリカ大陸の嵐や山火災、気候を監視する静止気象衛星です。',
      zh: '一颗地球静止气象卫星，监测美洲的强风暴、野火和气候。',
      pt: 'Um satélite meteorológico geoestacionário que monitora tempestades, incêndios e clima nas Américas.',
      hi: 'एक भू-स्थैतिक मौसम उपग्रह जो अमेरिकास्थ भारी तूफानों, जंगल की आग और जलवायु पर नज़र रखता है।',
    },
  },
  {
    noradId: 28474,
    name: 'Navstar GPS (MEO)',
    inclination: 55.0,
    raan: 140.0,
    eccentricity: 0.01,
    argPerigee: 200.0,
    meanAnomaly: 90.0,
    meanMotion: 2.0056,
    color: '#fbbf24',
    orbitType: 'MEO',
    description: {
      en: 'A GPS navigation satellite in Medium Earth Orbit at ~20,200 km — the backbone of global positioning.',
      de: 'Ein GPS-Navigationssatellit in mittlerer Erdumlaufbahn (~20.200 km) — das Rückgrat der globalen Positionsbestimmung.',
      fr: "Un satellite de navigation GPS en orbite terrestre moyenne (~20 200 km) — pilier du positionnement mondial.",
      ja: '中軌道（約20,200km）にあるGPS衛星。世界の位置情報システムの基盤です。',
      zh: '位于中地球轨道（约20200公里）的GPS导航卫星——全球定位的支柱。',
      pt: 'Um satélite de navegação GPS em órbita terrestre média (~20.200 km) — base do posicionamento global.',
      hi: 'मध्य पृथ्वी कक्षा (~20,200 किमी) में एक GPS नेविगेशन उपग्रह — वैश्विक स्थिति निर्धारण की रीढ़।',
    },
  },
  {
    noradId: 43226,
    name: 'NOAA-20 (Polar)',
    inclination: 98.7,
    raan: 220.0,
    eccentricity: 0.0014,
    argPerigee: 270.0,
    meanAnomaly: 45.0,
    meanMotion: 14.1955,
    color: '#5eead4',
    orbitType: 'LEO',
    description: {
      en: 'A polar-orbiting environmental satellite imaging every point on Earth twice daily for weather forecasting.',
      de: 'Ein polarumlaufender Umweltsatellit, der jeden Punkt der Erde zweimal täglich für die Wettervorhersage abbildet.',
      fr: "Un satellite environnemental en orbite polaire, imagéant chaque point du globe deux fois par jour.",
      ja: '極軌道環境観測衛星。地球上の全地点を1日2回撮像し、天気予報に活用されます。',
      zh: '一颗极轨环境卫星，每天两次对全球每个点进行成像，用于天气预报。',
      pt: 'Um satélite ambiental de órbita polar que imagem cada ponto da Terra duas vezes por dia.',
      hi: 'एक ध्रुवीय-कक्षा पर्यावरण उपग्रह जो पृथ्वी के हर बिंदु की दिन में दो बार छवि लेता है।',
    },
  },
];
