// Language selector dropdown — appears in the sky panel header.
import { useState } from 'react';
import { LANGUAGES, type LangCode } from '../data/planets';
import { Languages, Check, ChevronDown } from 'lucide-react';

type Props = {
  value: LangCode;
  onChange: (code: LangCode) => void;
};

export default function LanguageSelector({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const current = LANGUAGES.find((l) => l.code === value) ?? LANGUAGES[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-space-100 transition-all border border-white/10"
      >
        <Languages size={16} className="text-primary-300" />
        <span className="font-medium">{current.label}</span>
        <ChevronDown size={14} className={`text-space-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-44 rounded-xl glass-panel p-1 z-50 animate-slide-up origin-top">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  onChange(lang.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
                  value === lang.code ? 'bg-primary-600/30 text-white' : 'text-space-200 hover:bg-white/5'
                }`}
              >
                <span>{lang.label}</span>
                {value === lang.code && <Check size={14} className="text-primary-300" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
