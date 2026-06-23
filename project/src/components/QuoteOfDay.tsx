// Quote of the Day — rotating inspirational space quote over a Pexels space image.
import { useMemo } from 'react';
import type { LangCode } from '../data/planets';
import { Quote as QuoteIcon, Sparkles } from 'lucide-react';

type Props = { lang: LangCode };

type Quote = { text: Record<LangCode, string>; author: string };

const QUOTES: Quote[] = [
  {
    author: 'Carl Sagan',
    text: {
      en: 'Somewhere, something incredible is waiting to be known.',
      de: 'Irgendwo wartet etwas Unglaubliches darauf, entdeckt zu werden.',
      fr: 'Quelque part, quelque chose d\'incroyable attend d\'être connu.',
      ja: 'どこかで、信じられないような何かが知られるのを待っている。',
      zh: '在某处，有不可思议的事物正等待着被发现。',
      pt: 'Em algum lugar, algo incrível espera para ser conhecido.',
      hi: 'कहीं कोई अविश्वसनीय चीज़ जाने जाने की प्रतीक्षा कर रही है।',
    },
  },
  {
    author: 'Neil Armstrong',
    text: {
      en: 'That\'s one small step for a man, one giant leap for mankind.',
      de: 'Das ist ein kleiner Schritt für einen Menschen, ein großer Sprung für die Menschheit.',
      fr: "C'est un petit pas pour un homme, un bond de géant pour l'humanité.",
      ja: 'これは一人の人間にとっては小さな一歩だが、人類にとっては偉大な飛躍である。',
      zh: '这是个人的一小步，却是人类的一大步。',
      pt: 'É um pequeno passo para um homem, um salto gigante para a humanidade.',
      hi: 'यह एक मनुष्य के लिए एक छोटा कदम है, लेकिन मानवता के लिए एक विशाल छलांग।',
    },
  },
  {
    author: 'Stephen Hawking',
    text: {
      en: 'Look up at the stars and not down at your feet.',
      de: 'Schau zu den Sternen hinauf und nicht auf deine Füße.',
      fr: 'Regardez les étoiles, et non vos pieds.',
      ja: '足元ではなく、星を見上げなさい。',
      zh: '仰望星空，而非低头看脚下。',
      pt: 'Olhe para as estrelas e não para os seus pés.',
      hi: 'अपने पैरों की ओर नहीं, तारों की ओर देखें।',
    },
  },
  {
    author: 'Buzz Aldrin',
    text: {
      en: 'Mars is there, waiting to be reached.',
      de: 'Der Mars ist da und wartet darauf, erreicht zu werden.',
      fr: 'Mars est là, attendant d\'être atteinte.',
      ja: '火星はそこにあり、到達されるのを待っている。',
      zh: '火星就在那里，等待着被抵达。',
      pt: 'Marte está lá, esperando para ser alcançado.',
      hi: 'मंगल वहाँ है, पहुँचने की प्रतीक्षा कर रहा है।',
    },
  },
  {
    author: 'Konstantin Tsiolkovsky',
    text: {
      en: 'Earth is the cradle of humanity, but one cannot live in a cradle forever.',
      de: 'Die Erde ist die Wiege der Menschheit, aber man kann nicht ewig in der Wiege leben.',
      fr: "La Terre est le berceau de l'humanité, mais on ne vit pas éternellement dans un berceau.",
      ja: '地球は人類のゆりかごだが、永遠にゆりかごの中に留まることはできない。',
      zh: '地球是人类的摇篮，但人类不能永远留在摇篮里。',
      pt: 'A Terra é o berço da humanidade, mas não se vive para sempre num berço.',
      hi: 'पृथ्वी मानवता का पालना है, लेकिन कोई हमेशा पालने में नहीं रह सकता।',
    },
  },
  {
    author: 'Annie Jump Cannon',
    text: {
      en: 'Every star is a sun, and every sun may have worlds of its own.',
      de: 'Jeder Stern ist eine Sonne, und jede Sonne kann ihre eigenen Welten haben.',
      fr: 'Chaque étoile est un soleil, et chaque soleil peut avoir ses propres mondes.',
      ja: 'すべての星は太陽であり、すべての太陽は独自の世界を持つかもしれない。',
      zh: '每颗恒星都是一颗太阳，每颗太阳都可能有它自己的世界。',
      pt: 'Cada estrela é um sol, e cada sol pode ter seus próprios mundos.',
      hi: 'हर तारा एक सूर्य है, और हर सूर्य के अपने विश्व हो सकते हैं।',
    },
  },
  {
    author: 'Christa McAuliffe',
    text: {
      en: 'Space is for everybody. It\'s not just for a few people in science or math.',
      de: 'Der Weltraum ist für alle. Nicht nur für wenige in Wissenschaft oder Mathematik.',
      fr: "L'espace est pour tout le monde. Pas seulement pour quelques scientifiques.",
      ja: '宇宙はみんなのもの。科学や数学の一部の人だけのものではない。',
      zh: '太空属于每个人，不只是少数科学家或数学家的。',
      pt: 'O espaço é para todos. Não é só para alguns em ciência ou matemática.',
      hi: 'अंतरिक्ष सभी के लिए है। यह केवल विज्ञान या गणित के कुछ लोगों के लिए नहीं है।',
    },
  },
];

const IMAGES = [
  'https://images.pexels.com/photos/110854/pexels-photo-110854.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/2150/pexels-photo-2150.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/796206/pexels-photo-796206.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/957061/milky-way-starry-sky-night-sky-957061.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/41949/earth-earth-at-night-night-lights-41949.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/1840411/pexels-photo-1840411.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1600',
];

const LABELS: Record<LangCode, Record<string, string>> = {
  en: { title: 'Quote of the Day', explore: 'Keep exploring' },
  de: { title: 'Zitat des Tages', explore: 'Weiter entdecken' },
  fr: { title: 'Citation du jour', explore: 'Continuez à explorer' },
  ja: { title: '今日の一言', explore: '探検を続けよう' },
  zh: { title: '每日名言', explore: '继续探索' },
  pt: { title: 'Citação do dia', explore: 'Continue explorando' },
  hi: { title: 'आज का सुविचार', explore: 'खोज जारी रखें' },
};

export default function QuoteOfDay({ lang }: Props) {
  const dayIndex = useMemo(() => {
    const start = new Date(new Date().getFullYear(), 0, 0);
    const diff = new Date().getTime() - start.getTime();
    return Math.floor(diff / 86400000) % QUOTES.length;
  }, []);

  const imgIndex = dayIndex % IMAGES.length;
  const quote = QUOTES[dayIndex];
  const text = quote.text[lang] ?? quote.text.en;
  const label = LABELS[lang];

  return (
    <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-white/10 group">
      <img
        src={IMAGES[imgIndex]}
        alt="Space"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[6000ms] group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-space-950/95 via-space-950/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-space-950/90 via-transparent to-space-950/30" />

      <div className="relative h-full flex flex-col justify-center p-8 md:p-12 max-w-2xl">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={18} className="text-accent-400" />
          <span className="text-xs uppercase tracking-wider text-accent-300 font-semibold">{label.title}</span>
        </div>

        <QuoteIcon size={28} className="text-primary-400/60 mb-3" />

        <blockquote className="font-display text-2xl md:text-3xl font-bold text-white leading-tight">
          {text}
        </blockquote>

        <cite className="mt-4 text-accent-300 font-medium not-italic text-sm">
          — {quote.author}
        </cite>

        <div className="mt-6 h-1 w-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full" />
        <span className="mt-2 text-xs text-space-400">{label.explore}</span>
      </div>
    </div>
  );
}
