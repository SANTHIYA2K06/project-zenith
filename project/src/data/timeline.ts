// Space timeline data — 10 key events from 1900 to present.
import type { LangCode } from './planets';

export type TimelineEvent = {
  id: string;
  year: number;
  title: string;
  image: string;
  description: Record<LangCode, string>;
  narration: string; // English voice narration text
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'goddard',
    year: 1926,
    title: 'First Liquid-Fueled Rocket',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqfC1GJ3DSreiVKGSdyXicokK3GcO0RZkzYdQCgT3wwg&s=10',
    description: {
      en: 'Robert H. Goddard launched the world\'s first liquid-fueled rocket in Auburn, Massachusetts. The rocket reached 41 feet in 2.5 seconds, proving that liquid propulsion was viable — the foundation of all modern rocketry.',
      de: 'Robert H. Goddard startete die erste Flüssigkeitsrakete der Welt in Auburn, Massachusetts. Sie erreichte 12 Meter in 2,5 Sekunden und bewies, dass Flüssigkeitsantrieb funktionierte — die Grundlage aller modernen Raketen.',
      fr: "Robert H. Goddard a lancé la première fusée à carburant liquide à Auburn, Massachusetts. Elle a atteint 12 mètres en 2,5 secondes — la base de toute la fusée moderne.",
      ja: 'ロバート・H・ゴダードがマサチューセッツ州オーバーンで世界初の液体燃料ロケットを打ち上げ。2.5秒で12メートルに到達し、液体推進の可能性を実証しました。',
      zh: '罗伯特·戈达德在马萨诸塞州奥本发射了世界上第一枚液体燃料火箭。火箭在2.5秒内达到41英尺，证明了液体推进的可行性——所有现代火箭技术的基础。',
      pt: 'Robert H. Goddard lançou o primeiro foguete a combustível líquido do mundo em Auburn, Massachusetts. Alcançou 12 metros em 2,5 segundos — a base de toda a foguetaria moderna.',
      hi: 'रॉबर्ट एच. गॉडर्ड ने मैसाचुसेट्स के ऑबर्न में दुनिया का पहला तरल ईंधन रॉकेट लॉन्च किया। यह 2.5 सेकंड में 41 फीट तक पहुंचा — सभी आधुनिक रॉकेट्री की नींव।',
    },
    narration: 'In 1926, Robert H. Goddard launched the world\'s first liquid-fueled rocket in Auburn, Massachusetts. The rocket climbed just 41 feet in two and a half seconds, but it proved that liquid propulsion worked. This small flight laid the foundation for every rocket that followed.',
  },
  {
    id: 'sputnik',
    year: 1957,
    title: 'Sputnik 1 — The Space Age Begins',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGQG_DsF9B3Jic0PKsFhp6vWhA69xczv9twBSK5_3RZQ&s=10',
    description: {
      en: 'The Soviet Union launched Sputnik 1, the first artificial satellite, on October 4, 1957. The 58 cm sphere broadcast radio pulses that could be heard around the world, shocking the United States and igniting the Space Race.',
      de: 'Die Sowjetunion startete Sputnik 1, den ersten künstlichen Satelliten, am 4. Oktober 1957. Die 58 cm Kugel sendete Radiosignale, die weltweit empfangen wurden — der Beginn des Weltraumrennens.',
      fr: "L'URSS a lancé Sputnik 1, le premier satellite artificiel, le 4 octobre 1957. La sphère de 58 cm émettait des signaux radio audibles dans le monde entier — le début de la course à l'espace.",
      ja: '1957年10月4日、ソ連が世界初の人工衛星スプートニク1号を打ち上げ。58cmの球体が全世界で受信できる電波信号を送信し、宇宙開発競争の幕開けとなりました。',
      zh: '1957年10月4日，苏联发射了第一颗人造卫星Sputnik 1。这个58厘米的球体向全世界广播无线电信号，震惊了美国，点燃了太空竞赛。',
      pt: 'A URSS lançou o Sputnik 1, o primeiro satélite artificial, em 4 de outubro de 1957. A esfera de 58 cm emitia sinais audíveis mundialmente — o início da corrida espacial.',
      hi: '4 अक्टूबर 1957 को सोवियत संघ ने पहला कृत्रिम उपग्रह स्पुतनिक 1 लॉन्च किया। 58 सेमी का गोला दुनिया भर में सुने जा सकने वाले रेडियो संकेत प्रसारित करता था — अंतरिक्ष दौड़ की शुरुआत।',
    },
    narration: 'On October 4th, 1957, the Soviet Union launched Sputnik 1, the first artificial satellite. A metal sphere just 58 centimeters across broadcast simple radio pulses that anyone on Earth could hear. It shocked the United States and ignited the Space Race.',
  },
  {
    id: 'gagarin',
    year: 1961,
    title: 'First Human in Space',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ4AQDFNdsJ6-oLSFiD3p1bYRuCTxbAa1phLfkoALrEg&s=10',
    description: {
      en: 'Yuri Gagarin became the first human to orbit the Earth on April 12, 1961, aboard Vostok 1. His 108-minute flight made him an international hero and proved humans could survive space travel.',
      de: 'Juri Gagarin wurde am 12. April 1961 der erste Mensch im All an Bord von Wostok 1. Sein 108-minütiger Flug machte ihn zum internationalen Helden und bewies, dass Menschen im All überleben können.',
      fr: "Youri Gagarine est devenu le premier humain dans l'espace le 12 avril 1961 à bord de Vostok 1. Son vol de 108 minutes a prouvé que l'humanité pouvait voyager dans l'espace.",
      ja: '1961年4月12日、ユーリ・ガガーリンがボストーク1号で人類初の地球周回飛行を達成。108分の飛行で宇宙旅行の可能性を実証しました。',
      zh: '1961年4月12日，尤里·加加林乘坐东方1号成为第一个进入太空的人。他108分钟的飞行使他成为国际英雄，证明了人类可以在太空旅行中生存。',
      pt: 'Iuri Gagarin tornou-se o primeiro humano no espaço em 12 de abril de 1961 a bordo da Vostok 1. Seu voo de 108 minutos provou que humanos podem viajar no espaço.',
      hi: '12 अप्रैल 1961 को यूरी गगारिन वोस्तोक 1 पर अंतरिक्ष में जाने वाले पहले इंसान बने। उनकी 108-मिनट की उड़ान ने साबित किया कि इंसान अंतरिक्ष यात्रा में जीवित रह सकते हैं।',
    },
    narration: 'On April 12th, 1961, Yuri Gagarin became the first human being in space, aboard Vostok 1. His single orbit lasted just 108 minutes, but it proved that humans could survive the journey and made Gagarin an international hero.',
  },
  {
    id: 'apollo11',
    year: 1969,
    title: 'First Moon Landing',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG32xhMnvsl7WC0iGdtVIYosGgoG6uvfdjQyavRAT4Zg&s=10',
    description: {
      en: 'On July 20, 1969, Neil Armstrong and Buzz Aldrin became the first humans to walk on the Moon during Apollo 11. Armstrong\'s words "That\'s one small step for man, one giant leap for mankind" were heard by 600 million people worldwide.',
      de: 'Am 20. Juli 1969 betraten Neil Armstrong und Buzz Aldrin als erste Menschen den Mond. Armstrongs Worte "Ein kleiner Schritt für einen Menschen, ein riesiger Sprung für die Menschheit" hörten 600 Millionen Menschen.',
      fr: "Le 20 juillet 1969, Neil Armstrong et Buzz Aldrin furent les premiers hommes à marcher sur la Lune. 600 millions de personnes ont entendu les mots d'Armstrong.",
      ja: '1969年7月20日、ニール・アームストロングとバズ・オルドリンがアポロ11号で人類初の月面歩行を達成。6億人がその瞬間を目撃しました。',
      zh: '1969年7月20日，尼尔·阿姆斯特朗和巴兹·奥尔德林在阿波罗11号任务中成为第一批踏上月球的人。全球6亿人听到了阿姆斯特朗的名言。',
      pt: 'Em 20 de julho de 1969, Neil Armstrong e Buzz Aldrin foram os primeiros a pisar na Lua. 600 milhões de pessoas ouviram as palavras de Armstrong ao vivo.',
      hi: '20 जुलाई 1969 को नील आर्मस्ट्रांग और बज़ एल्ड्रिन ने अपोलो 11 में चंद्रमा पर कदम रखा। 60 करोड़ लोगों ने आर्मस्ट्रांग के शब्द सुने।',
    },
    narration: 'On July 20th, 1969, Neil Armstrong and Buzz Aldrin became the first humans to walk on the Moon during the Apollo 11 mission. Armstrong\'s words — "That\'s one small step for man, one giant leap for mankind" — were heard by 600 million people around the world.',
  },
  {
    id: 'voyager',
    year: 1977,
    title: 'Voyager Probes Launched',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHo9jHkXrQKaHYBPXt3Sh8_JhPSaI2TOHs4WGJBmkY6A&s=10',
    description: {
      en: 'NASA launched Voyager 1 and 2 in 1977 to explore the outer planets. Both carry a Golden Record with sounds and images of Earth. Voyager 1 became the first human-made object to enter interstellar space in 2012.',
      de: 'Die NASA startete 1977 Voyager 1 und 2 zur Erforschung der äußeren Planeten. Beide tragen eine Goldene Schallplatte mit Klängen und Bildern der Erde. Voyager 1 trat 2012 als erstes Objekt in den interstellaren Raum ein.',
      fr: "La NASA a lancé Voyager 1 et 2 en 1977 pour explorer les planètes extérieures. Chacune porte un Disque d'Or. Voyager 1 est entré dans l'espace interstellaire en 2012.",
      ja: '1977年、NASAが外惑星探査のためボイジャー1号・2号を打ち上げ。両機は地球の音と画像を記録したゴールデンレコードを搭載。ボイジャー1号は2012年に星間空間に突入しました。',
      zh: '1977年NASA发射了旅行者1号和2号探索外行星。两艘探测器都携带了记录地球声音和图像的金唱片。旅行者1号于2012年成为首个进入星际空间的人造物体。',
      pt: 'A NASA lançou Voyager 1 e 2 em 1977 para explorar os planetas externos. Cada sonda carrega um Disco de Ouro. Voyager 1 entrou no espaço interestelar em 2012.',
      hi: '1977 में NASA ने बाहरी ग्रहों का अन्वेषण करने के लिए वॉयेजर 1 और 2 लॉन्च किए। दोनों में पृथ्वी की ध्वनि और छवियों वाली गोल्डन रिकॉर्ड है। वॉयेजर 1 2012 में अंतरिक्ष में प्रवेश करने वाला पहला मानवनिर्मित वस्तु बना।',
    },
    narration: 'In 1977, NASA launched Voyager 1 and Voyager 2 to explore the outer planets. Each probe carries a Golden Record with sounds and images of Earth, in case intelligent life ever finds them. Voyager 1 became the first human-made object to enter interstellar space in 2012, and it is still flying outward.',
  },
  {
    id: 'hubble',
    year: 1990,
    title: 'Hubble Space Telescope',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo7QvsQReG1N-JQFDryt3H7mxDmcgKdj9bQmd5vivnkg&s=10',
    description: {
      en: 'The Hubble Space Telescope was launched aboard Space Shuttle Discovery in 1990. Despite an initial mirror flaw, a 1993 repair mission fixed its vision. Hubble has since produced over 1.5 million observations, including the famous Deep Field images.',
      de: 'Das Hubble-Weltraumteleskop wurde 1990 an Bord der Discovery gestartet. Trotz eines anfänglichen Spiegelfehlers wurde 1993 eine Reparaturmission durchgeführt. Hubble hat seitdem über 1,5 Millionen Beobachtungen gemacht.',
      fr: "Le télescope spatial Hubble a été lancé en 1990. Malgré un défaut de miroir corrigé en 1993, Hubble a produit plus d'1,5 million d'observations, dont les célèbres champs profonds.",
      ja: '1990年にハッブル宇宙望遠鏡がディスカバリー号で打ち上げられました。1993年の修理ミッション後、150万回以上の観測を行い、ディープフィールド画像で有名です。',
      zh: '哈勃太空望远镜于1990年发射。尽管最初有镜面缺陷，1993年的修复任务纠正了它的视力。此后哈勃进行了超过150万次观测，包括著名的深场图像。',
      pt: 'O telescópio espacial Hubble foi lançado em 1990. Após reparo em 1993, produziu mais de 1,5 milhão de observações, incluindo os famosos campos profundos.',
      hi: 'हबल स्पेस टेलीस्कोप 1990 में लॉन्च किया गया। 1993 के मरम्मत मिशन के बाद, इसने 15 लाख से अधिक अवलोकन किए हैं, जिनमें प्रसिद्ध डीप फील्ड छवियां शामिल हैं।',
    },
    narration: 'In 1990, the Hubble Space Telescope was launched aboard the Space Shuttle Discovery. A flaw in its main mirror was corrected by astronauts in 1993, and Hubble has since made over one and a half million observations, including the famous Deep Field images that revealed thousands of galaxies in a tiny patch of sky.',
  },
  {
    id: 'iss',
    year: 1998,
    title: 'International Space Station',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDtqP0E6b_SmFXVGYUhRWO8B8DI1GBDHB1gfKY5CmAqg&s=10',
    description: {
      en: 'Construction of the ISS began in 1998, a joint project of NASA, Roscosmos, ESA, JAXA, and CSA. It has been continuously crewed since November 2000, orbiting at ~420 km and serving as a microgravity research laboratory.',
      de: 'Der Bau der ISS begann 1998 als Gemeinschaftsprojekt von NASA, Roscosmos, ESA, JAXA und CSA. Sie ist seit November 2000 durchgehend besetzt und dient als Mikrogravitations-Forschungslabor.',
      fr: "La construction de l'ISS a débuté en 1998. Habitée en continu depuis novembre 2000, elle orbite à ~420 km et sert de laboratoire de recherche en microgravité.",
      ja: '1998年にISSの建設が開始されました。2000年11月以降継続的に滞在者がおり、約420kmの高度で微小重力研究ラボとして機能しています。',
      zh: '国际空间站于1998年开始建造，是NASA、Roscosmos、ESA、JAXA和CSA的合作项目。自2000年11月以来持续有人驻留，在约420公里高度作为微重力研究实验室运行。',
      pt: 'A construção da ISS começou em 1998. Tripulada ininterruptamente desde novembro de 2000, orbita a ~420 km como laboratório de microgravidade.',
      hi: 'ISS का निर्माण 1998 में शुरू हुआ। नवंबर 2000 से निरंतर मानवीकृत, यह ~420 किमी पर एक माइक्रोग्रैविटी अनुसंधान प्रयोगशाला के रूप में कार्य करता है।',
    },
    narration: 'In 1998, construction began on the International Space Station, a joint project of five space agencies. It has been continuously crewed since November 2000, orbiting at about 420 kilometers above Earth and serving as a microgravity research laboratory for hundreds of experiments.',
  },
  {
    id: 'mars-rover',
    year: 2012,
    title: 'Curiosity Lands on Mars',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfpwmbR4z1IXy_axlNu-8LSV4cojhvHq4vPZ46lo70qA&s=10',
    description: {
      en: 'NASA\'s Curiosity rover landed on Mars on August 6, 2012, using a revolutionary "sky crane" system. It has since traveled over 30 km, discovered ancient riverbeds, and confirmed Mars once had conditions suitable for microbial life.',
      de: 'Die Curiosity-Rover der NASA landete am 6. August 2012 mit einem revolutionären "Himmelskran" auf dem Mars. Sie hat seitdem über 30 km zurückgelegt und bestätigt, dass der Mars einst lebensfreundliche Bedingungen hatte.',
      fr: "Le rover Curiosity de la NASA s'est posé sur Mars le 6 août 2012 avec un système de « grue céleste ». Il a parcouru plus de 30 km et confirmé que Mars avait des conditions propices à la vie.",
      ja: '2012年8月6日、NASAのキュリオシティが革新的な「スカイクレーン」で火星に着陸。30km以上を走行し、火星にかつて生命に適した環境があったことを確認しました。',
      zh: '2012年8月6日，NASA的好奇号火星车使用革命性的"天空起重机"系统在火星着陆。此后行驶超过30公里，发现了古代河床，确认火星曾有适合微生物生命的条件。',
      pt: 'O rover Curiosity da NASA pousou em Marte em 6 de agosto de 2012 com um "guindaste celestial". Percorreu mais de 30 km e confirmou que Marte teve condições para vida microbiana.',
      hi: '6 अगस्त 2012 को NASA का क्यूरियोसिटी रोवर क्रांतिकारी "स्काई क्रेन" सिस्टम से मंगल पर उतरा। इसने 30 किमी से अधिक यात्रा की और पुष्टि की कि मंगल पर कभी जीवन के लिए उपयुक्त परिस्थितियां थीं।',
    },
    narration: 'On August 6th, 2012, NASA\'s Curiosity rover landed on Mars using a revolutionary sky crane system. It has since traveled more than 30 kilometers, discovered ancient riverbeds, and confirmed that Mars once had conditions suitable for microbial life.',
  },
  {
    id: 'falcon9',
    year: 2015,
    title: 'First Rocket Landing',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIzrUWOQVI65Bglz9cBQr9skW2fHNybYCaaH_wDZFXqQ&s=10',
    description: {
      en: 'On December 21, 2015, SpaceX successfully landed the first stage of a Falcon 9 rocket — the first time an orbital-class rocket returned to Earth intact. This achievement paved the way for reusable rockets, dramatically reducing launch costs.',
      de: 'Am 21. Dezember 2015 landete SpaceX die erste Stufe einer Falcon 9 Rakete — das erste Mal, dass eine orbitale Rakete intakt zur Erde zurückkehrte. Dies ermöglichte wiederverwendbare Raketen und senkte die Kosten drastisch.',
      fr: "Le 21 décembre 2015, SpaceX a réussi à atterrir le premier étage d'une fusée Falcon 9 — la première fois qu'une fusée orbitale revenait intacte. Cela a ouvert la voie aux fusées réutilisables.",
      ja: '2015年12月21日、SpaceXがFalcon 9の第1段を着陸させることに成功—軌道級ロケットが intact で帰還した初の事例。再利用可能ロケットへの道を開きました。',
      zh: '2015年12月21日，SpaceX成功着陆了猎鹰9号火箭的第一级——这是轨道级火箭首次完整返回地球。这一成就为可重复使用火箭铺平了道路，大幅降低了发射成本。',
      pt: 'Em 21 de dezembro de 2015, a SpaceX pousou o primeiro estágio de um Falcon 9 — a primeira vez que um foguete orbital retornou intacto. Isso abriu caminho para foguetes reutilizáveis.',
      hi: '21 दिसंबर 2015 को SpaceX ने Falcon 9 के पहले चरण को सफलतापूर्वक उतारा — किसी ऑर्बिटल-क्लास रॉकेट का intact लौटना पहली बार। इसने पुन: उपयोग योग्य रॉकेट का मार्ग प्रशस्त किया।',
    },
    narration: 'On December 21st, 2015, SpaceX made history by successfully landing the first stage of a Falcon 9 rocket back on Earth. It was the first time an orbital-class rocket returned intact, paving the way for reusable rockets and dramatically reducing the cost of spaceflight.',
  },
  {
    id: 'jwst',
    year: 2021,
    title: 'James Webb Space Telescope',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeG9hVePxRgtnYahuu9n5RIsxdOmygxuj9cYVi66oXSg&s=10',
    description: {
      en: 'Launched on December 25, 2021, the James Webb Space Telescope is the largest and most powerful space telescope ever built. Positioned at Lagrange Point 2, it peers deeper into the universe than Hubble, observing the first galaxies that formed after the Big Bang.',
      de: 'Am 25. Dezember 2021 gestartet, ist das James-Webb-Weltraumteleskop das größte und leistungsstärkste je gebaute. Es blickt tiefer ins Universum als Hubble und beobachtet die ersten Galaxien nach dem Urknall.',
      fr: "Lancé le 25 décembre 2021, le télescope spatial James Webb est le plus puissant jamais construit. Il observe les premières galaxies formées après le Big Bang.",
      ja: '2021年12月25日に打ち上げられたジェイムズ・ウェッブ宇宙望遠鏡は、これまでで最大かつ最強の宇宙望遠鏡です。ビッグバン後に形成された最初の銀河を観測しています。',
      zh: '2021年12月25日发射的詹姆斯·韦伯太空望远镜是有史以来最大、最强大的太空望远镜。它比哈勃看得更深，观测大爆炸后形成的第一批星系。',
      pt: 'Lançado em 25 de dezembro de 2021, o telescópio James Webb é o mais poderoso já construído, observando as primeiras galáxias formadas após o Big Bang.',
      hi: '25 दिसंबर 2021 को लॉन्च, जेम्स वेब स्पेस टेलीस्कोप अब तक का सबसे बड़ा और सबसे शक्तिशाली अंतरिक्ष दूरबीन है। यह बिग बैंग के बाद बनी पहली आकाशगंगाओं को देखता है।',
    },
    narration: 'On December 25th, 2021, the James Webb Space Telescope was launched. It is the largest and most powerful space telescope ever built. Positioned a million miles from Earth, it peers deeper into the universe than Hubble, observing the very first galaxies that formed after the Big Bang.',
  },
];
