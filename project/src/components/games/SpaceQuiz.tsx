// Space quiz — multiple-choice questions about space.
import { useState } from 'react';
import type { LangCode } from '../../data/planets';
import { CheckCircle2, XCircle, Brain } from 'lucide-react';

type Props = { lang: LangCode };

type Q = { q: Record<LangCode, string>; options: string[]; answer: number };

const QUESTIONS: Q[] = [
  { q: { en: 'Which is the largest planet in our Solar System?', de: 'Welcher ist der größte Planet in unserem Sonnensystem?', fr: 'Quelle est la plus grande planète du Système solaire ?', ja: '太陽系で最も大きい惑星は？', zh: '太阳系中最大的行星是哪个？', pt: 'Qual é o maior planeta do Sistema Solar?', hi: 'हमारे सौर मंडल का सबसे बड़ा ग्रह कौन सा है?' }, options: ['Saturn', 'Jupiter', 'Neptune', 'Earth'], answer: 1 },
  { q: { en: 'How long does light take to reach Earth from the Sun?', de: 'Wie lange braucht das Licht von der Sonne zur Erde?', fr: 'Combien de temps la lumière met-elle du Soleil à la Terre ?', ja: '太陽から地球に光が届くまでの時間は？', zh: '阳光从太阳到地球需要多长时间？', pt: 'Quanto tempo a luz do Sol leva até a Terra?', hi: 'सूर्य से पृथ्वी तक प्रकाश कितना समय लेता है?' }, options: ['1 second', '8 minutes', '1 hour', 'Instantly'], answer: 1 },
  { q: { en: 'Which planet is known as the Red Planet?', de: 'Welcher Planet ist als der rote Planet bekannt?', fr: 'Quelle planète est surnommée la planète rouge ?', ja: '赤色惑星として知られるのは？', zh: '哪颗行星被称为红色行星？', pt: 'Qual planeta é conhecido como Planeta Vermelho?', hi: 'किस ग्रह को लाल ग्रह कहा जाता है?' }, options: ['Venus', 'Mercury', 'Mars', 'Jupiter'], answer: 2 },
  { q: { en: 'What galaxy do we live in?', de: 'In welcher Galaxie leben wir?', fr: 'Dans quelle galaxie vivons-nous ?', ja: '私たちが住んでいる銀河は？', zh: '我们生活在哪个星系？', pt: 'Em qual galáxia vivemos?', hi: 'हम किस आकाशगंगा में रहते हैं?' }, options: ['Andromeda', 'Milky Way', 'Whirlpool', 'Sombrero'], answer: 1 },
  { q: { en: 'Who was the first human to walk on the Moon?', de: 'Wer war der erste Mensch auf dem Mond?', fr: 'Qui fut le premier homme à marcher sur la Lune ?', ja: '最初に月に降り立った人物は？', zh: '第一个在月球上行走的人是谁？', pt: 'Quem foi o primeiro humano a pisar na Lua?', hi: 'चंद्रमा पर चलने वाले पहले इंसान कौन थे?' }, options: ['Buzz Aldrin', 'Yuri Gagarin', 'Neil Armstrong', 'Michael Collins'], answer: 2 },
  { q: { en: 'What is a light-year a measure of?', de: 'Was misst ein Lichtjahr?', fr: 'Que mesure une année-lumière ?', ja: '光年は何を測る単位？', zh: '光年衡量的是什么？', pt: 'O que um ano-luz mede?', hi: 'प्रकाश-वर्ष किसका माप है?' }, options: ['Time', 'Distance', 'Speed', 'Brightness'], answer: 1 },
  { q: { en: 'Which planet has the most prominent rings?', de: 'Welcher Planet hat die auffälligsten Ringe?', fr: 'Quelle planète a les anneaux les plus visibles ?', ja: '最も目立つ環を持つ惑星は？', zh: '哪颗行星有最显眼的光环？', pt: 'Qual planeta tem os anéis mais proeminentes?', hi: 'किस ग्रह के सबसे उज्ज्वल छल्ले हैं?' }, options: ['Jupiter', 'Uranus', 'Saturn', 'Neptune'], answer: 2 },
  { q: { en: 'How many moons does Earth have?', de: 'Wie viele Monde hat die Erde?', fr: "Combien de lunes la Terre a-t-elle ?", ja: '地球の衛星は何個？', zh: '地球有几颗卫星？', pt: 'Quantas luas a Terra tem?', hi: 'पृथ्वी के कितने चंद्रमा हैं?' }, options: ['0', '1', '2', '3'], answer: 1 },
];

const STR: Record<LangCode, Record<string, string>> = {
  en: { start: 'Start Quiz', next: 'Next', restart: 'Play Again', score: 'Your score', of: 'of', correct: 'Correct!', wrong: 'Wrong', question: 'Question', finished: 'Quiz Complete!' },
  de: { start: 'Quiz starten', next: 'Weiter', restart: 'Nochmal', score: 'Dein Ergebnis', of: 'von', correct: 'Richtig!', wrong: 'Falsch', question: 'Frage', finished: 'Quiz beendet!' },
  fr: { start: 'Commencer', next: 'Suivant', restart: 'Rejouer', score: 'Votre score', of: 'sur', correct: 'Correct !', wrong: 'Faux', question: 'Question', finished: 'Quiz terminé !' },
  ja: { start: 'クイズ開始', next: '次へ', restart: 'もう一度', score: 'スコア', of: '中', correct: '正解！', wrong: '不正解', question: '問題', finished: 'クイズ完了！' },
  zh: { start: '开始测验', next: '下一题', restart: '再玩一次', score: '你的得分', of: '/', correct: '正确！', wrong: '错误', question: '问题', finished: '测验完成！' },
  pt: { start: 'Iniciar Quiz', next: 'Próximo', restart: 'Jogar de novo', score: 'Sua pontuação', of: 'de', correct: 'Correto!', wrong: 'Errado', question: 'Pergunta', finished: 'Quiz concluído!' },
  hi: { start: 'क्विज़ शुरू करें', next: 'अगला', restart: 'फिर से खेलें', score: 'आपका स्कोर', of: 'में से', correct: 'सही!', wrong: 'गलत', question: 'प्रश्न', finished: 'क्विज़ पूरा!' },
};

export default function SpaceQuiz({ lang }: Props) {
  const s = STR[lang];
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const q = QUESTIONS[idx];

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answer) setScore((v) => v + 1);
  };
  const next = () => {
    if (idx + 1 >= QUESTIONS.length) {
      setStarted(false);
      setIdx(0);
      return;
    }
    setIdx((v) => v + 1);
    setPicked(null);
  };
  const restart = () => {
    setStarted(true);
    setIdx(0);
    setPicked(null);
    setScore(0);
  };

  if (!started) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-8 text-center">
        <Brain size={40} className="text-primary-400 mb-3" />
        {score > 0 && (
          <div className="mb-4">
            <div className="text-3xl font-bold text-white">{s.score}: {score}/{QUESTIONS.length}</div>
          </div>
        )}
        <button onClick={restart} className="btn-primary">
          {score > 0 ? s.restart : s.start}
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <span className="pill bg-primary-600/20 text-primary-300">{s.question} {idx + 1}/{QUESTIONS.length}</span>
        <span className="pill bg-white/5 text-space-300">{s.score}: {score}</span>
      </div>
      <h4 className="font-display text-lg font-bold text-white mb-4">{q.q[lang] ?? q.q.en}</h4>
      <div className="space-y-2">
        {q.options.map((opt, i) => {
          const isAnswer = i === q.answer;
          const isPicked = i === picked;
          let cls = 'bg-space-800/60 border-white/10 text-space-200 hover:border-primary-400/40 hover:bg-space-800';
          if (picked !== null) {
            if (isAnswer) cls = 'bg-success-600/20 border-success-400/50 text-success-300';
            else if (isPicked) cls = 'bg-error-600/20 border-error-400/50 text-error-300';
            else cls = 'bg-space-800/40 border-white/5 text-space-500';
          }
          return (
            <button
              key={i}
              onClick={() => pick(i)}
              disabled={picked !== null}
              className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-all flex items-center justify-between ${cls}`}
            >
              {opt}
              {picked !== null && isAnswer && <CheckCircle2 size={18} className="text-success-400" />}
              {picked !== null && isPicked && !isAnswer && <XCircle size={18} className="text-error-400" />}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <button onClick={next} className="btn-primary mt-4 w-full">
          {idx + 1 >= QUESTIONS.length ? s.finished : s.next}
        </button>
      )}
    </div>
  );
}
