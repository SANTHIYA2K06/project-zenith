// AI space chatbot — calls the space_chat Supabase edge function.
import { useState, useRef, useEffect } from 'react';
import type { LangCode } from '../data/planets';
import { Send, Sparkles, Bot, User } from 'lucide-react';

type Props = { lang: LangCode };
type Message = { role: 'user' | 'assistant'; text: string };

const STRINGS: Record<LangCode, Record<string, string>> = {
  en: { title: 'Ask Zenith AI', subtitle: 'Your space assistant', placeholder: 'Ask about planets, stars, satellites…', welcome: 'Hi! I am Zenith. Ask me anything about space — planets, stars, constellations, satellites, galaxies and more.', sending: 'Thinking…', error: 'Sorry, I could not reach the assistant. Please try again.' },
  de: { title: 'Frag Zenith AI', subtitle: 'Dein Weltraum-Assistent', placeholder: 'Frag nach Planeten, Sternen, Satelliten…', welcome: 'Hallo! Ich bin Zenith. Frag mich alles über den Weltraum — Planeten, Sterne, Satelliten und mehr.', sending: 'Denke nach…', error: 'Leider konnte der Assistent nicht erreicht werden. Bitte versuche es erneut.' },
  fr: { title: 'Demandez à Zenith AI', subtitle: 'Votre assistant spatial', placeholder: 'Posez une question sur les planètes, étoiles, satellites…', welcome: "Bonjour ! Je suis Zenith. Posez-moi toutes vos questions sur l'espace.", sending: 'Réflexion…', error: "Désolé, impossible de joindre l'assistant. Réessayez." },
  ja: { title: 'Zenith AIに質問', subtitle: 'あなたの宇宙アシスタント', placeholder: '惑星、星、衛星について質問…', welcome: 'こんにちは！私はZenithです。宇宙について何でも聞いてください。', sending: '考え中…', error: 'アシスタントに接続できませんでした。もう一度お試しください。' },
  zh: { title: '向 Zenith AI 提问', subtitle: '你的太空助手', placeholder: '询问行星、恒星、卫星…', welcome: '你好！我是Zenith。问我任何关于太空的问题。', sending: '思考中…', error: '抱歉，无法连接到助手。请重试。' },
  pt: { title: 'Pergunte à Zenith AI', subtitle: 'Seu assistente espacial', placeholder: 'Pergunte sobre planetas, estrelas, satélites…', welcome: 'Olá! Sou Zenith. Pergunte-me qualquer coisa sobre o espaço.', sending: 'Pensando…', error: 'Desculpe, não foi possível contatar o assistente. Tente novamente.' },
  hi: { title: 'Zenith AI से पूछें', subtitle: 'आपका अंतरिक्ष सहायक', placeholder: 'ग्रह, तारे, उपग्रह के बारे में पूछें…', welcome: 'नमस्ते! मैं Zenith हूँ। अंतरिक्ष के बारे में कुछ भी पूछें।', sending: 'सोच रहा हूँ…', error: 'क्षमा करें, सहायक से संपर्क नहीं हो सका। कृपया पुनः प्रयास करें।' },
};

const SUGGESTIONS: Record<LangCode, string[]> = {
  en: ['Tell me about Jupiter', 'What is a black hole?', 'How far is a light-year?', 'When can I see the ISS?'],
  de: ['Erzähl mir von Jupiter', 'Was ist ein Schwarzes Loch?', 'Wie weit ist ein Lichtjahr?', 'Wann kann ich die ISS sehen?'],
  fr: ["Parlez-moi de Jupiter", "Qu'est-ce qu'un trou noir ?", "Quelle est la distance d'une année-lumière ?", "Quand puis-je voir l'ISS ?"],
  ja: ['木星について教えて', 'ブラックホールとは？', '光年はどれくらい遠い？', 'ISSはいつ見える？'],
  zh: ['介绍一下木星', '什么是黑洞？', '一光年有多远？', '什么时候能看到国际空间站？'],
  pt: ['Fale sobre Júpiter', 'O que é um buraco negro?', 'Qual a distância de um ano-luz?', 'Quando posso ver a ISS?'],
  hi: ['बृहस्पति के बारे में बताइए', 'ब्लैक होल क्या है?', 'एक प्रकाश-वर्ष कितना दूर है?', 'मैं ISS को कब देख सकता हूँ?'],
};

function getClient() {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
  if (url && anon) return { url, anon };
  return null;
}

export default function ChatBot({ lang }: Props) {
  const s = STRINGS[lang];
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', text: s.welcome }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages([{ role: 'assistant', text: s.welcome }]);
  }, [s.welcome]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setInput('');
    setLoading(true);
    setMessages((m) => [...m, { role: 'user', text: trimmed }]);
    const client = getClient();
    if (!client) {
      setLoading(false);
      setMessages((m) => [...m, { role: 'assistant', text: s.error }]);
      return;
    }
    try {
      const res = await fetch(`${client.url}/functions/v1/space_chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: client.anon,
        },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      const reply = data?.reply ?? s.error;
      setMessages((m) => [...m, { role: 'assistant', text: reply }]);
    } catch {
      setMessages((m) => [...m, { role: 'assistant', text: s.error }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel p-6 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center shadow-lg shadow-primary-600/30">
          <Bot size={20} className="text-white" />
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-white">{s.title}</h3>
          <p className="text-xs text-space-400">{s.subtitle}</p>
        </div>
        <Sparkles size={16} className="ml-auto text-accent-400 animate-glow" />
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 min-h-[240px] max-h-[340px] overflow-y-auto space-y-3 pr-1 mb-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {m.role === 'assistant' && (
              <div className="h-7 w-7 shrink-0 rounded-lg bg-primary-600/30 flex items-center justify-center">
                <Bot size={14} className="text-primary-200" />
              </div>
            )}
            <div className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
              m.role === 'user'
                ? 'bg-primary-600 text-white rounded-br-sm'
                : 'bg-space-800/80 text-space-100 rounded-bl-sm border border-white/5'
            }`}>
              {m.text}
            </div>
            {m.role === 'user' && (
              <div className="h-7 w-7 shrink-0 rounded-lg bg-secondary-600/30 flex items-center justify-center">
                <User size={14} className="text-secondary-200" />
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex gap-2 justify-start">
            <div className="h-7 w-7 shrink-0 rounded-lg bg-primary-600/30 flex items-center justify-center">
              <Bot size={14} className="text-primary-200" />
            </div>
            <div className="rounded-2xl px-3.5 py-2 text-sm bg-space-800/80 text-space-300 rounded-bl-sm border border-white/5">
              <span className="inline-flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-300 animate-pulse" />
                <span className="h-1.5 w-1.5 rounded-full bg-primary-300 animate-pulse" style={{ animationDelay: '0.2s' }} />
                <span className="h-1.5 w-1.5 rounded-full bg-primary-300 animate-pulse" style={{ animationDelay: '0.4s' }} />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {SUGGESTIONS[lang].map((q) => (
          <button
            key={q}
            onClick={() => send(q)}
            disabled={loading}
            className="pill bg-white/5 text-space-300 hover:bg-white/10 hover:text-white disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => { e.preventDefault(); send(input); }}
        className="flex items-center gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={s.placeholder}
          disabled={loading}
          className="flex-1 bg-space-950/60 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-space-500 outline-none focus:border-primary-500/50"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="btn-primary !p-2.5"
          title="Send"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
